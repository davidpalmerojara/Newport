// Mara — one character for the whole site. Wraps the vendored game rig (vendor/heroRig.js) with a single per-frame
// pose pipeline:
//
//   base pose (game state machine | free-mode stance/gait) → action layers (crossfaded, masked, additive)
//   → look-at (spine/chest/neck/head, clamped + sprung) → FK → leg IK (feet planted on the ground callback)
//   → arm IK (hands onto world targets: rope, keys, camera sockets…) → held props → spring chains (pony, scarf)
//   → outline (inverted hull, nothing to do per frame).
//
// Only the pipeline writes bones: layers write Pose channels or IK requests, never bone transforms. The spring chains
// own Pony.* / Scarf*.*; FK owns the 34-bone body; the IK passes only rotate the limb bones after FK.
import { Group, Quaternion, Vector3 } from 'three';
import { Pose, CH, IDX, NCH } from './vendor/heroRig.js';
import { LIANA } from './vendor/liana.js';
import {
  clamp, lerp, damp, dampAngle, wrap, sstep, smoother, fwd, left, TAU, UP,
  twoBoneIK, setWorldQuat, handFrame, rng,
} from './util.js';

// rig measurements (model units; hero.glb is 1.758 tall, feet at y = 0, facing +Z)
export const GEOM = Object.freeze({
  ankle: 0.098,      // ankle joint above the sole
  heel: 0.075,       // heel contact behind the ankle
  ball: 0.13,        // ball-of-foot contact ahead of the ankle
  stance: 0.102,     // half the distance between the feet when standing
  toeOut: 0.085,     // rad: feet turn out a little
  hipsY: 0.968,      // Hips bone at rest
  eyeY: 1.6,
  handHang: LIANA.handY, // hands above the feet when hanging from straight arms
});
/** Centre of the glove's grip (the tube the curled fingers make) in Hand-bone space. */
export const GRIP = new Vector3(0, 0.072, -0.042);

const IKO = NCH * 3 + 3;
/** index of the hips position offset (x, y, z) in Pose.d */
export const HIPS = NCH * 3;
const SIDES = ['L', 'R'];

// ---------------------------------------------------------------------------- pose masks
function makeMask(names, { hips = false, ikL = false, ikR = false } = {}) {
  const ch = [];
  for (const n of names) {
    if (n in IDX) ch.push(IDX[n]);
    else for (const s of SIDES) if (`${n}.${s}` in IDX) ch.push(IDX[`${n}.${s}`]);
  }
  return { ch, hips, ikL, ikR };
}
const ARM = ['Shoulder', 'UpperArm', 'LowerArm', 'Hand'];
const LEG = ['UpperLeg', 'LowerLeg', 'Foot', 'Toe'];
export const MASK = {
  full: makeMask([...CH], { hips: true, ikL: true, ikR: true }),
  upper: makeMask(['Hips', 'Spine', 'Chest', 'Neck', 'Head', ...ARM], { hips: true, ikL: true, ikR: true }),
  torso: makeMask(['Spine', 'Chest', 'Neck', 'Head']),
  arms: makeMask(ARM, { ikL: true, ikR: true }),
  armL: makeMask(ARM.map((b) => `${b}.L`), { ikL: true }),
  armR: makeMask(ARM.map((b) => `${b}.R`), { ikR: true }),
  legs: makeMask(LEG),
  head: makeMask(['Neck', 'Head']),
};

/** P = lerp(P, T, w) on the masked channels. */
export function blendPose(P, T, w, mask = MASK.full) {
  if (w <= 0) return;
  const a = P.d, b = T.d;
  for (const i of mask.ch) {
    const o = i * 3;
    a[o] += (b[o] - a[o]) * w; a[o + 1] += (b[o + 1] - a[o + 1]) * w; a[o + 2] += (b[o + 2] - a[o + 2]) * w;
  }
  if (mask.hips) for (let k = NCH * 3; k < NCH * 3 + 3; k++) a[k] += (b[k] - a[k]) * w;
  if (mask.ikL) for (let k = IKO; k < IKO + 7; k++) a[k] += (b[k] - a[k]) * w;
  if (mask.ikR) for (let k = IKO + 7; k < IKO + 14; k++) a[k] += (b[k] - a[k]) * w;
}

// ---------------------------------------------------------------------------- scratch
const _v = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3(), _v4 = new Vector3();
const _f = new Vector3(), _l = new Vector3();
const _q = new Quaternion(), _q2 = new Quaternion();
const _yawQ = new Quaternion(), _pitchQ = new Quaternion();
const AX = new Vector3(1, 0, 0);

// ---------------------------------------------------------------------------- free-mode body
class Body {
  constructor(m) {
    this.m = m;
    this.pos = new Vector3();
    this.yaw = 0;
    this.prev = new Vector3();
    this.vel = new Vector3();
    this.velPrev = new Vector3();
    this.acc = new Vector3();
    this.feet = SIDES.map((side, i) => ({
      side, sgn: i ? -1 : 1, pos: new Vector3(), yaw: 0, pitch: 0, lift: 0, heelRise: 0,
      swing: null, free: false, landT: 9, landPitch: 0, ankle: new Vector3(), w: 1,
    }));
    this.gait = { w: 0, k: 0, kT: 0, run: 0 };
    this.support = 0;     // weight-shift intent: + = on her LEFT foot
    this.supportS = 0;
    this.drop = 0;        // pelvis drop the leg IK needed (world units, smoothed)
    this.legW = 1;        // global leg IK weight
    this.lastSide = 'R';
    this.groundS = null;
  }

  stancePoint(side, yaw = this.yaw, root = this.pos, out = new Vector3()) {
    const s = this.m.scale, sg = side === 'L' ? 1 : -1;
    out.copy(root).addScaledVector(left(yaw, _l), sg * GEOM.stance * s);
    out.y = this.m.groundY(out.x, out.z, root.y);
    return out;
  }
  stanceYaw(side, yaw = this.yaw) { return yaw + (side === 'L' ? 1 : -1) * GEOM.toeOut; }
  foot(side) { return this.feet[side === 'L' ? 0 : 1]; }

  /** Teleport: stand at `pos` facing `yaw`, feet at the stance. */
  place(pos, yaw) {
    this.pos.copy(pos);
    this.pos.y = this.m.groundY(pos.x, pos.z, pos.y);
    this.yaw = yaw;
    this.prev.copy(this.pos); this.vel.set(0, 0, 0); this.velPrev.set(0, 0, 0); this.acc.set(0, 0, 0);
    for (const f of this.feet) {
      this.stancePoint(f.side, yaw, this.pos, f.pos);
      f.yaw = this.stanceYaw(f.side, yaw); f.pitch = 0; f.lift = 0; f.swing = null; f.free = false; f.landT = 9; f.heelRise = 0;
    }
    this.groundS = this.pos.y;
  }

  /** Start a step: the foot leaves its planted spot and lands on `to` (world ground point) with yaw `toYaw`. */
  step(side, to, toYaw, dur = 0.34, height = 0.07, drive = null) {
    const f = this.foot(side);
    f.free = false;
    f.swing = {
      from: f.pos.clone(), fromYaw: f.yaw, to: to.clone(), toYaw: f.yaw + wrap(toYaw - f.yaw),
      t: 0, dur, h: height * this.m.scale, drive, u: 0, p0: f.pitch, done: false,
    };
    this.lastSide = side;
    return f.swing;
  }

  swinging() { return this.feet.some((f) => f.swing && !f.swing.done); }

  update(dt) {
    const m = this.m;
    for (const f of this.feet) {
      if (f.free) continue;
      const sw = f.swing;
      if (sw && !sw.done) {
        sw.t += dt;
        const ut = sw.t / sw.dur;
        const u = clamp(sw.drive ? Math.max(sw.drive(), ut * 0.75) : ut, 0, 1);
        sw.u = u;
        const x = lerp(u, smoother(u), 0.55);
        f.pos.lerpVectors(sw.from, sw.to, x);
        f.yaw = lerp(sw.fromYaw, sw.toYaw, sstep(0.05, 0.85, u));
        f.lift = sw.h * sstep(0, 0.32, u) * (1 - sstep(0.62, 1, u));
        f.pitch = sw.p0 * (1 - sstep(0, 0.42, u)) - 0.22 * sstep(0.5, 0.92, u);
        if (u >= 1) {
          sw.done = true; f.swing = null; f.lift = 0; f.landT = 0; f.landPitch = f.pitch;
          f.pos.copy(sw.to); f.yaw = sw.toYaw;
          m._emit(`contact:foot${f.side}`, { position: f.pos.clone(), side: f.side });
        }
      } else {
        f.landT += dt;
        const flat = f.landPitch * (1 - sstep(0, 0.13, f.landT));
        f.pitch = damp(f.pitch, flat + f.heelRise, 22, dt);
        if (f.landT > 0.13) f.landPitch = 0;
        f.lift = 0;
      }
    }
    // pelvis carries the weight over the planted foot while the other one swings
    const swingL = this.feet[0].swing && !this.feet[0].free, swingR = this.feet[1].swing && !this.feet[1].free;
    const sup = swingL && !swingR ? -0.75 : swingR && !swingL ? 0.75 : this.support;
    this.supportS = damp(this.supportS, sup, swingL || swingR ? 7 : 2.2, dt);
    this.gait.k = damp(this.gait.k, this.gait.kT, 5, dt);
    // root height follows the planted feet (smoothed), unless an action drives it
    if (!this.rootLocked) {
      const planted = this.feet.filter((f) => !f.swing && !f.free);
      if (planted.length) {
        let y = 0; for (const f of planted) y += f.pos.y; y /= planted.length;
        this.groundS = this.groundS == null ? y : damp(this.groundS, y, 10, dt);
        this.pos.y = this.groundS;
      }
    }
    // world velocity / acceleration (spring chains + leans)
    if (dt > 0) {
      this.vel.subVectors(this.pos, this.prev).divideScalar(dt);
      this.acc.subVectors(this.vel, this.velPrev).divideScalar(dt).clampLength(0, 40);
      this.velPrev.copy(this.vel);
    }
    this.prev.copy(this.pos);
  }

  /** Ankle world target from the foot state (heel / ball pivots for pitch, lift). */
  ankleTarget(f, out) {
    const s = this.m.scale, p = f.pitch;
    fwd(f.yaw, _f);
    if (p >= 0) {
      out.copy(f.pos).addScaledVector(_f, GEOM.ball * s);
      out.addScaledVector(_f, (-GEOM.ball * Math.cos(p) + GEOM.ankle * Math.sin(p)) * s);
      out.y += (GEOM.ball * Math.sin(p) + GEOM.ankle * Math.cos(p)) * s;
    } else {
      out.copy(f.pos).addScaledVector(_f, -GEOM.heel * s);
      out.addScaledVector(_f, (GEOM.heel * Math.cos(p) + GEOM.ankle * Math.sin(p)) * s);
      out.y += (-GEOM.heel * Math.sin(p) + GEOM.ankle * Math.cos(p)) * s;
    }
    out.y += f.lift;
    return out;
  }
}

// ---------------------------------------------------------------------------- layers
class Layer {
  constructor(name, opts) {
    this.name = name;
    this.x = 0;               // linear fade state 0..1
    this.target = 1;
    this.fade = opts.fade ?? 0.25;
    this.order = opts.order ?? 0;
    this.pre = opts.pre ?? null;    // (P, w, dt) → write pose channels (before FK)
    this.post = opts.post ?? null;  // (w, dt) → IK requests / props (after FK + leg IK)
    this.keep = !!opts.keep;
  }
  get w() { return smoother(this.x); }
  off(fade) { if (fade != null) this.fade = fade; this.target = 0; return this; }
  on(fade) { if (fade != null) this.fade = fade; this.target = 1; return this; }
}

// ---------------------------------------------------------------------------- Mara
export class Mara {
  constructor(rig, opts = {}) {
    this.rig = rig;
    this.object3d = rig.root;
    this.object3d.name = 'Mara';
    this.model = rig.model;
    this.bones = rig.bones;
    this.opts = opts;
    this.random = opts.random ?? rng(opts.seed ?? 7);
    this.groundAt = opts.groundAt ?? null;
    this.mode = 'free';
    this.loco = null;
    this.t = 0;
    this.P = new Pose();
    this.T = new Pose();
    this.T2 = new Pose();
    this.body = new Body(this);
    this.layers = [];
    this.req = { L: this._newReq(), R: this._newReq() };
    this.look = { user: null, action: null, w: 0, yaw: { x: 0, v: 0 }, pitch: { x: 0, v: 0 }, gain: 1, speed: 1 };
    this.landmarks = [];
    this.handlers = new Map();
    this.queue = [];
    this.action = null;
    this.autoIdle = opts.autoIdle !== false;
    this.handOnHip = { x: 0, target: 0 };
    this.held = new Map();      // prop → { mode, side, sockets }
    this.carriers = new Set();
    this.scarfStiff = opts.scarfStiff ?? 2.6;
    this.colliders = [];        // world capsules for the scarf / ponytail (scene-provided)
    this._propHome = new Group(); this._propHome.name = 'MaraProps';
    rig.model.add(this._propHome);
    // rest-pose references (model space, yaw 0)
    this.restQ = {};
    for (const n of CH) this.restQ[n] = rig.rest[n].B.clone();
    this.body.place(new Vector3(), 0);
    rig.yaw = 0; rig.yawGroup.rotation.y = 0;
  }

  // ------------------------------------------------------------------ public API
  get scale() { return this.object3d.scale.x; }
  /** World position of her root (feet level). In game mode the caller drives object3d, so it is read from there. */
  get position() { return this.mode === 'game' ? this.object3d.getWorldPosition(this._posG ??= new Vector3()) : this.body.pos; }
  get yaw() { return this.mode === 'game' ? this.rig.yaw : this.body.yaw; }

  on(evt, fn) { if (!this.handlers.has(evt)) this.handlers.set(evt, new Set()); this.handlers.get(evt).add(fn); return () => this.off(evt, fn); }
  off(evt, fn) { this.handlers.get(evt)?.delete(fn); }
  _emit(evt, data = {}) { this.queue.push([evt, data]); }
  _flush() {
    if (!this.queue.length) return;
    const q = this.queue; this.queue = [];
    for (const [evt, data] of q) {
      for (const fn of this.handlers.get(evt) ?? []) fn(data, evt);
      for (const fn of this.handlers.get('*') ?? []) fn(data, evt);
    }
  }

  setGround(fn) { this.groundAt = fn; }
  groundY(x, z, fallback = 0) {
    if (!this.groundAt) return this.opts.groundY ?? 0;
    const y = this.groundAt(x, z);
    return Number.isFinite(y) ? y : fallback;
  }
  /** Points of interest the idle behaviour may look at: [{ position: Vector3, weight?, name? } | Vector3]. */
  setLandmarks(list = []) { this.landmarks = list.map((l) => (l.isVector3 ? { position: l, weight: 1 } : { weight: 1, ...l })); }
  /** Smooth head tracking of a world point (null releases). Actions may override it while they run. */
  setLookTarget(v) { this.look.user = v ? (this.look.user ?? new Vector3()).copy(v) : null; }
  /** World capsules {a, b, r} the scarf / ponytail collide with (seat backs, desks…). */
  setColliders(list = []) { this.colliders = list; }

  /**
   * Drop every held posture and running action at once: seated, hanging on a rope, holding the camera (the prop is
   * hidden and detached), action layers, look targets, free / pinned feet. She is left standing where she is (free
   * mode); `teleport` calls it. Use it when a scene takes her over from another one.
   */
  reset() {
    if (this.mode === 'scrub') { this._leaveScrub(); return; }   // (it resets on its way out)
    if (this.mode === 'game') this._toFree();
    this._cancel(true);
    this._seat?.restoreScarf?.();
    this._seat = null;
    if (this._cam) { const p = this._cam.prop; this.detach(p); p.visible = false; this._cam = null; }
    for (const [prop] of this.held) this.detach(prop);
    this._rope = null;
    this._hold = null;
    this._postureColliders = null;
    this._lidF = null;
    this.layers = [];
    this.look.action = null; this.look.speed = 1;
    this.handOnHip.x = this.handOnHip.target = 0;
    const b = this.body;
    b.rootLocked = false; b.support = 0; b.supportS = 0; b.gait.k = b.gait.kT = 0; b.gait.run = 0; b.drop = 0;
    for (const f of b.feet) { f.free = false; f.ankleAt = null; f.pole = null; f.footQuat = null; f._from = null; f.swing = null; f.heelRise = 0; f.lift = 0; f.pitch = 0; }
    this.rig.swingG.rotation.set(0, 0, 0); this.rig.squash.scale.set(1, 1, 1); this.rig.squash.rotation.set(0, 0, 0); this.rig.squash.position.set(0, 0, 0);
  }

  /** Free mode: put her standing at `pos` (world) facing `yaw`, no transition. */
  teleport(pos, yaw = this.body.yaw) {
    this.reset();
    this.body.place(pos, yaw);
    this._writeRoot();
    this.update(0);
    this.rig.resetSecondary();
  }

  /**
   * Game mode: the same inputs as the game's HeroRig.update (vx, vy, grounded, runSpeed, wall, skid, glide, crouch,
   * hurt, pose, landImpact, liana, lianaLaunch, lianaDrop, groundPound, swingTh, yaw) plus `facing` (−1 | 1) and
   * `onLiana` (alias of `liana`). The caller places `object3d` itself (game tiles). null hands her back to free mode.
   */
  setLocomotion(s) {
    if (!s) { this._toFree(); return; }
    if (this.mode !== 'game') this._toGame();
    if (s.facing != null) this.rig.setFacing(s.facing);
    this.loco = s.onLiana && !s.liana ? { ...s, liana: s.onLiana } : s;
  }

  /** Named action → Promise (resolves { name, interrupted } when it ends or another action replaces it). */
  play(name, opts = {}) {
    const def = this.actions[name];
    if (!def) return Promise.reject(new Error(`Mara: unknown action ${name}`));
    this._toFree();
    this._cancel();
    let resolve;
    const promise = new Promise((r) => { resolve = r; });
    const gen = def(this, opts);
    this.action = { name, gen, resolve, opts, t: 0 };
    this._emit('action:start', { name });
    return promise;
  }
  /** Stop the current action (its layers fade out); idle resumes if autoIdle. */
  stop() { this._cancel(); }
  get current() { return this.action?.name ?? null; }

  /**
   * Hold a prop. 'handR' | 'handL': parented to the hand so its SOCKET_Grip sits in the glove's grip. 'both': carried
   * in front of her; the right hand grips SOCKET_Grip and the left SOCKET_Support (actions such as aimCamera move it).
   */
  attach(prop, hand = 'handR', opts = {}) {
    this.detach(prop, { keepParent: true });
    const grip = prop.getObjectByName('SOCKET_Grip');
    const support = prop.getObjectByName('SOCKET_Support') ?? prop.getObjectByName('SOCKET_GripL');
    if (hand === 'both') {
      this._propHome.add(prop);
      const rec = { mode: 'both', grip, support, w: opts.w ?? 1 };
      this.held.set(prop, rec);
      return rec;
    }
    const side = hand === 'handL' ? 'L' : 'R';
    const bone = this.bones[`Hand.${side}`];
    bone.add(prop);
    // prop pose under the hand: (socket in hand space) · (socket in prop space)⁻¹
    const socketInHand = new Group();
    socketInHand.position.copy(GRIP);
    if (side === 'R') socketInHand.quaternion.setFromAxisAngle(new Vector3(0, 0, 1), Math.PI);
    socketInHand.updateMatrix();
    prop.position.set(0, 0, 0); prop.quaternion.identity(); prop.scale.setScalar(opts.scale ?? prop.scale.x);
    prop.updateMatrixWorld(true);
    if (grip) {
      const sInProp = grip.matrixWorld.clone().premultiply(prop.matrixWorld.clone().invert());
      const m4 = socketInHand.matrix.clone().multiply(sInProp.invert());
      m4.decompose(prop.position, prop.quaternion, _v);
      prop.scale.multiply(_v);
    } else prop.position.copy(GRIP);
    const rec = { mode: 'hand', side, grip, support };
    this.held.set(prop, rec);
    return rec;
  }
  detach(prop, { keepParent = false, parent = null } = {}) {
    if (!this.held.has(prop)) return;
    this.held.delete(prop);
    if (keepParent) return;
    const to = parent ?? this.object3d.parent;
    if (to) to.attach(prop); else prop.removeFromParent();
  }

  /** Per-frame update (the director calls it once per frame). */
  update(dt) {
    dt = clamp(dt || 0, 0, 1 / 20);
    this.t += dt;
    if (this.mode === 'game') return this._updateGame(dt);
    if (this.mode === 'scrub') { this._scrubIdleStep?.(); this._flush(); return; }   // posed by scrub() (+ the hang idle)
    this._runAction(dt);
    const b = this.body;
    b.update(dt);
    this._writeRoot();
    // 1. base pose
    const P = this.P;
    this._basePose(P, dt);
    // 2. action layers (pre: pose channels)
    this._tickLayers(dt);
    for (const L of this.layers) if (L.pre && L.w > 0) L.pre(P, L.w, dt);
    // 3. look-at
    this._lookAt(P, dt);
    // 4. FK (+ model-space arm IK requested by poses)
    this.rig._applyPose(P);
    this.model.updateMatrixWorld(true);
    // 5. legs: pelvis drop for reach, then IK onto the planted / swinging feet
    this._legs(dt);
    // 6. layers (post: hand IK requests, props)
    this._resetReq();
    for (const L of this.layers) if (L.post && L.w > 0) L.post(L.w, dt);
    this._holdProps();
    // 7. arms
    this._arms();
    // 8. secondary motion
    this._chains(dt);
    this._flush();
  }

  // ------------------------------------------------------------------ modes
  _toFree() {
    if (this.mode === 'free') return;
    if (this.mode === 'scrub') { this._leaveScrub(); return; }
    this.mode = 'free';
    const rig = this.rig;
    // take over where the game left her: root, heading, feet under the ankles
    this.object3d.updateMatrixWorld(true);
    const pos = this.object3d.getWorldPosition(new Vector3());
    const yaw = rig.yaw;
    rig.swingG.rotation.set(0, 0, 0); rig.squash.scale.set(1, 1, 1); rig.squash.rotation.set(0, 0, 0); rig.squash.position.set(0, 0, 0);
    this.body.place(pos, yaw);
    for (const f of this.body.feet) {
      const a = this.bones[`Foot.${f.side}`].getWorldPosition(_v);
      f.pos.set(a.x, this.groundY(a.x, a.z, pos.y), a.z);
    }
    this.loco = null;
  }
  _toGame() {
    this._cancel(true);
    this.mode = 'game';
    this.rig.yaw = this.body.yaw; this.rig.yawVel = 0;
    for (const L of this.layers) L.x = 0;
    this.layers = this.layers.filter((L) => L.keep);
  }
  _updateGame(dt) {
    const s = this.loco ?? { vx: 0, vy: 0, grounded: true };
    for (const c of this.rig.chains) if (c.p._base) c.p.stiff = c.p._base;
    const P = this.rig.gamePose(dt, s);
    this._lookAt(P, dt);
    this.rig._applyPose(P);
    this.object3d.updateMatrixWorld(true);
    this._resetReq();
    this._holdProps();
    this._arms();
    this.rig._simulateChains(dt, s.vx || 0, s.vy || 0);
    this._flush();
  }

  // ------------------------------------------------------------------ actions
  _cancel(silent = false) {
    const a = this.action;
    if (!a) return;
    this.action = null;
    try { a.gen.return(); } catch (e) { console.warn('[mara] action cleanup', e); }
    if (!silent) this._emit('action:end', { name: a.name, interrupted: true });
    a.resolve({ name: a.name, interrupted: true });
  }
  _runAction(dt) {
    if (!this.action && this.autoIdle && this.actions.idle) {
      // a posture that holds her (hanging on the rope, seated) has its own idle
      const gen = this._hold ? this._hold() : this.actions.idle(this, { auto: true });
      this.action = { name: 'idle', gen, resolve: () => {}, opts: {}, t: 0, auto: true };
    }
    const a = this.action;
    if (!a) return;
    a.t += dt;
    let r;
    try { r = a.gen.next(dt); } catch (e) { console.error('[mara] action', a.name, e); r = { done: true, value: { error: e } }; }
    if (r.done && this.action === a) {
      this.action = null;
      this._emit('action:end', { name: a.name, interrupted: false });
      a.resolve({ name: a.name, interrupted: false, ...(r.value ?? {}) });
    }
  }

  /** Get / create a named layer. opts: { pre(P, w, dt), post(w, dt), fade, order }. Re-using a name keeps its weight. */
  layer(name, opts = {}) {
    let L = this.layers.find((l) => l.name === name);
    if (!L) {
      L = new Layer(name, opts);
      this.layers.push(L);
      this.layers.sort((a, b) => a.order - b.order);
    } else {
      if (opts.pre !== undefined) L.pre = opts.pre;
      if (opts.post !== undefined) L.post = opts.post;
      if (opts.fade != null) L.fade = opts.fade;
      L.target = 1;
    }
    return L;
  }
  getLayer(name) { return this.layers.find((l) => l.name === name) ?? null; }
  _tickLayers(dt) {
    for (const L of this.layers) {
      const step = dt / Math.max(1e-3, L.fade);
      L.x = L.target > L.x ? Math.min(L.target, L.x + step) : Math.max(L.target, L.x - step);
    }
    if (this.layers.some((L) => L.target === 0 && L.x === 0 && !L.keep)) {
      this.layers = this.layers.filter((L) => !(L.target === 0 && L.x === 0 && !L.keep));
    }
  }

  // ------------------------------------------------------------------ base pose (free mode)
  _basePose(P, dt) {
    const t = this.t, b = this.body;
    this._standPose(P, t, dt);
    if (b.gait.k > 0.002) {
      const T = this.T;
      const run = b.gait.run || 0;
      this.rig._run(T, b.gait.w / TAU, run);
      // her own walk: smaller arm swing; the pelvis turns with the stride (brings the hip toward the reaching foot,
      // which keeps the legs long at heel strike); legs are IK'd anyway. Jogging keeps the game's run arms.
      T.s('Hips', 0.02 + 0.06 * run, T.get('Hips', 1) * lerp(1.5, 1, run), T.get('Hips', 2) * 0.6);
      if (run < 1) for (const s of SIDES) {
        T.s(`UpperArm.${s}`, lerp(T.get(`UpperArm.${s}`, 0) * 0.72 + 0.02, T.get(`UpperArm.${s}`, 0), run), lerp(0.12, 0.15, run), lerp(-0.6, T.get(`UpperArm.${s}`, 2), run));
        T.s(`LowerArm.${s}`, lerp(T.get(`LowerArm.${s}`, 0) * 0.8, T.get(`LowerArm.${s}`, 0), run), 0.3, 0);
      }
      const d = NCH * 3;
      T.d[d] = P.d[d] + 0.012 * b.supportS; T.d[d + 1] = P.d[d + 1]; T.d[d + 2] = P.d[d + 2];
      blendPose(P, T, b.gait.k, MASK.upper);
    }
    // walking lean: into acceleration and speed (character space)
    fwd(b.yaw, _f);
    const along = b.acc.dot(_f) / this.scale, sp = b.vel.dot(_f) / this.scale;
    P.a('Spine', clamp(along * 0.012, -0.06, 0.06) + clamp(sp * 0.025, -0.03, 0.04));
  }

  _standPose(P, t, dt) {
    const b = this.body;
    P.zero();
    const br = Math.sin(t * TAU / 3.9), br2 = Math.sin(t * TAU / 3.9 - 0.7);
    const sup = b.supportS;
    const sway = 0.005 * Math.sin(t * TAU / 9.3) + 0.003 * Math.sin(t * TAU / 5.1);
    P.hips(0.034 * sup + sway, 0.0025 * br, 0.004 * Math.sin(t * TAU / 11.7));
    P.s('Hips', 0.0, 0.06 * sup, 0.05 * sup);
    P.s('Spine', 0.025, -0.03 * sup, -0.035 * sup);
    P.s('Chest', -0.035 - 0.016 * br, -0.012 * sup, -0.02 * sup);
    P.s('Neck', 0.02 + 0.008 * br2, 0, 0.012 * sup);
    P.s('Head', 0.035 - 0.006 * br2, 0, 0.022 * sup - 0.008);
    P.s('Shoulder.L', 0, 0, -0.025 + 0.014 * br); P.s('Shoulder.R', 0, 0, -0.025 + 0.014 * br);
    P.s('UpperArm.L', 0.03, 0.12, -0.6 + 0.012 * br); P.s('LowerArm.L', 0.26, 0.32, 0); P.s('Hand.L', 0.12, 0, 0.1);
    P.s('UpperArm.R', 0.05, 0.1, -0.59 + 0.012 * br); P.s('LowerArm.R', 0.3, 0.28, 0); P.s('Hand.R', 0.15, 0, 0.1);
    // signature stance: left hand resting on the belt (the game's idle), faded in by the idle behaviour
    const H = this.handOnHip;
    H.x = damp(H.x, H.target * (1 - b.gait.k), 3.2, dt);
    if (H.x > 0.002) {
      const T = this.T2.zero();
      T.s('UpperArm.L', 0.35, -0.9, -0.1); T.s('LowerArm.L', 1.5, 0, 0); T.s('Hand.L', 0.35, 0, -0.55);
      T.ik('L', 1, 0.205 + 0.034 * sup, 1.045, 0.035, 0.52, 1.18, -0.2);
      blendPose(P, T, smoother(H.x), MASK.armL);
    }
  }

  // ------------------------------------------------------------------ look-at
  _lookAt(P, dt) {
    const L = this.look;
    const target = L.action ?? L.user;
    L.w = damp(L.w, target ? L.gain : 0, target ? 3.5 : 2.5, dt);
    let ty = 0, tp = 0;
    if (target) {
      const head = this.bones.Head.getWorldPosition(_v);
      head.y += 0.08 * this.scale;
      _v2.subVectors(target, head);
      const yaw = this.yaw;
      ty = clamp(wrap(Math.atan2(_v2.x, _v2.z) - yaw), -1.85, 1.85);
      tp = clamp(-Math.atan2(_v2.y, Math.hypot(_v2.x, _v2.z)), -0.6, 0.75);
      // the head follows the eyes: fast for small corrections, slower for big turns
    }
    const om = 6.5 * L.speed;
    const { spring } = this.constructor;
    spring(L.yaw, ty, om, dt);
    spring(L.pitch, tp, om * 1.15, dt);
    const w = L.w, Y = L.yaw.x * w, Pt = L.pitch.x * w;
    if (Math.abs(Y) + Math.abs(Pt) < 1e-4) return;
    const share = (k, cap) => clamp(Y * k, -cap, cap);
    P.a('Spine', 0.04 * Pt, share(0.12, 0.22), 0);
    P.a('Chest', 0.12 * Pt, share(0.2, 0.36), 0);
    P.a('Neck', 0.3 * Pt, share(0.26, 0.42), 0);
    P.a('Head', 0.55 * Pt, share(0.42, 0.85), -0.05 * Y);
  }
  static spring(s, target, omega, dt) {
    const k = omega * omega, c = 2 * omega;
    s.v += (-(s.x - target) * k - s.v * c) * dt;
    s.x += s.v * dt;
    return s.x;
  }

  // ------------------------------------------------------------------ root
  _writeRoot() {
    const b = this.body, root = this.object3d, rig = this.rig;
    if (root.parent) { _v.copy(b.pos); root.parent.worldToLocal(_v); root.position.copy(_v); } else root.position.copy(b.pos);
    rig.yaw = b.yaw; rig.yawVel = 0;
    rig.yawGroup.rotation.y = b.yaw;
    rig.swingG.rotation.set(0, 0, 0);
    root.updateMatrixWorld(true);
  }

  /** Move the Hips bone so it sits at a world point (blended by w) — used by seated poses. Call from a layer's pre. */
  hipsTo(P, world, w) {
    const hb = this.bones.Hips, r = this.rig.rest.Hips;
    _v.copy(world);
    hb.parent.worldToLocal(_v);
    const o = NCH * 3, d = P.d;
    d[o] = lerp(d[o], _v.x - r.p.x, w); d[o + 1] = lerp(d[o + 1], _v.y - r.p.y, w); d[o + 2] = lerp(d[o + 2], _v.z - r.p.z, w);
  }

  // ------------------------------------------------------------------ legs
  _legs(dt) {
    const b = this.body, s = this.scale;
    const w = b.legW;
    if (w <= 0.001) return;
    const hips = this.bones.Hips;
    // pelvis drop so both ankles are reachable with soft knees
    let need = 0;
    for (const f of b.feet) {
      if (f.ankleAt) f.ankle.copy(f.ankleAt); else b.ankleTarget(f, f.ankle);
      if (f.w * w < 0.5 || f.free) continue;
      // a swinging leg just bends: it only asks the pelvis to come down near lift-off / contact
      const k = f.swing ? 1 - sstep(0.04, 0.2, f.swing.u) * (1 - sstep(0.88, 1, f.swing.u)) : 1;
      if (k < 0.01) continue;
      const up = this.bones[`UpperLeg.${f.side}`], lo = this.bones[`LowerLeg.${f.side}`], ft = this.bones[`Foot.${f.side}`];
      const hip = up.getWorldPosition(_v), knee = lo.getWorldPosition(_v2), ank = ft.getWorldPosition(_v3);
      // a flat standing foot keeps a soft knee; a reaching (heel strike) or pushing (heel up) leg may go long
      const soft = f.swing || Math.abs(f.pitch) > 0.05 ? 0.9985 : 0.994;
      const reach = (hip.distanceTo(knee) + knee.distanceTo(ank)) * soft;
      const dx = f.ankle.x - hip.x, dz = f.ankle.z - hip.z, dy = hip.y - f.ankle.y;
      const hz = Math.hypot(dx, dz);
      const vmax = Math.sqrt(Math.max(0, reach * reach - hz * hz));
      need = Math.max(need, (dy - vmax) * k);
    }
    b.drop = need > b.drop ? (dt > 0 ? Math.min(need, b.drop + 0.9 * this.scale * dt) : need) : damp(b.drop, need, 24, dt);
    if (b.drop > 1e-5) {
      _v.set(0, -b.drop, 0);
      // world down → hips parent space
      const pw = hips.parent.matrixWorld;
      _v4.setFromMatrixScale(pw);
      hips.parent.getWorldQuaternion(_q).invert();
      _v.applyQuaternion(_q).divide(_v4);
      hips.position.add(_v);
      hips.updateWorldMatrix(false, true);
    }
    for (const f of b.feet) {
      const fw = f.w * w;
      if (fw <= 0.001) continue;
      const up = this.bones[`UpperLeg.${f.side}`], lo = this.bones[`LowerLeg.${f.side}`], ft = this.bones[`Foot.${f.side}`];
      // knee points along the foot, a touch outward
      fwd(f.yaw, _f); left(f.yaw, _l);
      up.getWorldPosition(_v2);
      _v.copy(_v2).lerp(f.ankle, 0.5).addScaledVector(_f, 0.6 * s).addScaledVector(_l, f.sgn * 0.06 * s);
      if (f.pole) _v.lerp(f.pole, f.poleW ?? 1);
      if (f.ankleAt) { twoBoneIK(up, lo, ft, f.ankle, _v, fw, 0.9995); if (f.footQuat) setWorldQuat(ft, f.footQuat, fw); continue; }
      twoBoneIK(up, lo, ft, f.ankle, _v, fw, 0.9995);
      // foot orientation: yaw + pitch over the rest (flat) orientation
      _yawQ.setFromAxisAngle(UP, f.yaw);
      _pitchQ.setFromAxisAngle(AX, f.pitch);
      _q.copy(_yawQ).multiply(_pitchQ).multiply(this.restQ[`Foot.${f.side}`]);
      setWorldQuat(ft, _q, fw);
      // toes stay flat on the ground while the heel is up and the foot is down
      const toeFlat = f.pitch > 0 ? clamp(1 - f.lift / (0.03 * s), 0, 1) * sstep(0, 0.12, f.pitch) : 0;
      if (toeFlat > 0.001) {
        _q2.copy(_yawQ).multiply(this.restQ[`Toe.${f.side}`]);
        setWorldQuat(this.bones[`Toe.${f.side}`], _q2, toeFlat * fw);
      }
    }
  }

  // ------------------------------------------------------------------ arms
  _newReq() { return { w: 0, pos: new Vector3(), pole: new Vector3(), quat: new Quaternion(), qw: 0, grip: true }; }
  _resetReq() { for (const s of SIDES) { const r = this.req[s]; r.w = 0; r.qw = 0; } }
  /**
   * Request a hand target this frame (call from a layer's post). `pos` = where the glove's grip centre goes (or the
   * wrist with { grip: false }); `quat` = hand world orientation (see handFrame); `pole` = elbow hint (world).
   */
  reach(side, pos, { quat = null, pole = null, w = 1, qw = w, grip = true } = {}) {
    if (w <= 0) return;
    const r = this.req[side];
    if (!pole) pole = this.defaultPole(side, _v4);
    if (r.w === 0) {
      r.pos.copy(pos); r.pole.copy(pole); r.w = w; r.grip = grip;
      if (quat) { r.quat.copy(quat); r.qw = qw; }
      return;
    }
    const k = w;
    r.pos.lerp(pos, k); r.pole.lerp(pole, k);
    if (quat) { if (r.qw === 0) r.quat.copy(quat); else r.quat.slerp(quat, k); r.qw = r.qw + qw * (1 - r.qw); }
    r.w = r.w + w * (1 - r.w);
  }
  defaultPole(side, out = new Vector3()) {
    const sg = side === 'L' ? 1 : -1, s = this.scale;
    this.bones[`UpperArm.${side}`].getWorldPosition(out);
    return out.addScaledVector(left(this.yaw, _l), sg * 0.35 * s).addScaledVector(fwd(this.yaw, _f), -0.25 * s).addScaledVector(UP, -0.35 * s);
  }
  _arms() {
    for (const side of SIDES) {
      const r = this.req[side];
      if (r.w <= 0.001) continue;
      const ua = this.bones[`UpperArm.${side}`], la = this.bones[`LowerArm.${side}`], hand = this.bones[`Hand.${side}`];
      _v.copy(r.pos);
      if (r.grip) {
        // grip centre → wrist through the wanted (or current) hand orientation
        if (r.qw > 0) _q.copy(hand.getWorldQuaternion(_q2)).slerp(r.quat, r.qw); else hand.getWorldQuaternion(_q);
        _v2.copy(GRIP).multiplyScalar(this.scale).applyQuaternion(_q);
        _v.sub(_v2);
      }
      // partial weights move the hand along a straight line from where FK put it (no swinging arcs through space),
      // and only fade the elbow solution in over the first quarter of the weight
      const w = Math.min(1, r.w);
      if (w < 0.999) {
        hand.getWorldPosition(_v2);
        _v.lerpVectors(_v2, _v, w);
      }
      twoBoneIK(ua, la, hand, _v, r.pole, sstep(0, 0.3, w), 0.9995);
      if (r.qw > 0.001) setWorldQuat(hand, r.quat, r.qw);
    }
  }
  /** World position of a hand's grip centre (after the pipeline ran). */
  gripPoint(side, out = new Vector3()) {
    const hand = this.bones[`Hand.${side}`];
    return out.copy(GRIP).applyMatrix4(hand.matrixWorld);
  }

  // ------------------------------------------------------------------ props
  _holdProps() {
    for (const [prop, rec] of this.held) {
      if (rec.mode !== 'both') continue;
      prop.updateMatrixWorld(true);
      const w = rec.w ?? 1;
      if (rec.grip) {
        rec.grip.getWorldPosition(_v); rec.grip.getWorldQuaternion(_q);
        this.reach('R', _v, { quat: handFrame('R', _v2.set(0, 0, -1).applyQuaternion(_q), _v3.set(1, 0, 0).applyQuaternion(_q), _q2), pole: rec.poleR ?? null, w: w * (rec.wR ?? 1) });
      }
      if (rec.support) {
        rec.support.getWorldPosition(_v); rec.support.getWorldQuaternion(_q);
        this.reach('L', _v, { quat: handFrame('L', _v2.set(0, 0, -1).applyQuaternion(_q), _v3.set(1, 0, 0).applyQuaternion(_q), _q2), pole: rec.poleL ?? null, w: w * (rec.wL ?? 1) });
      }
    }
  }
  /** Place a 'both'-held prop at a world transform (call from a layer's post, before the hands are solved). */
  placeProp(prop, worldPos, worldQuat) {
    const home = this._propHome;
    home.updateWorldMatrix(true, false);
    _v.copy(worldPos); home.worldToLocal(_v);
    prop.position.copy(_v);
    home.getWorldQuaternion(_q).invert();
    prop.quaternion.copy(_q).multiply(worldQuat);
    prop.updateMatrixWorld(true);
  }

  // ------------------------------------------------------------------ secondary
  _chains(dt) {
    const rig = this.rig, b = this.body;
    rig.acc.set(b.acc.x, b.acc.y);
    rig.extraColliders = null;
    const cols = this._postureColliders ? [...this.colliders, ...this._postureColliders] : this.colliders;
    if (cols.length) {
      const o = this.object3d.getWorldPosition(_v);
      rig.extraColliders = this._colWork ??= [];
      rig.extraColliders.length = 0;
      this._colPool ??= [];
      cols.forEach((c, i) => {
        const e = this._colPool[i] ??= { a: new Vector3(), b: new Vector3(), r: 0 };
        e.a.copy(c.a).sub(o); e.b.copy(c.b ?? c.a).sub(o); e.r = c.r;
        rig.extraColliders.push(e);
      });
    }
    // free mode moves at walking pace, not run-and-jump: firmer scarf so a leaning torso can't fold it through the body
    for (const c of rig.chains) {
      if (c.p.kind !== 'scarf') continue;
      c.p._base ??= c.p.stiff;
      c.p.stiff = c.p._base * this.scarfStiff;
    }
    rig._simulateChains(dt, b.vel.x, b.vel.y, b.vel.z, b.acc.z, false);
  }

  /**
   * Relight her for a scene (toon look): { color, intensity (rim strength, default 0.8), dir (world Vector3 the rim
   * light comes from; null = follow the shared sun of updateSharedUniforms), fill (0..1 flat lift of her albedo, for
   * night scenes), fillColor }. Omitted keys keep their value; setRim(null) restores the game's defaults.
   * The materials are shared by every Mara instance (there is one on the page).
   */
  setRim(o = null) {
    const mats = new Set();
    for (const mesh of this.rig.meshes) if (mesh.material) mats.add(mesh.material);
    this._rimDefaults ??= new Map();
    for (const mat of mats) {
      const U = mat.userData?.toon;
      if (!U) {
        // standard look: only the fill, as an emissive lift
        if (mat.emissive) {
          if (!o) mat.emissive.setRGB(0, 0, 0);
          else if (o.fill != null) mat.emissive.set(o.fillColor ?? 0xffffff).multiplyScalar(0.3 * o.fill);
        }
        continue;
      }
      if (!this._rimDefaults.has(mat)) this._rimDefaults.set(mat, { rim: U.uRim.value, color: U.uRimColor.value.clone() });
      const d = this._rimDefaults.get(mat);
      if (!o) {
        U.uRim.value = d.rim; U.uRimColor.value.copy(d.color); U.uFill.value.setRGB(0, 0, 0); U.uRimDirOn.value = 0;
        this._rimDir = null;
        continue;
      }
      if (o.color != null) U.uRimColor.value.set(o.color);
      if (o.intensity != null && d.rim > 0) U.uRim.value = o.intensity;
      if (o.fill != null) U.uFill.value.set(o.fillColor ?? 0xffffff).multiplyScalar(o.fill);
      if (o.dir !== undefined) U.uRimDirOn.value = o.dir ? 1 : 0;
      // low shader tier skips the toon extras: lift with emissive instead
      if (o.fill != null && mat.userData.toonLite?.()) mat.emissive.set(o.fillColor ?? 0xffffff).multiplyScalar(0.3 * o.fill);
    }
    if (o && o.dir !== undefined) this._rimDir = o.dir ? o.dir.clone().normalize() : null;
    if (!this._rimHook) {
      this._rimHook = true;
      const toView = (r, sc, cam, geo, mat) => {
        const U = mat?.userData?.toon;
        if (U && this._rimDir) U.uRimDir.value.copy(this._rimDir).transformDirection(cam.matrixWorldInverse);
      };
      for (const mesh of this.rig.meshes) mesh.onBeforeRender = toView;
    }
    return this;
  }

  /** Free the GPU resources of this instance's outline / props (materials are shared between instances). */
  dispose() {
    this._cancel(true);
    this.object3d.removeFromParent();
    this.handlers.clear();
  }
}
