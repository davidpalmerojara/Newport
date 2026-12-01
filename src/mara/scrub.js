// Scrubbable actions for scroll-driven beats.
//
//   mara.scrub(seq, t, opts)   → pose Mara at time t of an action / sequence (deterministic, reversible)
//   mara.bake(seq, opts)       → Promise<{ duration, events }>: bake ahead of time in small idle chunks
//   mara.unscrub()             → back to free mode where the scrub left her (also: play / teleport / setLocomotion)
//
// A sequence is baked once on a hidden twin (same GLB, scale, ground, seed): the real pipeline (actions, IK, springs)
// runs at a fixed 60 Hz from `opts.from` and every 1/30 s the full pose is recorded — root, the 34 bones' local
// rotations, the hips offset, the held camera, the laptop lid. scrub(t) only interpolates two recorded frames, so it is
// cheap every frame and identical forward and backward; springs come out exactly as they settled in the bake.
// Baking runs lazily (within a time budget per scrub call) or ahead of time with bake().
import { Quaternion, Vector3 } from 'three';
import { heroFromGltf } from './vendor/heroRig.js';
import { Mara } from './mara.js';
import { createCameraProp } from './props/camera.js';
import { clamp, lerp, wrap } from './util.js';

const STEP = 1 / 60;
const REC = 2;              // record every 2nd step → 30 frames per second
const FPS = 60 / REC;
const MAX_T = 90;
const _q = new Quaternion(), _q2 = new Quaternion(), _v = new Vector3();
const _qa = [0, 0, 0, 1];

function normalize(seq, opts) {
  if (typeof seq === 'string') return [[seq, opts.actionOpts ?? {}, opts.hold]];
  return seq.map((s) => (typeof s === 'string' ? [s, {}] : s));
}

const ids = new WeakMap();
let nextId = 1;
const idOf = (o) => { if (!ids.has(o)) ids.set(o, nextId++); return ids.get(o); };
function keyOf(seq, opts) {
  if (opts.key != null) return String(opts.key);
  const rep = (k, v) => {
    if (v && typeof v === 'object') {
      if (v.isVector3) return [+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4)];
      if (v.isObject3D || v.getPointAt || v.isQuaternion) return `#${idOf(v)}`;
    }
    if (typeof v === 'function') return `fn${idOf(v)}`;
    return v;
  };
  return JSON.stringify([seq, opts.from, opts.seed], rep);
}

class Bake {
  constructor(owner, seq, opts) {
    this.owner = owner;
    this.steps = normalize(seq, opts);
    this.opts = opts;
    this.frames = [];
    this.events = [];
    this.t = 0;          // simulated time
    this.done = false;
    this.duration = null;
    this.i = -1;
    this.hold = null;
    const gltf = owner.rig.gltf;
    if (!gltf) throw new Error('Mara.scrub: the hero GLTF is not available (create Mara with createMara)');
    const twin = this.twin = new Mara(heroFromGltf(gltf, { outline: false, look: 'toon' }), {
      groundAt: owner.groundAt, seed: opts.seed ?? owner.opts.seed ?? 7, autoIdle: true, scarfStiff: owner.scarfStiff,
    });
    twin.object3d.scale.copy(owner.object3d.scale);
    twin.setLandmarks(owner.landmarks);
    twin.setColliders(owner.colliders);
    twin.camera = opts.cameraProp ? opts.cameraProp.clone(true) : createCameraProp();
    twin.camera.visible = false;
    twin.object3d.add(twin.camera);   // the twin has no parent: its root space is world space
    const from = opts.from ?? { position: owner.position.clone(), yaw: owner.yaw };
    twin.teleport(from.position, from.yaw ?? 0);
    this.bones = [];
    twin.model.traverse((o) => { if (o.isBone) this.bones.push(o); });
    this.stride = 7 + this.bones.length * 4 + 8 + 2;
    twin.on('*', (d, e) => {
      this.events.push({ t: this.t, name: e, data: d });
      if (e === 'action:end' && !d.interrupted && this.i >= 0 && d.name === this.steps[this.i]?.[0]) this.next();
    });
    // frame 0 = the first step already applied (e.g. an instant seated start), not the bare teleport
    this.next();
    twin.update(0);
    this.record();
  }

  next() {
    this.i++;
    (this.stepStarts ??= []).push(this.t);
    const st = this.steps[this.i];
    if (!st) { this.finish(); return; }
    const [name, o = {}, hold] = st;
    this.hold = hold != null ? this.t + hold : null;
    this.twin.play(name, o);
  }

  finish() {
    if (this.done) return;
    this.done = true;
    if ((this.frames.length - 1) / FPS < this.t - 1e-6) this.record();   // the final pose, at the next frame slot
    this.duration = (this.frames.length - 1) / FPS;
    this.twin.dispose();
  }

  record() {
    const m = this.twin, f = new Float32Array(this.stride);
    const b = m.body;
    f[0] = b.pos.x; f[1] = b.pos.y; f[2] = b.pos.z; f[3] = b.yaw;
    const hp = m.bones.Hips.position; f[4] = hp.x; f[5] = hp.y; f[6] = hp.z;
    let k = 7;
    for (const bone of this.bones) { const q = bone.quaternion; f[k++] = q.x; f[k++] = q.y; f[k++] = q.z; f[k++] = q.w; }
    const cam = m.camera;
    f[k++] = cam && cam.visible ? 1 : 0;
    if (cam) {
      cam.updateWorldMatrix(true, false);
      cam.getWorldPosition(_v); cam.getWorldQuaternion(_q);
      // world → the twin's root space is world (no parent) but the twin root moves: store world
      f[k++] = _v.x; f[k++] = _v.y; f[k++] = _v.z; f[k++] = _q.x; f[k++] = _q.y; f[k++] = _q.z; f[k++] = _q.w;
    } else k += 7;
    f[k++] = m._lidF ?? -1;
    f[k++] = m._rope && m._rope.hang > 0.5 && m._rope.gripW.L > 0.5 ? 1 : 0;   // hanging (for the idle sway)
    this.frames.push(f);
  }

  /** Simulate until `until` seconds (or done), stopping after `budgetMs`. */
  advance(until, budgetMs = Infinity) {
    const t0 = performance.now();
    const m = this.twin;
    // the twin may move the scene's laptop lid while it bakes: give it back as it was
    const lid = this.opts.laptop?.getObjectByName('Lid');
    const lid0 = lid ? lid.rotation.x : 0;
    let n = 0;
    while (!this.done && this.t < until) {
      if (this.i < 0) this.next();
      if (this.hold != null && this.t >= this.hold) { this.hold = null; this.next(); if (this.done) break; }
      this.opts.tick?.(this.t);
      m._seqT = this.t;          // rope providers read the sequence time
      m.update(STEP);
      this.steps_ = (this.steps_ ?? 0) + 1;
      this.t = this.steps_ * STEP;
      if (this.steps_ % REC === 0) this.record();
      if (this.t > MAX_T) this.finish();
      if (++n % 8 === 0 && performance.now() - t0 > budgetMs) break;
    }
    if (lid) lid.rotation.x = lid0;
  }

  get bakedT() { return (this.frames.length - 1) / FPS; }
}

/** Interpolate the recorded frames at t and pose `m` with them. */
function apply(m, bake, t) {
  const fr = bake.frames;
  const x = clamp(t * FPS, 0, fr.length - 1);
  const i0 = Math.floor(x), i1 = Math.min(fr.length - 1, i0 + 1), a = x - i0;
  const A = fr[i0], B = fr[i1];
  const b = m.body;
  b.pos.set(lerp(A[0], B[0], a), lerp(A[1], B[1], a), lerp(A[2], B[2], a));
  b.yaw = A[3] + wrap(B[3] - A[3]) * a;
  m._writeRoot();
  m.bones.Hips.position.set(lerp(A[4], B[4], a), lerp(A[5], B[5], a), lerp(A[6], B[6], a));
  let k = 7;
  const bones = m._scrubBones ??= (() => { const l = []; m.model.traverse((o) => { if (o.isBone) l.push(o); }); return l; })();
  for (const bone of bones) {
    Quaternion.slerpFlat(_qa, 0, A, k, B, k, a);
    bone.quaternion.set(_qa[0], _qa[1], _qa[2], _qa[3]);
    k += 4;
  }
  m.object3d.updateMatrixWorld(true);
  // camera prop
  const vis = A[k] > 0.5;
  const cam = vis ? (m.camera ??= (() => { const c = createCameraProp(); (m.object3d.parent ?? m.object3d).add(c); return c; })()) : m.camera;
  if (cam) {
    cam.visible = vis;
    if (vis) {
      if (m.held.has(cam)) m.detach(cam);
      if (cam.parent !== (m.object3d.parent ?? m.object3d)) (m.object3d.parent ?? m.object3d).add(cam);
      _v.set(lerp(A[k + 1], B[k + 1], a), lerp(A[k + 2], B[k + 2], a), lerp(A[k + 3], B[k + 3], a));
      _q.set(A[k + 4], A[k + 5], A[k + 6], A[k + 7]); _q2.set(B[k + 4], B[k + 5], B[k + 6], B[k + 7]);
      if (B[k] < 0.5) _q2.copy(_q);
      _q.slerp(_q2, a);
      const parent = cam.parent;
      parent.updateWorldMatrix(true, false);
      cam.position.copy(parent.worldToLocal(_v));
      parent.getWorldQuaternion(_q2).invert();
      cam.quaternion.copy(_q2.multiply(_q));
      cam.updateMatrixWorld(true);
    }
  }
  k += 8;
  const lid = A[k] >= 0 ? lerp(A[k], B[k] >= 0 ? B[k] : A[k], a) : null;
  m._scrubHang = A[k + 1] > 0.5 && B[k + 1] > 0.5;
  return lid;
}

/** While the scroll rests on a hanging frame: a gentle pendulum about the hands and loose legs (additive). */
function hangOverlay(m, w) {
  if (w <= 0.001) return;
  const t = m.t, rig = m.rig;
  rig.swingG.rotation.set(0.03 * w * Math.sin(t * 1.1 + 0.8), 0, 0.04 * w * Math.sin(t * 1.55));
  for (const [side, ph] of [['L', 0], ['R', 1.3]]) {
    m.bones[`UpperLeg.${side}`].quaternion.multiply(_q.setFromAxisAngle(_X, 0.14 * w * Math.sin(t * 1.9 + ph)));
    m.bones[`LowerLeg.${side}`].quaternion.multiply(_q.setFromAxisAngle(_X, 0.1 * w * Math.sin(t * 1.9 + ph + 0.9)));
  }
  m.bones.Head.quaternion.multiply(_q.setFromAxisAngle(_X, 0.05 * w * Math.sin(t * 0.7)));
  m.object3d.updateMatrixWorld(true);
}
const _X = new Vector3(1, 0, 0);

/** (for the offline exporter) the baker and its frame rate; frame layout in Bake.record(). */
export { Bake, FPS };

export function installScrub(proto) {
  /**
   * Pose Mara at time `t` (s) of `seq`: an action name, or a list of steps [name, opts, holdSeconds?].
   * opts: { from: { position, yaw } (start; default: where she is at the first call), actionOpts (for a single
   * action name), hold (seconds to keep a free-running single action), key (cache key; default derived from seq +
   * from), seed, tick(t) (called before each baked step: put scene state that Mara touches — a swaying rope — at
   * time t), laptop / onLid(f) (the lid follows closeLaptop), budgetMs (bake time allowed in this call, default 6) }.
   * Returns { t, duration (null until fully baked), baked (seconds available), events (those crossed since the last call) }.
   */
  proto.scrub = function scrub(seq, t, opts = {}) {
    this._bakes ??= new Map();
    const key = keyOf(seq, opts);
    let bake = this._bakes.get(key);
    if (!bake) {
      bake = new Bake(this, seq, opts);
      this._bakes.set(key, bake);
      if (this._bakes.size > 10) this._bakes.delete(this._bakes.keys().next().value);
    }
    if (!bake.done && bake.bakedT < t + 0.1) bake.advance(t + 0.5, opts.budgetMs ?? 6);
    const tt = clamp(t, 0, bake.done ? bake.duration : bake.bakedT);
    if (this.mode !== 'scrub') {
      this.reset();
      this.mode = 'scrub';
      this._scrubLast = { key: null, t: 0 };
    }
    const lid = apply(this, bake, tt);
    const now = this.t;
    const st = this._scrubIdle ??= { t: -1, since: now, w: 0, wall: now };
    if (Math.abs(tt - st.t) > 1e-4) { st.t = tt; st.since = now; }
    st.bake = bake; st.alive = opts.alive !== false;
    this._scrubIdleStep(now);
    if (lid != null && opts.laptop) {
      const lap = opts.laptop, L = lap.getObjectByName('Lid');
      lap.userData._lid0 ??= L ? L.rotation.x : 0;
      (lap.userData.setLid ?? ((f) => { if (L) L.rotation.x = lerp(lap.userData._lid0, Math.PI / 2, f); }))(lid);
    }
    if (lid != null) opts.onLid?.(lid);
    // events crossed going forward (reverse scrolling re-poses but does not replay them)
    const last = this._scrubLast;
    const crossed = [];
    if (last.key === key && tt > last.t) {
      for (const e of bake.events) if (e.t > last.t && e.t <= tt && e.name !== 'action:start') crossed.push(e);
      for (const e of crossed) this._emit(e.name, { ...e.data, scrub: true, t: e.t });
    }
    this._scrubLast = { key, t: tt };
    this._scrubState = { key, t: tt };
    return { t: tt, duration: bake.duration, baked: bake.done ? bake.duration : bake.bakedT, events: crossed };
  };

  /** (internal) the hang idle while the scroll rests: re-pose the held frame + the sway, faded in after 0.3 s. */
  proto._scrubIdleStep = function scrubIdleStep(now = this.t) {
    const st = this._scrubIdle;
    if (!st || !st.bake) return;
    const dt = Math.min(0.1, Math.max(0, now - st.wall)); st.wall = now;
    const still = st.alive && this._scrubHang && now - st.since > 0.3;
    st.w = clamp(st.w + (still ? dt / 0.8 : -dt / 0.25), 0, 1);
    if (st.w > 0.001) {
      if (Math.abs(this._scrubPosedT - st.t) > 1e-6 || st.w > 0) apply(this, st.bake, st.t);
      hangOverlay(this, st.w * st.w * (3 - 2 * st.w));
    }
    this._scrubPosedT = st.t;
  };

  /** Bake a sequence ahead of time in idle-friendly chunks. Resolves { duration, events }. */
  proto.bake = function bakeAhead(seq, opts = {}) {
    this._bakes ??= new Map();
    const key = keyOf(seq, opts);
    let bake = this._bakes.get(key);
    if (!bake) { bake = new Bake(this, seq, opts); this._bakes.set(key, bake); }
    return new Promise((resolve) => {
      const run = () => {
        bake.advance(MAX_T, opts.budgetMs ?? 8);
        if (bake.done) resolve({ duration: bake.duration, events: bake.events.map((e) => ({ t: e.t, name: e.name, data: e.data })) });
        else setTimeout(run, 0);
      };
      run();
    });
  };

  /** Leave scrub mode where the scrub left her (standing, free mode). */
  proto.unscrub = function unscrub() { if (this.mode === 'scrub') this._leaveScrub(); };

  proto._leaveScrub = function leaveScrub() {
    const pos = this.body.pos.clone(), yaw = this.body.yaw;
    const feet = this.body.feet.map((f) => this.bones[`Foot.${f.side}`].getWorldPosition(new Vector3()));
    this.mode = 'free';
    this.reset();
    if (this.camera) this.camera.visible = false;
    this.body.place(pos, yaw);
    this.body.feet.forEach((f, i) => { f.pos.set(feet[i].x, this.groundY(feet[i].x, feet[i].z, pos.y), feet[i].z); });
    this._writeRoot();
    this.rig.resetSecondary();
  };

  /** Forget cached bakes (e.g. after the scene geometry changed). */
  proto.clearBakes = function clearBakes() { this._bakes?.clear(); };
}
