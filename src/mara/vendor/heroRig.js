// Vendored from plataformgame (Mara Vey) — src/actors/heroRig.js @ 9d73d6c.
// Trimmed copy for davidpalmero.dev; the game repo is not modified. Changes vs. origin:
//  - imports: `three` from the package, GLTFLoader/SkeletonUtils from three/addons, no packed-asset/modelUrl/loadProgress;
//    loadHero({ url }) loads hero.glb from a URL (default /assets/mara/hero.glb); heroFromGltf(gltf) clones one more.
//  - update(dt, s) is split: gamePose(dt, s) (state machine → Pose, yaw spring, squash) is followed by _applyPose (FK +
//    arm IK) and _simulateChains (springs), so src/mara can insert its action / look-at / IK layers between them.
//    update(dt, s) still runs both, unchanged in behaviour.
//  - spring chains also read a Z velocity / acceleration (free 3D movement on the site); `planarK` is 0 off the game;
//    the scarf ribbons turn their broad side to `rig.viewDir` (world, default +Z = the game camera); scenes may add
//    capsule colliders (`rig.extraColliders`, origin-relative like the built-in ones).
//  - opts.look: 'toon' (game look, default) | 'standard' (keep the GLB vertex-colour MeshStandardMaterial).
// VERDANT — Mara Vey runtime rig: loads hero.glb and drives the skeleton procedurally
// (no baked clips) so gameplay feel stays instant. Poses are authored as small Euler deltas
// in CHARACTER space (x: pitch, + = top/limb tips toward the back for spine... see POSE NOTES),
// blended by state weights, with damped spring chains for the ponytail and the scarf tails.
//
// POSE NOTES (all values in radians, written for the LEFT side; right side is mirrored):
//   Spine/Chest/Neck/Head x>0 = bend forward, y = twist (+ turns her left side back), z>0 = lean to her right
//   UpperArm z>0 = raise sideways (rest is an A-pose ~44deg down; z=-0.55 = arm at the side), x>0 = swing back
//   LowerArm x>0 = elbow flex (forearm toward the front), y = forearm twist
//   UpperLeg x<0 = swing forward (hip flexion), z>0 = abduct.  LowerLeg x>0 = knee flex.  Foot x>0 = toes down
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { PALETTE } from './palette.js';
import { toonMaterial } from './materials.js';
import { LIANA, vBottom } from './liana.js';

export const DEFAULT_HERO_URL = '/assets/mara/hero.glb';

const SIDED = ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toe'];
const CENTER = ['Hips', 'Spine', 'Chest', 'Neck', 'Head'];
const CH = [...CENTER];
for (const s of ['L', 'R']) for (const b of SIDED) CH.push(`${b}.${s}`);
const IDX = Object.fromEntries(CH.map((n, i) => [n, i]));
const NCH = CH.length;
const HINGED = new Set(['LowerArm', 'Hand']);

const TAU = Math.PI * 2;
const HAND_Y = LIANA.handY;   // hands above the feet in the liana hang pose (the swing pivot, LIANA_SPEC §8.1)
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));

// ---------------------------------------------------------------------------- pose buffer
const IKO = NCH * 3 + 3; // ik block: per side [w, tx*w, ty*w, tz*w, px*w, py*w, pz*w]
class Pose {
  constructor() { this.d = new Float32Array(NCH * 3 + 3 + 14); }
  /** request arm IK (model space target for the WRIST + elbow pole point), blended by weight */
  ik(side, w, tx, ty, tz, px, py, pz) {
    const i = IKO + (side === 'L' ? 0 : 7), d = this.d;
    d[i] += w; d[i + 1] += tx * w; d[i + 2] += ty * w; d[i + 3] += tz * w; d[i + 4] += px * w; d[i + 5] += py * w; d[i + 6] += pz * w;
    return this;
  }
  zero() { this.d.fill(0); return this; }
  /** set channel (for sided bones pass side 'L'|'R'; values are LEFT-convention, mirrored on apply) */
  s(name, x = 0, y = 0, z = 0) { const i = IDX[name] * 3; this.d[i] = x; this.d[i + 1] = y; this.d[i + 2] = z; return this; }
  a(name, x = 0, y = 0, z = 0) { const i = IDX[name] * 3; this.d[i] += x; this.d[i + 1] += y; this.d[i + 2] += z; return this; }
  both(bone, x = 0, y = 0, z = 0) { this.s(`${bone}.L`, x, y, z); this.s(`${bone}.R`, x, y, z); return this; }
  hips(x, y, z) { const i = NCH * 3; this.d[i] = x; this.d[i + 1] = y; this.d[i + 2] = z; return this; }
  addScaled(o, w) { if (w === 0) return this; const a = this.d, b = o.d; for (let i = 0; i < a.length; i++) a[i] += b[i] * w; return this; }
  mul(k) { const a = this.d; for (let i = 0; i < a.length; i++) a[i] *= k; return this; }
  get(name, k) { return this.d[IDX[name] * 3 + k]; }
}

// ---------------------------------------------------------------------------- materials
/**
 * Skinned inverted-hull ink line for the hero. Thickness is scaled per vertex by `outlineW`
 * (baked into COLOR_0.a by the build script: 0 on laces, lens, lapels...) and thins out when the
 * camera gets closer than uRefDist so close-ups keep a crisp, not chunky, line.
 */
export function heroOutlineMaterial(color = PALETTE.uiInk, thickness = 0.012) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uThickness: { value: thickness }, uRefDist: { value: 7.0 } },
    vertexShader: /* glsl */`
      uniform float uThickness; uniform float uRefDist;
      attribute float outlineW;
      #include <common>
      #include <skinning_pars_vertex>
      void main() {
        #include <skinbase_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
        vec3 nV = normalize(normalMatrix * objectNormal);
        float t = uThickness * outlineW * clamp(-mv.z / uRefDist, 0.28, 1.0);
        mv.xyz += nV * t;
        mv.z -= t * 0.5;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide,
    // push the ink hull behind the object's own faces: stops depth-fighting shimmer on mobile GPUs
    polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4,
  });
}

// ---------------------------------------------------------------------------- loading
const _gltfP = new Map();
let _mats = null;
function sharedMaterials() {
  if (_mats) return _mats;
  const body = toonMaterial({ vertexColors: true, rim: 0.8, rimPower: 3.0, sheen: 0.22, spec: 0.0 });
  const face = toonMaterial({ vertexColors: true, rim: 0.0, sheen: 0.0 });
  face.polygonOffset = true; face.polygonOffsetFactor = -2; face.polygonOffsetUnits = -2;
  const outline = heroOutlineMaterial(PALETTE.uiInk, 0.012);
  _mats = { body, face, outline };
  return _mats;
}

/** COLOR_0 arrives as RGBA: move A into `outlineW` and keep an opaque RGB color attribute. */
function splitColorAlpha(geo) {
  if (geo.userData.heroSplit) return;
  const c = geo.getAttribute('color');
  if (!c) return;
  const n = c.count;
  const rgb = new Float32Array(n * 3), w = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    rgb[i * 3] = c.getX(i); rgb[i * 3 + 1] = c.getY(i); rgb[i * 3 + 2] = c.getZ(i);
    w[i] = c.itemSize > 3 ? c.getW(i) : 1;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  geo.setAttribute('outlineW', new THREE.BufferAttribute(w, 1));
  geo.userData.heroSplit = true;
}

/** Loads (once per URL) + clones the hero. opts: { url, gltf, outline=true, receiveShadow=false, look='toon' } */
export async function loadHero(opts = {}) {
  let gltf = opts.gltf;
  if (!gltf) {
    const url = opts.url ?? DEFAULT_HERO_URL;
    if (!_gltfP.has(url)) _gltfP.set(url, new GLTFLoader().loadAsync(url));
    gltf = await _gltfP.get(url);
  }
  const model = SkeletonUtils.clone(gltf.scene);
  const rig = new HeroRig(model, opts);
  rig.gltf = gltf;
  return rig;
}

/** Another rig from an already-loaded GLTF (no fetch). */
export function heroFromGltf(gltf, opts = {}) {
  const rig = new HeroRig(SkeletonUtils.clone(gltf.scene), opts);
  rig.gltf = gltf;
  return rig;
}

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();
const _m = new THREE.Matrix4();

// ---------------------------------------------------------------------------- spring chains
class SpringChain {
  /**
   * @param {THREE.Bone[]} bones chain bones root->tip
   * @param {object} p params {stiff, damp, grav, drag, inertia, flutter, colliders}
   */
  constructor(bones, p) {
    this.bones = bones;
    this.p = p;
    this.n = bones.length;
    this.rest = bones.map((b) => b.quaternion.clone());
    this.axis = [];
    this.len = [];
    for (let i = 0; i < this.n; i++) {
      const child = bones[i + 1];
      if (child) { this.axis.push(child.position.clone().normalize()); this.len.push(child.position.length()); }
      else { this.axis.push(this.axis[i - 1].clone()); this.len.push(this.len[i - 1]); }
    }
    // ribbon normal (rest: facing +Z) in each bone's local frame, used to keep the broad side to camera
    this.nrm = bones.map((b) => new THREE.Vector3(0, 0, 1).applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()));
    this.P = Array.from({ length: this.n + 1 }, () => new THREE.Vector3());
    this.Pp = Array.from({ length: this.n + 1 }, () => new THREE.Vector3());
    this.T = Array.from({ length: this.n + 1 }, () => new THREE.Vector3());
    this.init = false;
  }

  /** rigid (rest-shape) target points in world space given the current parent pose */
  _targets() {
    const b0 = this.bones[0];
    const parent = b0.parent;
    parent.updateWorldMatrix(true, false);
    const pq = parent.getWorldQuaternion(_q3);
    b0.getWorldPosition(this.T[0]);
    const q = _q2.copy(pq);
    for (let i = 0; i < this.n; i++) {
      q.multiply(this.rest[i]);
      _v.copy(this.axis[i]).applyQuaternion(q).multiplyScalar(this.len[i] * this._scale);
      this.T[i + 1].copy(this.T[i]).add(_v);
    }
  }

  reset(origin) {
    this._scale = this._worldScale();
    this._targets();
    for (let i = 0; i <= this.n; i++) { this.P[i].copy(this.T[i]).sub(origin); this.Pp[i].copy(this.P[i]); }
    this.init = true;
  }

  _worldScale() { this.bones[0].getWorldScale(_v3); return (_v3.x + _v3.y + _v3.z) / 3; }

  step(dt, origin, env, time) {
    if (!this.init) this.reset(origin);
    this._scale = this._worldScale();
    this._targets();
    const p = this.p, P = this.P, Pp = this.Pp, T = this.T, n = this.n;
    P[0].copy(T[0]).sub(origin);
    Pp[0].copy(P[0]);
    const dt2 = dt * dt;
    const dampK = Math.exp(-p.damp * dt);
    for (let i = 1; i <= n; i++) {
      const w = i / n;
      const cur = P[i];
      // velocity (verlet)
      _v.copy(cur).sub(Pp[i]).multiplyScalar(dampK);
      Pp[i].copy(cur);
      // forces
      const tx = T[i].x - origin.x, ty = T[i].y - origin.y, tz = T[i].z - origin.z;
      const k = p.stiff * lerp(1.0, p.stiffTip ?? 0.4, w);
      let fx = (tx - cur.x) * k, fy = (ty - cur.y) * k - p.grav, fz = (tz - cur.z) * k;
      // quadratic air drag (normalised to the run speed) + inertia from the body's acceleration
      fx += -env.dvx * p.drag - env.ax * p.inertia;
      fy += -env.dvy * p.drag - env.ay * p.inertia;
      fz += -(env.dvz || 0) * p.drag - (env.az || 0) * p.inertia;
      // flutter: travelling wave, perpendicular to the flow, grows with airspeed
      if (p.flutter) {
        const air = Math.min(1.5, Math.hypot(env.vx, env.vy, env.vz || 0) / 9);
        const wave = Math.sin(time * p.flutterFreq - i * 1.35 + p.phase) * p.flutter * air * w;
        fy += wave;
      }
      cur.x += _v.x + fx * dt2;
      cur.y += _v.y + fy * dt2;
      cur.z += _v.z + fz * dt2;
      // at speed, keep the streamer in the screen plane through its root (reads best side-on)
      if (p.planar) cur.z += (P[0].z - cur.z) * p.planar * env.planarK * w;
    }
    // constraints: lengths (follow-the-leader) + colliders
    for (let it = 0; it < 2; it++) {
      for (let i = 1; i <= n; i++) {
        const L = this.len[i - 1] * this._scale;
        _v.copy(P[i]).sub(P[i - 1]);
        const d = _v.length() || 1e-6;
        P[i].copy(P[i - 1]).addScaledVector(_v, L / d);
        if (env.wallX !== null && Math.sign(env.wallX) * (P[i].x - env.wallX) > 0) P[i].x = env.wallX;
        for (const c of env.colliders) {
          if (c.skip && c.skip(i)) continue;
          // capsule a-b radius r (in origin-relative space)
          _v2.subVectors(c.b, c.a);
          const t = clamp(_v3.subVectors(P[i], c.a).dot(_v2) / Math.max(1e-6, _v2.lengthSq()), 0, 1);
          _v2.multiplyScalar(t).add(c.a);
          _v3.subVectors(P[i], _v2);
          const dd = _v3.length();
          if (dd < c.r) {
            if (dd < 1e-5) _v3.set(0, 0, -1); else _v3.multiplyScalar(1 / dd);
            P[i].copy(_v2).addScaledVector(_v3, c.r);
          }
        }
      }
    }
    // write bone rotations
    for (let i = 0; i < n; i++) {
      const b = this.bones[i];
      b.quaternion.copy(this.rest[i]);
      b.updateWorldMatrix(true, false);
      const wq = b.getWorldQuaternion(_q);
      _v.copy(this.axis[i]).applyQuaternion(wq);
      _v2.copy(P[i + 1]).sub(P[i]).normalize();
      _q2.setFromUnitVectors(_v, _v2);
      // local = parentWorld^-1 * corr * parentWorld * rest
      const pq = b.parent.getWorldQuaternion(_q3);
      _q.copy(pq).invert().multiply(_q2).multiply(pq);
      b.quaternion.premultiply(_q);
      b.updateWorldMatrix(false, false);
      if (p.faceZ) {
        const wq = b.getWorldQuaternion(_q);
        const d = _v.copy(this.axis[i]).applyQuaternion(wq).normalize();
        const nn = _v2.copy(this.nrm[i]).applyQuaternion(wq);
        nn.addScaledVector(d, -nn.dot(d));
        const vd = env.view;
        _v3.copy(vd).addScaledVector(d, -d.dot(vd));
        if (nn.lengthSq() > 1e-6 && _v3.lengthSq() > 1e-4) {
          nn.normalize(); _v3.normalize();
          if (nn.dot(_v3) < 0) _v3.negate();
          const ang = Math.atan2(_v2.crossVectors(nn, _v3).dot(d), nn.dot(_v3)) * p.faceZ;
          _q2.setFromAxisAngle(d, ang);
          b.parent.getWorldQuaternion(_q3);
          _q.copy(_q3).invert().multiply(_q2).multiply(_q3);
          b.quaternion.premultiply(_q);
          b.updateWorldMatrix(false, false);
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------- the rig
export { Pose, CH, IDX, NCH };

export class HeroRig {
  constructor(model, opts = {}) {
    this.root = new THREE.Group();
    this.root.name = 'HeroRoot';
    this.yawGroup = new THREE.Group();
    this.squash = new THREE.Group();
    // liana swing pivot pair (LIANA_SPEC §8.1): swingG sits at the hands and tilts by the swing angle, swingOff puts
    // the body back under it. Inside swingG the rope is the local Y axis whatever the yaw.
    this.swingG = new THREE.Group(); this.swingOff = new THREE.Group();
    this.swingG.position.y = HAND_Y; this.swingOff.position.y = -HAND_Y;
    this.root.add(this.swingG); this.swingG.add(this.swingOff); this.swingOff.add(this.yawGroup);
    this.yawGroup.add(this.squash);
    this.squash.add(model);
    this.model = model;

    const mats = sharedMaterials();
    this.meshes = [];
    /** shared outline material (tweak `.uniforms.uThickness.value` for close-ups) */
    this.outline = mats.outline;
    model.traverse((o) => {
      if (!o.isMesh) return;
      const isFace = /eye/i.test(o.name) || /eye/i.test(o.material?.name ?? '');
      splitColorAlpha(o.geometry);
      if (opts.look === 'standard') {
        o.material = o.material.clone();
        o.material.vertexColors = true;
        if (isFace) { o.material.polygonOffset = true; o.material.polygonOffsetFactor = -2; o.material.polygonOffsetUnits = -2; }
      } else o.material = isFace ? mats.face : mats.body;
      o.castShadow = !isFace;
      o.receiveShadow = !!opts.receiveShadow;
      o.frustumCulled = false;
      o.userData.noOutline = isFace;
      this.meshes.push(o);
    });
    if (opts.outline !== false) {
      for (const m of this.meshes) {
        if (m.userData.noOutline || !m.isSkinnedMesh) continue;
        const hull = new THREE.SkinnedMesh(m.geometry, mats.outline);
        hull.bind(m.skeleton, m.bindMatrix);
        hull.userData.isOutline = true;
        hull.castShadow = false;
        hull.frustumCulled = false;
        m.parent.add(hull);
        hull.position.copy(m.position); hull.quaternion.copy(m.quaternion); hull.scale.copy(m.scale);
      }
    }

    // bones by canonical name (GLTFLoader strips '.')
    const byName = {};
    model.traverse((o) => { if (o.isBone) byName[o.name] = o; });
    const find = (n) => byName[n] ?? byName[n.replace(/\./g, '')] ?? null;
    this.bones = {};
    for (const n of [...CH, 'Pony.1', 'Pony.2', 'Pony.3', 'Pony.4',
      'ScarfA.1', 'ScarfA.2', 'ScarfA.3', 'ScarfA.4', 'ScarfA.5', 'ScarfB.1', 'ScarfB.2', 'ScarfB.3', 'ScarfB.4']) {
      const b = find(n);
      if (!b) console.warn('[heroRig] missing bone', n);
      this.bones[n] = b;
    }

    // rest data (model is at identity here, so world == model space). Deltas are always computed
    // for the LEFT side in character space and mirrored (x,-y,-z) for right-side bones.
    model.updateMatrixWorld(true);
    this.rest = {};
    const wpos = (n) => this.bones[n].getWorldPosition(new THREE.Vector3());
    // forearm hinge frame (left): X = elbow axis, Y = along forearm, Z = forward-ish
    const dFA = wpos('Hand.L').sub(wpos('LowerArm.L')).normalize();
    const hFA = new THREE.Vector3().crossVectors(dFA, new THREE.Vector3(0, 0, 1)).normalize();
    const zFA = new THREE.Vector3().crossVectors(hFA, dFA).normalize();
    this._F = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(hFA, dFA, zFA));
    this._Fi = this._F.clone().invert();
    this._armD0 = wpos('LowerArm.L').sub(wpos('UpperArm.L')).normalize();
    for (const n of CH) {
      const b = this.bones[n];
      const B = b.getWorldQuaternion(new THREE.Quaternion());
      const base = n.split('.')[0];
      this.rest[n] = {
        q: b.quaternion.clone(), p: b.position.clone(), B, Bi: B.clone().invert(),
        mirror: n.endsWith('.R'), mode: base === 'UpperArm' ? 'arm' : HINGED.has(base) ? 'hinge' : 'euler',
      };
    }
    this.legLen = {
      thigh: this.bones['UpperLeg.L'].getWorldPosition(new THREE.Vector3()).distanceTo(this.bones['LowerLeg.L'].getWorldPosition(new THREE.Vector3())),
      shin: this.bones['LowerLeg.L'].getWorldPosition(new THREE.Vector3()).distanceTo(this.bones['Foot.L'].getWorldPosition(new THREE.Vector3())),
    };

    // spring chains
    const chain = (names) => names.map((n) => this.bones[n]).filter(Boolean);
    this.chains = [
      new SpringChain(chain(['Pony.1', 'Pony.2', 'Pony.3', 'Pony.4']),
        { stiff: 90, stiffTip: 0.35, damp: 4.0, grav: 6.0, drag: 1.2, inertia: 0.45, flutter: 1.2, flutterFreq: 9, phase: 0.0, kind: 'pony' }),
      new SpringChain(chain(['ScarfA.1', 'ScarfA.2', 'ScarfA.3', 'ScarfA.4', 'ScarfA.5']),
        { stiff: 9, stiffTip: 0.25, damp: 3.0, grav: 7.0, drag: 3.4, inertia: 0.6, flutter: 12, flutterFreq: 11, phase: 0.0, planar: 0.12, faceZ: 0.6, kind: 'scarf' }),
      new SpringChain(chain(['ScarfB.1', 'ScarfB.2', 'ScarfB.3', 'ScarfB.4']),
        { stiff: 10, stiffTip: 0.25, damp: 3.2, grav: 7.0, drag: 3.2, inertia: 0.6, flutter: 10, flutterFreq: 12.5, phase: 1.9, planar: 0.12, faceZ: 0.6, kind: 'scarf' }),
    ];
    this._colliders = [
      { a: new THREE.Vector3(), b: new THREE.Vector3(), r: 0.13 }, // torso
      { a: new THREE.Vector3(), b: new THREE.Vector3(), r: 0.125 }, // head
      { a: new THREE.Vector3(), b: new THREE.Vector3(), r: 0.15 }, // hips / seat
    ];

    // state
    this.t = 0;
    this.facing = 1;
    this.yaw = 1.1;
    this.yawVel = 0;
    this.phase = 0;
    this.w = { idle: 1, move: 0, skid: 0, air: 0, wall: 0, glide: 0, crouch: 0, victory: 0, liana: 0, look: 0, hurt: 0, land: 0 };
    // liana (LIANA_SPEC §8): last hanging state (the weight fades out after she lets go), climb crossfade + phase
    this.lia = { L: null, wC: 0, ph: 0, lastR: 0, mode: 'climb' };
    // ground pound: tuck + forward somersault (hang) → straight-down slam → kneeling impact
    this.gp = { tuck: 0, slam: 0, impact: 0, spin: 0, spinT: 0, prev: 0, impactT: 10 };
    this.sq = { x: 0, v: 0 };
    this.landT = 10;
    this.landAmt = 0;
    this.wasGrounded = true;
    this.lastVy = 0;
    this.prevV = new THREE.Vector2();
    this.acc = new THREE.Vector2();
    this.lookT = 0; this.lookYaw = 0; this.lookTarget = 0; this.nextLook = 3.5;
    this.airT = 0;
    this.hurtT = 10;
    this.wallSide = 1;
    this.moveSpeed = 0;
    this.wallDist = opts.wallDist ?? 0.32; // root -> wall surface distance while wall-sliding
    this.autoSquash = opts.autoSquash !== false;
    this._pose = new Pose();
    this._tmp = new Pose();
    this._origin = new THREE.Vector3();
    this.setFacing(1, true);
  }

  /** -1 = facing -X (left), 1 = facing +X (right). */
  setFacing(dir, instant = false) {
    this.facing = dir < 0 ? -1 : 1;
    if (instant) { this.yaw = this.facing * 1.1; this.yawVel = 0; this.yawGroup.rotation.y = this.yaw; }
  }

  /**
   * Squash (-) / stretch (+) impulse on the root 'squash' group, in scale-units per second
   * (same units as the old placeholder): kick(4) ~ +20% stretch, kick(-5) ~ -25% squash.
   */
  kick(amount) { this.sq.v += amount; }

  // ------------------------------------------------------------------------ poses
  _legIK(p, side, drop, fwd, extra = 0, hipPitch = 0) {
    // sagittal 2-bone IK: foot ankle target relative to the hip joint (drop = how much the hip lowered)
    const L1 = this.legLen.thigh, L2 = this.legLen.shin;
    const h = (L1 + L2) * 0.995 - drop;
    const d = clamp(Math.hypot(h, fwd), 0.05, (L1 + L2) * 0.999);
    const knee = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    const a = Math.atan2(fwd, h);
    const thigh = a + Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    p.s(`UpperLeg.${side}`, -thigh - hipPitch, 0, p.get(`UpperLeg.${side}`, 2));
    p.s(`LowerLeg.${side}`, knee, 0, 0);
    p.s(`Foot.${side}`, thigh - knee + hipPitch + extra, 0, 0);
  }

  _idle(p, t) {
    p.zero();
    const br = Math.sin(t * TAU / 3.4);
    const sh = Math.sin(t * TAU / 7.0);
    p.hips(0.012 * sh, -0.006 + 0.003 * br, 0);
    p.s('Hips', 0, 0.05, -0.035 * sh - 0.02);
    p.s('Spine', 0.02, -0.03, 0.02 * sh + 0.015);
    p.s('Chest', -0.03 - 0.012 * br, -0.04, 0.012 * sh);
    p.s('Neck', 0.02, 0.0, -0.01);
    p.s('Head', 0.03 + 0.01 * br, 0, 0.035 - 0.015 * sh);
    // confident stance: weight on her right leg, left knee relaxed
    p.s('UpperLeg.L', 0, 0, 0.06); p.s('UpperLeg.R', 0, 0, 0.05);
    this._legIK(p, 'L', 0.022 + 0.01 * sh, 0.02, 0);
    this._legIK(p, 'R', 0.006 - 0.004 * sh, -0.01, 0);
    p.s('UpperLeg.L', p.get('UpperLeg.L', 0), 0.12, 0.08);
    p.s('UpperLeg.R', p.get('UpperLeg.R', 0), -0.06, 0.05);
    // arms: right hand relaxed, left hand resting on the belt/hip
    p.s('Shoulder.L', 0, 0, -0.02 + 0.01 * br); p.s('Shoulder.R', 0, 0, -0.03 + 0.01 * br);
    p.s('UpperArm.R', 0.06, 0.1, -0.58 + 0.015 * br);
    p.s('LowerArm.R', 0.32, 0.25, 0);
    p.s('Hand.R', 0.15, 0, 0.1);
    p.s('UpperArm.L', 0.35, -0.9, -0.1);
    p.s('LowerArm.L', 1.5, 0.0, 0);
    p.s('Hand.L', 0.35, 0.0, -0.55);
    const hx = 0.012 * sh;
    p.ik('L', 1, 0.205 + hx, 1.045, 0.035, 0.52, 1.18, -0.2);
  }

  _run(p, ph, k) {
    // k: 0 = walk, 1 = full run
    p.zero();
    const w = ph * TAU;
    const s = Math.sin(w), c = Math.cos(w);
    const thA = lerp(0.42, 0.78, k);
    const bump = (x) => Math.pow(0.5 + 0.5 * Math.cos(x), 3);
    for (const [side, off] of [['L', 0], ['R', Math.PI]]) {
      const ww = w + off;
      const sw = Math.sin(ww);
      const thigh = -thA * sw - lerp(0.05, 0.22, k);
      const knee = lerp(0.1, 0.32, k) + lerp(0.95, 1.75, k) * bump(ww - 0.25) + 0.25 * Math.max(0, Math.sin(ww - 0.5)) * (1 - k);
      const foot = lerp(-0.05, 0.25, k) + 0.45 * Math.sin(ww - 1.9) * lerp(0.6, 1.0, k);
      p.s(`UpperLeg.${side}`, thigh, 0, 0.04);
      p.s(`LowerLeg.${side}`, knee, 0, 0);
      p.s(`Foot.${side}`, foot - 0.1, 0, 0);
      p.s(`Toe.${side}`, -0.25 * Math.max(0, Math.sin(ww + 2.2)), 0, 0);
      // arms opposite to legs
      const armA = lerp(0.45, 1.0, k);
      p.s(`UpperArm.${side}`, armA * sw + 0.05, 0.15, lerp(-0.58, -0.44, k));
      p.s(`LowerArm.${side}`, lerp(0.35, 1.45, k) - lerp(0.15, 0.35, k) * sw, 0.25, 0);
      p.s(`Hand.${side}`, 0.2, 0, 0.15);
    }
    const bob = Math.cos(2 * w);
    p.hips(0, lerp(-0.01, -0.05, k) - lerp(0.012, 0.03, k) * bob, 0);
    p.s('Hips', lerp(0.03, 0.1, k), -lerp(0.12, 0.2, k) * s, 0.04 * c);
    p.s('Spine', lerp(0.03, 0.12, k), lerp(0.1, 0.16, k) * s, 0);
    p.s('Chest', lerp(0.02, 0.1, k) - 0.03 * bob * k, lerp(0.08, 0.16, k) * s, -0.02 * c);
    p.s('Neck', -lerp(0.02, 0.1, k), -lerp(0.05, 0.12, k) * s, 0);
    p.s('Head', -lerp(0.03, 0.14, k) + 0.03 * bob * k, -0.08 * s, 0);
  }

  _skid(p, t) {
    p.zero();
    p.hips(0, -0.1, 0);
    p.s('Hips', -0.12, 0.25, 0);
    p.s('Spine', -0.18, 0.15, -0.05);
    p.s('Chest', -0.12, 0.1, -0.05);
    p.s('Head', 0.1, -0.2, 0.05);
    // front leg braced, back leg bent
    p.s('UpperLeg.L', -0.9, 0, 0.1); p.s('LowerLeg.L', 0.25, 0, 0); p.s('Foot.L', -0.35, 0, 0);
    p.s('UpperLeg.R', 0.15, 0, 0.12); p.s('LowerLeg.R', 1.25, 0, 0); p.s('Foot.R', 0.1, 0, 0);
    // one arm thrown out for balance, the other back
    p.s('UpperArm.L', -0.55, 0.2, 0.95); p.s('LowerArm.L', 0.35, 0, 0); p.s('Hand.L', -0.3, 0, 0);
    p.s('UpperArm.R', 0.5, 0.1, -0.1); p.s('LowerArm.R', 0.9, 0.2, 0);
    p.s('Shoulder.L', 0, 0, 0.12);
    const j = Math.sin(t * 60) * 0.015; // chatter
    p.a('Chest', j, 0, 0);
  }

  _air(p, vy, t) {
    p.zero();
    const rise = sstep(0.5, 5, vy), fall = sstep(-0.5, -6, vy), apex = Math.max(0, 1 - rise - fall);
    const tmp = this._tmp;
    // rise: lead knee tucked high, trailing leg long, opposite arm reaching up
    if (rise > 0) {
      tmp.zero();
      tmp.s('Hips', -0.05, 0.1, 0);
      tmp.s('Spine', -0.08, 0.08, 0); tmp.s('Chest', -0.08, 0.08, 0); tmp.s('Neck', -0.08); tmp.s('Head', -0.12);
      tmp.s('UpperLeg.L', -1.35, 0, 0.08); tmp.s('LowerLeg.L', 1.9, 0, 0); tmp.s('Foot.L', 0.35, 0, 0);
      tmp.s('UpperLeg.R', 0.28, 0, 0.04); tmp.s('LowerLeg.R', 0.55, 0, 0); tmp.s('Foot.R', 0.7, 0, 0); tmp.s('Toe.R', 0.2);
      tmp.s('UpperArm.R', -0.45, 0.2, 2.0); tmp.s('LowerArm.R', 0.35, 0, 0); tmp.s('Hand.R', -0.1, 0, 0);
      tmp.s('Shoulder.R', 0, 0, 0.18);
      tmp.s('UpperArm.L', 0.55, 0.2, -0.15); tmp.s('LowerArm.L', 0.75, 0.2, 0); tmp.s('Hand.L', 0.2);
      p.addScaled(tmp, rise);
    }
    if (apex > 0) {
      tmp.zero();
      tmp.s('Spine', 0.05); tmp.s('Chest', 0.02); tmp.s('Head', -0.02);
      tmp.s('UpperLeg.L', -0.85, 0, 0.1); tmp.s('LowerLeg.L', 1.3, 0, 0); tmp.s('Foot.L', 0.3);
      tmp.s('UpperLeg.R', -0.25, 0, 0.1); tmp.s('LowerLeg.R', 1.0, 0, 0); tmp.s('Foot.R', 0.4);
      tmp.s('UpperArm.L', -0.40, 0.1, 0.35); tmp.s('LowerArm.L', 1.0, 0.2); tmp.s('Hand.L', 0.1);
      tmp.s('UpperArm.R', -0.25, 0.2, 1.35); tmp.s('LowerArm.R', 0.75, 0.2); tmp.s('Hand.R', -0.1);
      tmp.s('Shoulder.R', 0, 0, 0.12);
      p.addScaled(tmp, apex);
    }
    if (fall > 0) {
      tmp.zero();
      const fl = Math.sin(t * 7) * 0.05;
      tmp.s('Hips', 0.0, -0.05, 0);
      tmp.s('Spine', -0.04); tmp.s('Chest', -0.06); tmp.s('Neck', 0.08); tmp.s('Head', 0.1);
      // descent reads long and open against the tucked rise: legs reach down for the landing, both arms high
      tmp.s('UpperLeg.L', -0.25, 0, 0.14); tmp.s('LowerLeg.L', 0.35, 0, 0); tmp.s('Foot.L', 0.1);
      tmp.s('UpperLeg.R', 0.1, 0, 0.1); tmp.s('LowerLeg.R', 0.45, 0, 0); tmp.s('Foot.R', 0.35);
      tmp.s('UpperArm.L', -0.25 + fl, 0.1, 1.85 + fl); tmp.s('LowerArm.L', 0.5); tmp.s('Hand.L', -0.35, 0, 0.1);
      tmp.s('UpperArm.R', -0.05 - fl, 0.1, 1.95 - fl); tmp.s('LowerArm.R', 0.45); tmp.s('Hand.R', -0.35, 0, 0.1);
      tmp.s('Shoulder.L', 0, 0, 0.12); tmp.s('Shoulder.R', 0, 0, 0.12);
      p.addScaled(tmp, fall);
    }
  }

  _wall(p, t) {
    p.zero();
    // back to the wall (yaw set in update): the camera-side hand presses flat on the wall behind,
    // the far foot is planted on the wall, the near leg hangs loose; she looks out / down the slide.
    const n = this.wallSide > 0 ? 'L' : 'R', f = n === 'L' ? 'R' : 'L';
    const sg = n === 'L' ? 1 : -1;
    const j = Math.sin(t * 38) * 0.012;
    p.hips(0, -0.04, -0.05);
    p.s('Hips', 0.06, 0.12 * sg, 0.03 * sg);
    p.s('Spine', 0.10 + j, 0.10 * sg, 0.04 * sg); p.s('Chest', 0.04, 0.14 * sg, 0.02 * sg);
    p.s('Neck', -0.05, 0.22 * sg, 0); p.s('Head', 0.12, 0.30 * sg, -0.04 * sg);
    // near arm: IK to the wall (world point, converted to model space)
    p.s(`Shoulder.${n}`, 0, 0.04, 0.10);
    p.s(`UpperArm.${n}`, 0.6, 0, -0.1); p.s(`LowerArm.${n}`, 0.4, 0, 0); p.s(`Hand.${n}`, -1.1, 0, 0.25);
    const wt = this._w2m(this.wallSide * (this.wallDist - 0.035), 1.02, 0.10, _v3);
    const wp = this._w2m(this.wallSide * 0.05, 0.80, 0.45, _v2);
    p.ik(n, 1, wt.x, wt.y, wt.z, wp.x, wp.y, wp.z);
    // far arm relaxed forward for balance
    p.s(`UpperArm.${f}`, -0.45, 0.1, -0.15); p.s(`LowerArm.${f}`, 0.85, 0.2, 0); p.s(`Hand.${f}`, 0.1, 0, 0.1);
    // far foot on the wall behind, near leg hanging forward
    p.s(`UpperLeg.${f}`, 0.05, 0, 0.10); p.s(`LowerLeg.${f}`, 1.45, 0, 0); p.s(`Foot.${f}`, -0.35);
    p.s(`UpperLeg.${n}`, -0.55, 0, 0.08); p.s(`LowerLeg.${n}`, 0.75, 0, 0); p.s(`Foot.${n}`, 0.35);
  }

  /** world offset from the root -> model space (uses last frame's transforms) */
  _w2m(x, y, z, out) {
    this.root.getWorldPosition(out);
    out.x += x; out.y += y; out.z += z;
    _m.copy(this.model.matrixWorld).invert();
    return out.applyMatrix4(_m);
  }

  _glide(p, t) {
    p.zero();
    const b = Math.sin(t * 3.2), b2 = Math.sin(t * 6.4 + 1.0);
    // skydiver spread: chest forward & open, arms wide and swept back, legs trailing
    p.hips(0, 0.02, 0);
    p.s('Hips', 0.32 + 0.02 * b, 0, 0);
    p.s('Spine', 0.06); p.s('Chest', -0.14 + 0.02 * b);
    p.s('Neck', -0.22); p.s('Head', -0.22, 0.0, 0.0);
    p.s('Shoulder.L', 0, -0.06, 0.10); p.s('Shoulder.R', 0, -0.06, 0.10);
    p.s('UpperArm.L', 0.30, 0.6, 1.30 + 0.07 * b); p.s('LowerArm.L', 0.18 + 0.05 * b2); p.s('Hand.L', -0.35, 0.3, 0.15);
    p.s('UpperArm.R', 0.30, 0.6, 1.30 - 0.07 * b); p.s('LowerArm.R', 0.18 - 0.05 * b2); p.s('Hand.R', -0.35, 0.3, 0.15);
    p.s('UpperLeg.L', 0.08, 0, 0.12); p.s('LowerLeg.L', 0.40 + 0.06 * b); p.s('Foot.L', 0.65);
    p.s('UpperLeg.R', 0.24, 0, 0.10); p.s('LowerLeg.R', 0.85 - 0.06 * b); p.s('Foot.R', 0.65);
  }

  _crouch(p, t) {
    p.zero();
    const br = Math.sin(t * TAU / 2.6);
    const drop = 0.36;
    p.hips(0, -drop, -0.04);
    p.s('Hips', 0.25, 0.05, 0);
    p.s('Spine', 0.25 + 0.01 * br); p.s('Chest', 0.12); p.s('Neck', -0.2); p.s('Head', -0.3);
    this._legIK(p, 'L', drop, 0.07, 0, 0.25);
    this._legIK(p, 'R', drop, 0.02, 0, 0.25);
    p.s('UpperLeg.L', p.get('UpperLeg.L', 0), 0.12, 0.18); p.s('UpperLeg.R', p.get('UpperLeg.R', 0), -0.05, 0.14);
    p.s('UpperArm.L', -0.7, 0.2, -0.22); p.s('LowerArm.L', 0.9, 0.3); p.s('Hand.L', 0.2);
    p.s('UpperArm.R', -0.5, 0.2, -0.3); p.s('LowerArm.R', 1.1, 0.3); p.s('Hand.R', 0.2);
  }

  // ---- ground pound (Player.gp: 1 hang/spin, 2 slam, 3 impact recovery)
  _gpTuck(p) {
    // tight cannonball tuck for the somersault
    p.zero();
    p.hips(0, 0.12, 0);
    p.s('Hips', 0.35); p.s('Spine', 0.45); p.s('Chest', 0.3); p.s('Neck', 0.2); p.s('Head', 0.25);
    p.both('UpperLeg', -1.9, 0, 0.12); p.both('LowerLeg', 2.3, 0, 0); p.both('Foot', 0.5, 0, 0);
    p.both('UpperArm', -0.9, 0.2, -0.2); p.both('LowerArm', 1.9, 0.2, 0); p.both('Hand', 0.3, 0, 0);
  }
  _gpSlam(p, t) {
    // plunging straight down: knees drawn up under the hips, fists raised overhead (reads as "heavy")
    p.zero();
    const j = Math.sin(t * 70) * 0.03;
    p.hips(0, 0.1, 0);
    p.s('Hips', 0.15); p.s('Spine', 0.12 + j); p.s('Chest', 0.05); p.s('Neck', 0.25); p.s('Head', 0.35);
    p.s('UpperLeg.L', -1.25, 0, 0.16); p.s('LowerLeg.L', 1.95, 0, 0); p.s('Foot.L', 0.45);
    p.s('UpperLeg.R', -1.1, 0, 0.12); p.s('LowerLeg.R', 1.85, 0, 0); p.s('Foot.R', 0.45);
    p.s('Shoulder.L', 0, 0, 0.3); p.s('Shoulder.R', 0, 0, 0.3);
    p.both('UpperArm', -0.35, 0.3, 2.45); p.both('LowerArm', 0.55, 0.3, 0); p.both('Hand', -0.2, 0, 0.2);
  }
  _gpImpact(p, amt) {
    // one-knee "hero landing": deep drop, leading fist planted on the ground, head up
    p.zero();
    const drop = 0.46 * amt;
    p.hips(0, -drop, 0.02);
    p.s('Hips', 0.35 * amt, 0.1, 0); p.s('Spine', 0.4 * amt); p.s('Chest', 0.15 * amt); p.s('Neck', -0.25 * amt); p.s('Head', -0.35 * amt);
    this._legIK(p, 'L', drop, 0.16, 0, 0.35 * amt);
    this._legIK(p, 'R', drop * 1.1, -0.12, 0, 0.35 * amt);
    p.s('UpperLeg.L', p.get('UpperLeg.L', 0), 0.1, 0.22); p.s('UpperLeg.R', p.get('UpperLeg.R', 0), -0.05, 0.18);
    p.s('UpperArm.L', -1.15 * amt, 0.2, 0.25); p.s('LowerArm.L', 0.35 * amt, 0.2); p.s('Hand.L', 0.6 * amt);
    p.s('UpperArm.R', 0.45 * amt, 0.2, 0.9 * amt); p.s('LowerArm.R', 0.5 * amt, 0.2); p.s('Hand.R', -0.2);
  }

  _land(p, amt) {
    p.zero();
    const drop = 0.22 * amt;
    p.hips(0, -drop, 0);
    p.s('Spine', 0.3 * amt); p.s('Chest', 0.1 * amt); p.s('Head', -0.25 * amt);
    this._legIK(p, 'L', drop, 0.05);
    this._legIK(p, 'R', drop, -0.02);
    p.s('UpperArm.L', -0.3 * amt, 0.1, 0.35 * amt); p.s('LowerArm.L', 0.6 * amt);
    p.s('UpperArm.R', -0.2 * amt, 0.1, 0.45 * amt); p.s('LowerArm.R', 0.5 * amt);
  }

  _victory(p, t) {
    p.zero();
    const pump = Math.max(0, Math.sin(t * 5.0)) ** 2;
    const br = Math.sin(t * TAU / 2.4);
    p.hips(0, -0.015 - 0.02 * pump, 0);
    p.s('Hips', 0, 0.12, 0.03);
    p.s('Spine', -0.04, -0.06, 0.0); p.s('Chest', -0.12 - 0.02 * br, -0.1, -0.05);
    p.s('Neck', -0.05, -0.05, 0.02); p.s('Head', -0.12 - 0.04 * pump, 0.05, 0.1);
    this._legIK(p, 'L', 0.02 + 0.02 * pump, 0.03);
    this._legIK(p, 'R', 0.02 + 0.02 * pump, -0.03);
    p.s('UpperLeg.L', p.get('UpperLeg.L', 0), 0.15, 0.16); p.s('UpperLeg.R', p.get('UpperLeg.R', 0), -0.1, 0.14);
    // right fist pumped high, left fist on the hip
    p.s('Shoulder.R', 0, 0, 0.25 + 0.05 * pump);
    p.s('UpperArm.R', -0.35, 0.2, 2.35 + 0.12 * pump); p.s('LowerArm.R', 1.25 - 0.35 * pump, 0.4); p.s('Hand.R', 0.1, 0, 0.2);
    p.s('UpperArm.L', 0.35, -0.9, -0.1); p.s('LowerArm.L', 1.5, 0.0, 0); p.s('Hand.L', 0.35, 0.0, -0.55);
    p.ik('L', 1, 0.205, 1.04, 0.035, 0.52, 1.18, -0.2);
    // fist punched above the head
    p.ik('R', 1, -0.21, 1.76 + 0.07 * pump, 0.12, -0.75, 1.40, -0.15);
    p.s('Hand.R', 0.0, 0.3, 0.0);
  }

  _hurt(p, t) {
    p.zero();
    const sh = Math.sin(t * 55) * 0.04;
    p.s('Spine', -0.3 + sh); p.s('Chest', -0.2); p.s('Neck', -0.1); p.s('Head', -0.25, sh * 3, 0.1);
    p.s('UpperArm.L', -0.9, 0.2, 0.35); p.s('LowerArm.L', 1.7, 0.3); p.s('Hand.L', 0.3);
    p.s('UpperArm.R', -0.7, 0.2, 0.2); p.s('LowerArm.R', 1.5, 0.3); p.s('Hand.R', 0.3);
    p.s('UpperLeg.L', -0.3); p.s('LowerLeg.L', 0.5);
    p.hips(0, -0.03, -0.03);
  }

  // ---- liana (LIANA_SPEC §8.3). Inside swingG the rope is the model's Y axis: wrist IK targets sit ON it at (0, y, z).
  /** Base hang: `top` = side of the upper hand (the camera-side hand: the one the player sees on top). */
  _lianaHang(p, t, top) {
    p.zero();
    const f = top, lo = f === 'L' ? 'R' : 'L', br = Math.sin(t * TAU / 2.2);
    p.s('Shoulder.L', 0, 0, 0.3); p.s('Shoulder.R', 0, 0, 0.3);                        // hanging from straight arms: shrugged
    p.s(`UpperArm.${f}`, -0.2, 0.15, 2.6); p.s(`LowerArm.${f}`, 0.18); p.s(`Hand.${f}`, -0.25);
    p.s(`UpperArm.${lo}`, -0.1, 0.15, 2.45); p.s(`LowerArm.${lo}`, 0.35); p.s(`Hand.${lo}`, -0.25);
    p.ik(f, 1, 0, HAND_Y + 0.1, 0.05, f === 'L' ? 0.35 : -0.35, HAND_Y - 0.2, -0.25);  // wrists ON the rope
    p.ik(lo, 1, 0, HAND_Y - 0.08, 0.05, lo === 'L' ? 0.35 : -0.35, HAND_Y - 0.4, -0.25);
    p.s('Spine', -0.05 + 0.01 * br); p.s('Chest', -0.12); p.s('Neck', 0.02); p.s('Head', 0.08);
    // legs together, knees soft, far foot hooked behind the near ankle: "holding on", not "dangling"
    p.s('UpperLeg.L', -0.22, 0, -0.05); p.s('LowerLeg.L', 0.5); p.s('Foot.L', 0.35);
    p.s('UpperLeg.R', -0.12, 0, -0.1); p.s('LowerLeg.R', 0.75); p.s('Foot.R', 0.45);
  }
  /** Additive pump; k ∈ [−1, 1]: + forward stroke (pike, legs out), − back stroke (knees tuck). */
  _lianaPump(p, k) {
    p.zero(); const f = Math.max(0, k), b = Math.max(0, -k);
    p.s('UpperLeg.L', -1.05 * f + 0.3 * b); p.s('UpperLeg.R', -0.95 * f + 0.4 * b);
    p.s('LowerLeg.L', 0.1 * f + 1.35 * b); p.s('LowerLeg.R', 0.2 * f + 1.5 * b);
    p.s('Foot.L', 0.45 * f + 0.2 * b); p.s('Foot.R', 0.5 * f + 0.25 * b);
    p.s('Spine', -0.18 * f + 0.2 * b); p.s('Chest', -0.1 * f + 0.14 * b); p.s('Head', -0.12 * f + 0.1 * b);
  }
  /** Hand over hand; ph advances 1 per 1.0 tile climbed (one hand move per 0.5). */
  _lianaClimb(p, ph) {
    p.zero(); const up = 0.5 + 0.5 * Math.sin(ph * TAU);
    const hand = (sd, k) => p.ik(sd, 1, 0, HAND_Y - 0.1 + 0.42 * k, 0.05 + 0.12 * Math.sin(k * Math.PI), sd === 'L' ? 0.35 : -0.35, HAND_Y - 0.4, -0.2);
    hand('L', up); hand('R', 1 - up);
    p.s('Shoulder.L', 0, 0, 0.2); p.s('Shoulder.R', 0, 0, 0.2);
    p.s('UpperArm.L', -0.2, 0.15, 2.3 + 0.3 * up); p.s('UpperArm.R', -0.2, 0.15, 2.6 - 0.3 * up);
    p.s('UpperLeg.L', -0.2 - 0.9 * (1 - up), 0, 0.12); p.s('LowerLeg.L', 0.3 + 1.4 * (1 - up));   // frog kick in turn
    p.s('UpperLeg.R', -0.2 - 0.9 * up, 0, 0.12); p.s('LowerLeg.R', 0.3 + 1.4 * up);
    p.s('Spine', 0.08); p.s('Head', -0.15);              // looks up the rope
  }
  _lianaSlide(p, t) {
    p.zero();
    p.ik('L', 1, 0, HAND_Y + 0.02, 0.06, 0.4, HAND_Y - 0.35, -0.2); p.ik('R', 1, 0, HAND_Y - 0.1, 0.06, -0.4, HAND_Y - 0.45, -0.2);
    p.s('Shoulder.L', 0, 0, 0.2); p.s('Shoulder.R', 0, 0, 0.2);
    p.s('UpperArm.L', 0.1, 0.1, 2.2); p.s('LowerArm.L', 0.6); p.s('UpperArm.R', 0.1, 0.1, 2.1); p.s('LowerArm.R', 0.7);
    p.s('UpperLeg.L', -0.35, 0, -0.2); p.s('LowerLeg.L', 0.6); p.s('Foot.L', -0.25);   // legs crossed round the rope,
    p.s('UpperLeg.R', -0.25, 0, -0.28); p.s('LowerLeg.R', 0.5); p.s('Foot.R', -0.2);   // feet flexed as brakes
    p.s('Spine', 0.12); p.s('Head', 0.35 + Math.sin(t * 40) * 0.01);                   // head down, friction chatter
  }
  /** Launch override; top 0 = forward launch (reaching ahead, lead knee up), 1 = high launch (arms up, body long). */
  _lianaLaunch(p, top) {
    p.zero(); const fw = 1 - top;
    p.s('Shoulder.L', 0, 0, 0.18); p.s('Shoulder.R', 0, 0, 0.18);
    p.s('UpperArm.L', -1.0 * fw - 0.2 * top, 0.2, 1.55 * fw + 2.55 * top); p.s('LowerArm.L', 0.35 * fw + 0.1 * top);
    p.s('UpperArm.R', -0.8 * fw - 0.2 * top, 0.2, 1.85 * fw + 2.45 * top); p.s('LowerArm.R', 0.3 * fw + 0.1 * top);
    p.s('Hand.L', -0.2); p.s('Hand.R', -0.2);
    p.s('Spine', -0.18); p.s('Chest', -0.22); p.s('Neck', -0.1); p.s('Head', -0.18 * fw + 0.05 * top);   // chest opens, head leads
    p.s('UpperLeg.L', -1.25 * fw - 0.1 * top, 0, 0.06); p.s('LowerLeg.L', 1.5 * fw + 0.25 * top); p.s('Foot.L', 0.3 + 0.35 * top);
    p.s('UpperLeg.R', 0.4 * fw - 0.05 * top, 0, 0.06); p.s('LowerLeg.R', 0.35 * fw + 0.25 * top); p.s('Foot.R', 0.65);
  }
  /**
   * The liana body (weight `liana`): hang + climb/slide (crossfaded by wC) + the additive pump (amplitude-scaled),
   * then the catch leg swing-through (0.18 s) and the fray strain (she looks up at the tearing neck, trembles).
   */
  _lianaBody(p, t, L) {
    const LI = this.lia, tmp = this._tmp;
    this._lianaHang(p, t, L.facing > 0 ? 'R' : 'L');
    if (LI.wC > 0.001) {
      p.mul(1 - LI.wC);
      if (LI.mode === 'climb') this._lianaClimb(tmp, LI.ph); else this._lianaSlide(tmp, t);
      p.addScaled(tmp, LI.wC);
    }
    const R = L.r + LIANA.comOff, vb = vBottom(L.amp, R);
    const k = vb > 0.5 ? clamp((L.vt * L.facing) / (0.6 * vb), -1, 1) : 0;
    const wP = (0.35 + 0.65 * clamp(L.amp / 0.698, 0, 1)) * (L.pump ? 1 : 0.6) * (1 - LI.wC);   // (0.698 rad = 40°)
    if (wP > 0.001 && k !== 0) { this._lianaPump(tmp, k); p.addScaled(tmp, wP); }
    if (L.catchT < 0.18) { const c = 0.5 * (1 - L.catchT / 0.18) * LI.catchDir; p.a('UpperLeg.L', -c); p.a('UpperLeg.R', -c); }   // legs swing through
    const fk = sstep(0.35, 1, L.fray01);
    if (fk > 0) {
      p.a('Head', -0.45 * fk); p.a('Neck', -0.15 * fk);
      p.a('Shoulder.L', 0, 0, 0.08 * fk); p.a('Shoulder.R', 0, 0, 0.08 * fk);
      const tr = 0.025 * fk * Math.sin(t * 43); p.a('LowerArm.L', tr); p.a('LowerArm.R', -tr);
      if (L.fray01 > 0.7) { const kk = 0.18 * Math.sin(t * 11); p.a('UpperLeg.L', kk); p.a('UpperLeg.R', -kk); }   // anxious kicks
    }
  }

  // ------------------------------------------------------------------------ update
  /**
   * @param {number} dt seconds
   * @param {{vx:number, vy:number, grounded:boolean, runSpeed?:number, wall?:number, skid?:boolean,
   *          glide?:boolean, crouch?:boolean, hurt?:boolean, pose?:'idle'|'victory'|'look', landImpact?:number}} s
   *        landImpact: 0..1 strength of the landing that is happening (optional; else derived from the fall speed)
   *        yaw: absolute heading in radians (world map only; levels never set it)
   */
  update(dt, s) {
    dt = Math.min(Math.max(dt, 0), 1 / 20);
    const P = this.gamePose(dt, s);
    this._applyPose(P);
    this.root.updateMatrixWorld(true);
    this._simulateChains(dt, s.vx || 0, s.vy || 0);
  }

  /** The game's state machine: builds and returns the Pose for this frame (also drives yaw, squash and swing groups). */
  gamePose(dt, s) {
    dt = Math.min(Math.max(dt, 0), 1 / 20);
    this.t += dt;
    const t = this.t;
    const vx = s.vx || 0, vy = s.vy || 0;
    const grounded = !!s.grounded;
    const runSpeed = s.runSpeed ?? 9;
    const wall = !grounded && s.wall ? Math.sign(s.wall) : 0;
    const glide = !grounded && !wall && !!s.glide;
    const crouch = grounded && !!s.crouch;
    const pose = grounded ? (s.pose ?? 'idle') : 'idle';
    const speed = Math.abs(vx);

    // accel (for chain inertia)
    if (dt > 0) {
      this.acc.set((vx - this.prevV.x) / dt, (vy - this.prevV.y) / dt);
      this.acc.clampLength(0, 60);
    }
    this.prevV.set(vx, vy);

    // landing / take-off (+ automatic squash & stretch unless opts.autoSquash === false)
    if (grounded && !this.wasGrounded) {
      // squash from the reported landing impact (fall height, player.js) when given: fall speed saturates after
      // ~3 tiles, which made every routine hop land like a ground pound
      this.landT = 0; this.landAmt = s.landImpact != null ? 0.25 + 0.75 * clamp(s.landImpact, 0, 1) : clamp(-this.lastVy / 16, 0.25, 1);
      if (this.autoSquash) this.kick(-2.5 - 3.5 * this.landAmt);
    } else if (!grounded && this.wasGrounded && vy > 2 && this.autoSquash) this.kick(3.2);
    if (!grounded) { this.lastVy = vy; this.airT += dt; } else this.airT = 0;
    this.wasGrounded = grounded;
    this.landT += dt;
    if (s.hurt) this.hurtT = 0; else this.hurtT += dt;

    // state weights
    this.moveSpeed = damp(this.moveSpeed, speed, 10, dt);
    const tg = {
      idle: 0, move: 0, skid: 0, air: 0, wall: 0, glide: 0, crouch: 0, victory: 0, liana: 0,
    };
    const LS = s.liana || null;
    if (LS) tg.liana = 1;                                  // hanging on a rope: the liana body owns the pose
    else if (wall) tg.wall = 1;
    else if (glide) tg.glide = 1;
    else if (!grounded) tg.air = 1;
    else if (crouch) tg.crouch = 1;
    else if (s.skid) tg.skid = 1;
    else if (pose === 'victory') tg.victory = 1;
    else {
      const m = sstep(0.15, 1.1, this.moveSpeed);
      tg.move = m; tg.idle = 1 - m;
    }
    const rate = LS || this.w.liana > 0.01 ? 30 : grounded && this.w.air > 0.5 ? 30 : 14;   // (a rope: fast in and out)
    let sum = 0;
    for (const k in tg) { this.w[k] = damp(this.w[k], tg[k], rate, dt); sum += this.w[k]; }
    for (const k in tg) this.w[k] /= sum || 1;
    this.w.look = damp(this.w.look, pose === 'look' && grounded ? 1 : 0, 6, dt);
    this.w.hurt = damp(this.w.hurt, this.hurtT < 0.35 ? 1 : 0, this.hurtT < 0.35 ? 25 : 6, dt);
    // ground pound weights (fast: the move is only ~0.2 s hang + slam)
    const G = this.gp, gpS = s.groundPound || 0;
    if (gpS === 1 && G.prev !== 1) G.spinT = 0;
    if (gpS === 3 && G.prev !== 3) G.impactT = 0;
    if (gpS === 1) G.spinT += dt;
    G.impactT += dt;
    G.prev = gpS;
    G.tuck = damp(G.tuck, gpS === 1 ? 1 : 0, 45, dt);
    G.slam = damp(G.slam, gpS === 2 ? 1 : 0, gpS === 2 ? 40 : 14, dt);
    G.impact = G.impactT < 0.34 ? Math.sin(Math.PI * clamp(G.impactT / 0.34, 0, 1)) ** 0.5 : 0;
    const landW = this.landT < 0.32 ? Math.sin(Math.PI * clamp(this.landT / 0.32, 0, 1)) ** 0.7 * (grounded ? 1 : 0) : 0;

    // phase for locomotion (advanced by distance)
    const kRun = sstep(2.5, runSpeed * 0.85, this.moveSpeed);
    const cadence = lerp(1.35, 2.75, kRun) * (0.6 + 0.4 * clamp(this.moveSpeed / Math.max(1, lerp(2.2, runSpeed, kRun)), 0, 1.3));
    this.phase = (this.phase + dt * cadence * (this.w.move > 0.01 ? 1 : 0)) % 1;

    // idle look-around
    this.lookT += dt;
    if (this.lookT > this.nextLook) {
      this.lookT = 0;
      this.nextLook = 3 + Math.random() * 4;
      this.lookTarget = this.lookTarget !== 0 ? 0 : (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.35);
    }
    this.lookYaw = damp(this.lookYaw, this.lookTarget * this.w.idle, 3.5, dt);

    // liana: keep a copy of the hanging state (the weight fades out over ~0.1 s after she lets go), climb phase / fade
    const LI = this.lia;
    if (LS) {
      if (!LI.L || LS.catchT < LI.L.catchT) { LI.lastR = LS.r; LI.catchDir = Math.sign(LS.vt * LS.facing) || 1; LI.wC = 0; }   // (a new catch)
      LI.ph += Math.abs(LS.r - LI.lastR); LI.lastR = LS.r;
      if (LS.climb) LI.mode = 'climb'; else if (LS.slide) LI.mode = 'slide';
      LI.wC = damp(LI.wC, LS.climb || LS.slide ? 1 : 0, 18, dt);
      LI.L = Object.assign(LI.Lc ??= {}, LS);
    } else if (this.w.liana < 0.01) LI.L = null;

    // build pose
    const P = this._pose.zero();
    const tmp = this._tmp2 ??= new Pose();
    const blend = (fn, w) => { if (w > 0.001) { fn(tmp); P.addScaled(tmp, w); } };
    blend((p) => this._idle(p, t), this.w.idle);
    blend((p) => this._run(p, this.phase, kRun), this.w.move);
    blend((p) => this._skid(p, t), this.w.skid);
    blend((p) => this._air(p, vy, t), this.w.air);
    blend((p) => this._wall(p, t), this.w.wall);
    blend((p) => this._glide(p, t), this.w.glide);
    blend((p) => this._crouch(p, t), this.w.crouch);
    blend((p) => this._victory(p, t), this.w.victory);
    if (LI.L) blend((p) => this._lianaBody(p, t, LI.L), this.w.liana);
    // rope launch: an override for 0.35 s (like the ground pound), wL = (1 − τ/0.35)^1.5
    const LL = s.lianaLaunch;
    if (LL && LL.t < 0.35) { const wL = Math.pow(1 - LL.t / 0.35, 1.5); P.mul(1 - wL); this._lianaLaunch(tmp, LL.top ? 1 : 0); P.addScaled(tmp, wL); }
    // rope let-go (0.2 s): the arms stay up, hands open, then the normal fall pose takes over
    if (s.lianaDrop >= 0 && s.lianaDrop < 0.2) {
      const k = 1 - s.lianaDrop / 0.2;
      for (const sd of ['L', 'R']) P.s(`UpperArm.${sd}`, P.get(`UpperArm.${sd}`, 0), P.get(`UpperArm.${sd}`, 1), lerp(P.get(`UpperArm.${sd}`, 2), 2.4, k));
    }
    // ground pound overrides the air/land poses while it runs
    const gpW = clamp(G.tuck + G.slam, 0, 1);
    if (gpW > 0.001) {
      P.mul(1 - gpW);
      if (G.tuck > 0.001) { this._gpTuck(tmp); P.addScaled(tmp, G.tuck); }
      if (G.slam > 0.001) { this._gpSlam(tmp, t); P.addScaled(tmp, G.slam); }
    }
    // additive layers
    if (G.impact > 0.001) { P.mul(1 - G.impact); this._gpImpact(tmp, 1); P.addScaled(tmp, G.impact); }
    else if (landW > 0.001) { this._land(tmp, this.landAmt); P.addScaled(tmp, landW); }
    if (this.w.hurt > 0.001) { this._hurt(tmp, t); P.addScaled(tmp, this.w.hurt); }
    // idle look-around & 'look' pose (turn head toward the camera)
    P.a('Head', -0.05 * Math.abs(this.lookYaw), this.lookYaw * 0.8, 0);
    P.a('Neck', 0, this.lookYaw * 0.35, 0);
    if (this.w.look > 0.001) {
      const lw = this.w.look;
      P.a('Chest', -0.03 * lw, -0.25 * this.facing * lw * 0);
      P.a('Neck', -0.04 * lw, -0.3 * this.facing * lw, 0);
      P.a('Head', -0.1 * lw, -0.5 * this.facing * lw, 0.06 * lw);
    }
    // lean into acceleration while running / into speed
    const lean = clamp(this.acc.x * this.facing * 0.004, -0.12, 0.12) * this.w.move;
    P.a('Spine', lean);

    // facing yaw: 3/4 to camera (more frontal when idle / posing)
    let yawMag = lerp(0.62, 1.12, clamp(this.w.move + this.w.air + this.w.skid + this.w.crouch * 0.6, 0, 1));
    yawMag = lerp(yawMag, 0.72, this.w.glide);
    yawMag = lerp(yawMag, 0.38, this.w.victory);
    yawMag = lerp(yawMag, 0.25, this.w.look);
    yawMag = lerp(yawMag, 1.2, this.w.liana);             // near-profile on a rope: leg pumps read left / right
    let yawT = this.facing * yawMag;
    if (wall) { this.wallSide = wall; }
    yawT = lerp(yawT, -this.wallSide * 1.3, this.w.wall);
    // world map: an absolute heading (0 = facing the camera, π/2 = +X), unwrapped so she never spins the long way
    if (s.yaw != null) yawT = s.yaw + Math.round((this.yaw - s.yaw) / TAU) * TAU;
    // critically damped spring
    const k = 320, c = 2 * Math.sqrt(k) * 0.95;
    this.yawVel += (-(this.yaw - yawT) * k - this.yawVel * c) * dt;
    this.yaw += this.yawVel * dt;
    this.yawGroup.rotation.y = this.yaw;
    this.swingG.rotation.z = s.swingTh ?? 0;

    // squash & stretch spring (+ gentle automatic stretch with vertical speed)
    const auto = !grounded && !glide && !wall && !s.liana ? clamp(Math.abs(vy) * 0.006, 0, 0.06) : 0;   // (off while hanging)
    const sk = 380, sc = 16;
    this.sq.v += (-(this.sq.x - auto) * sk - this.sq.v * sc) * dt;
    this.sq.x = clamp(this.sq.x + this.sq.v * dt, -0.35, 0.35);
    const sy = 1 + this.sq.x, sxz = 1 / Math.sqrt(Math.max(0.3, sy));
    this.squash.scale.set(sxz, sy, sxz);
    // ground-pound somersault: one full forward flip during the hang, pivoting around the hips (~0.8 above the feet)
    if (gpS === 1) G.spin = TAU * (1 - Math.pow(1 - clamp(G.spinT / 0.2, 0, 1), 2.2));
    else if (G.spin !== 0) { const tgt = Math.round(G.spin / TAU) * TAU; G.spin = damp(G.spin, tgt, 30, dt); if (Math.abs(G.spin - tgt) < 1e-3) G.spin = 0; }
    const piv = 0.8, sn = Math.sin(G.spin), cs = Math.cos(G.spin);
    this.squash.rotation.x = G.spin;
    this.squash.position.set(0, piv * sy * (1 - cs), -piv * sy * sn);   // rotate about (0, piv·sy, 0)
    if (gpS === 2) this.sq.v += 30 * dt;   // stretch along the plunge
    return P;
  }

  /** character-space delta rotation for a channel (LEFT-side convention) */
  _delta(mode, x, y, z, out) {
    if (mode === 'arm') {
      // swing-twist: aim the upper arm (x: swing back+, z: raise+ from the A-pose), then twist y about it
      _e.set(x, 0, z, 'XYZ');
      _v.copy(this._armD0).applyEuler(_e);
      out.setFromUnitVectors(this._armD0, _v);
      _q3.setFromAxisAngle(_v, y);
      return out.premultiply(_q3);
    }
    _e.set(x, y, z, 'XYZ');
    out.setFromEuler(_e);
    if (mode === 'hinge') out.premultiply(this._F).multiply(this._Fi); // F * E * F^-1
    return out;
  }

  _applyPose(P) {
    const d = P.d;
    for (let i = 0; i < NCH; i++) {
      const n = CH[i];
      const b = this.bones[n];
      const r = this.rest[n];
      this._delta(r.mode, d[i * 3], d[i * 3 + 1], d[i * 3 + 2], _q);
      if (r.mirror) { _q.y = -_q.y; _q.z = -_q.z; }
      // local = rest * B^-1 * delta * B
      _q2.copy(r.Bi).multiply(_q).multiply(r.B);
      b.quaternion.copy(r.q).multiply(_q2);
    }
    const hb = this.bones.Hips;
    const hr = this.rest.Hips;
    const o = NCH * 3;
    hb.position.set(hr.p.x + d[o], hr.p.y + d[o + 1], hr.p.z + d[o + 2]);
    // arm IK pass
    let any = false;
    for (const side of ['L', 'R']) if (d[IKO + (side === 'L' ? 0 : 7)] > 0.01) any = true;
    if (!any) return;
    this.model.updateMatrixWorld(true);
    for (const side of ['L', 'R']) {
      const i = IKO + (side === 'L' ? 0 : 7);
      const w = d[i];
      if (w <= 0.01) continue;
      _v.set(d[i + 1] / w, d[i + 2] / w, d[i + 3] / w);
      _v2.set(d[i + 4] / w, d[i + 5] / w, d[i + 6] / w);
      this._solveArm(side, _v, _v2, Math.min(1, w));
    }
  }

  /** 2-bone IK: target/pole in MODEL space; blends the result with FK by weight */
  _solveArm(side, target, pole, weight) {
    const ua = this.bones[`UpperArm.${side}`], la = this.bones[`LowerArm.${side}`], hand = this.bones[`Hand.${side}`];
    const mw = this.model.matrixWorld;
    const T = this._ikT ??= new THREE.Vector3(), P = this._ikP ??= new THREE.Vector3();
    T.copy(target).applyMatrix4(mw); P.copy(pole).applyMatrix4(mw);
    const S = ua.getWorldPosition(this._ikS ??= new THREE.Vector3());
    const E = la.getWorldPosition(this._ikE ??= new THREE.Vector3());
    const W = hand.getWorldPosition(this._ikW ??= new THREE.Vector3());
    const L1 = S.distanceTo(E), L2 = E.distanceTo(W);
    const dir = this._ikD ??= new THREE.Vector3();
    dir.subVectors(T, S);
    const dist = clamp(dir.length(), Math.abs(L1 - L2) + 1e-3, (L1 + L2) * 0.999);
    dir.normalize();
    const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const pv = this._ikPV ??= new THREE.Vector3();
    pv.subVectors(P, S); pv.addScaledVector(dir, -pv.dot(dir));
    if (pv.lengthSq() < 1e-8) pv.set(0, -1, 0); pv.normalize();
    const E2 = this._ikE2 ??= new THREE.Vector3();
    E2.copy(S).addScaledVector(dir, a).addScaledVector(pv, h);
    const T2 = this._ikT2 ??= new THREE.Vector3();
    T2.copy(S).addScaledVector(dir, dist);
    const q0u = (this._ikQ0u ??= new THREE.Quaternion()).copy(ua.quaternion);
    const q0l = (this._ikQ0l ??= new THREE.Quaternion()).copy(la.quaternion);
    const dTo = this._ikTo ??= new THREE.Vector3();
    const aim = (bone, from, to, childPos) => {
      // rotate bone (world) so that (childPos - from) points to (to - from)
      _v3.subVectors(childPos, from).normalize();
      dTo.subVectors(to, from).normalize();
      _q2.setFromUnitVectors(_v3, dTo);
      const pq = bone.parent.getWorldQuaternion(_q3);
      _q.copy(pq).invert().multiply(_q2).multiply(pq);
      bone.quaternion.premultiply(_q);
      bone.updateWorldMatrix(false, true);
    };
    aim(ua, S, E2, E);
    la.getWorldPosition(E); hand.getWorldPosition(W);
    aim(la, E, T2, W);
    if (weight < 0.999) {
      ua.quaternion.copy(q0u.slerp(ua.quaternion, weight));
      la.quaternion.copy(q0l.slerp(la.quaternion, weight));
    }
  }

  _simulateChains(dt, vx, vy, vz = 0, az = 0, planar = true) {
    const origin = this.root.getWorldPosition(this._origin);
    const b = this.bones;
    const cs = this._colliders;
    const wp = (bone, out) => bone.getWorldPosition(out).sub(origin);
    // torso capsule: from spine to chest (pushed back a little), head sphere, seat capsule
    wp(b.Spine, cs[0].a); wp(b.Chest, cs[0].b);
    const back = _v.set(0, 0, -0.012).applyQuaternion(this.yawGroup.quaternion);
    cs[0].a.add(back); cs[0].b.add(back);
    cs[0].b.y += 0.03;
    wp(b.Head, cs[1].a); cs[1].a.y += 0.075; cs[1].b.copy(cs[1].a);
    wp(b.Hips, cs[2].a); cs[2].b.copy(cs[2].a); cs[2].a.y -= 0.08;
    const env = this._env ??= { colliders: null, pony: [cs[1], cs[0]], scarf: [cs[0], cs[2]] };
    env.vx = vx; env.vy = vy; env.vz = vz; env.ax = this.acc.x; env.ay = this.acc.y; env.az = az;
    const sp = Math.min(12, Math.hypot(vx, vy, vz));
    env.dvx = vx * sp / 9; env.dvy = vy * sp / 9; env.dvz = vz * sp / 9;
    env.planarK = planar ? Math.min(1, sp / 6) : 0;
    env.colliders = null;
    env.view = this.viewDir ??= new THREE.Vector3(0, 0, 1);
    if (this.extraColliders?.length) { env.pony = [cs[1], cs[0], ...this.extraColliders]; env.scarf = [cs[0], cs[2], ...this.extraColliders]; }
    else { env.pony.length = 2; env.pony[0] = cs[1]; env.pony[1] = cs[0]; env.scarf.length = 2; env.scarf[0] = cs[0]; env.scarf[1] = cs[2]; }
    env.wallX = this.w.wall > 0.3 ? this.wallSide * (this.wallDist - 0.03) : null;
    // substeps for stability
    const steps = Math.max(1, Math.ceil(dt / (1 / 90)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      for (const ch of this.chains) {
        if (ch.n === 0) continue;
        env.colliders = ch.p.kind === 'pony' ? env.pony : env.scarf;
        ch.step(h, origin, env, this.t + i * h);
      }
    }
  }

  /** Snap springs to the current pose (call after teleports). */
  resetSecondary() {
    this.root.updateMatrixWorld(true);
    const origin = this.root.getWorldPosition(this._origin);
    for (const ch of this.chains) ch.reset(origin);
  }
}
