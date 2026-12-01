// Camera actions: takeOutCamera → aimCamera → shoot (×n) → putAwayCamera.
// The camera prop drives the hands: it is placed in character space (chest hold, or at the eye when aiming) and both
// hands are IK'd onto its sockets (SOCKET_Grip right, SOCKET_Support left). Between the pouch and the hold it rides in
// the right hand. No fingers: the shutter is sold with a held breath, a tiny recoil and the 'shutter' event.
import { Quaternion, Vector3 } from 'three';
import { clamp, lerp, sstep, smoother, fwd, left, UP, handFrame, wrap } from '../util.js';
import { createCameraProp } from '../props/camera.js';
import { wait, turnInPlace } from './core.js';

export const T_CAMERA = {
  takeOut: { reach: 0.5, dip: 0.2, lift: 0.55, settle: 0.6 },
  aim: { raise: 0.65, steady: 0.3 },
  shoot: { delay: 0.22, press: 0.09, recoil: 0.32 },
  putAway: { lower: 0.5, release: 0.3, stow: 0.55, back: 0.5 },
};

// right-hip pouch opening, in Hips-bone space (model units; the Hips bone is at y 0.968)
const POUCH = new Vector3(-0.205, 0.03, 0.045);
// chest hold (Chest-bone space): in front of the sternum, LCD tilted up toward her eyes
const HOLD = new Vector3(-0.015, 0.03, 0.31);
// eye point (Head-bone space): where SOCKET_Eye goes when the camera is up
const EYE = new Vector3(0.0, 0.105, 0.115);

const _v = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3(), _q = new Quaternion(), _q2 = new Quaternion(), _q3 = new Quaternion();
const X = new Vector3(1, 0, 0), Z = new Vector3(0, 0, 1);

/** Shared per-Mara camera state + the persistent 'camera' layer. */
function camState(m, opts = {}) {
  if (m._cam) { if (opts.prop && opts.prop !== m._cam.prop) m._cam.prop = opts.prop; return m._cam; }
  let prop = opts.prop ?? m.camera ?? null;
  if (!prop) { prop = createCameraProp(); (m.object3d.parent ?? m.object3d).add(prop); m.camera = prop; }
  prop.visible = false;
  const C = m._cam = {
    prop, out: false, pouch: 0, dip: 0, hold: 0, left: 0, aim: 0, recoil: 0, press: 0, outW: 0, fromPos: new Vector3(), fromQuat: new Quaternion(),
    handPos: null, handQuat: new Quaternion(), toPouch: 0, target: null,
  };
  const pouchWorld = (out) => m.bones.Hips.localToWorld(out.copy(POUCH).add(_v3.set(0, -0.04 * C.dip, 0)));
  const L = m.layer('camera', {
    fade: 0.2, order: 5,
    pre: (P) => {
      // reaching to the hip: twist and dip toward the right side; aiming: lean in, shoulders up, elbows out
      const r = C.pouch, a = C.aim, h = C.hold;
      const pr = C.press, rc = C.recoil, ow = C.outW;
      P.a('Spine', 0.08 * ow, -0.12 * ow, 0.03 * ow);
      P.a('Chest', 0.05 * ow, -0.1 * ow, 0);
      P.a('Hips', 0.04 * a);
      P.a('Spine', 0.06 * r + 0.07 * a + 0.015 * pr, -0.1 * r, 0.05 * r);
      P.a('Chest', 0.03 * r + 0.03 * h - 0.01 * a - 0.02 * rc, -0.08 * r + 0.04 * a, 0.02 * r);
      P.a('Head', 0.05 * h * (1 - a) + 0.02 * pr - 0.03 * rc, 0, 0.05 * a);
      P.a('Shoulder.R', 0, 0, 0.03 * a - 0.04 * r - 0.03 * pr); P.a('Shoulder.L', 0, 0, 0.02 * a);
    },
    post: (w) => {
      const s = m.scale, yaw = m.yaw;
      const rec = m.held.get(C.prop);
      // 1. right hand down to the pouch (before the grab / after the stow)
      if (C.pouch > 0.001) {
        const p = pouchWorld(_v);
        if (C.handPos && C.toPouch < 1) p.lerpVectors(C.handPos, p, smoother(C.toPouch));
        const palm = _v2.copy(left(yaw, _v2)).multiplyScalar(0.55).add(_v3.set(0, -0.8, 0));
        handFrame('R', palm, fwd(yaw, _v3), _q);
        if (C.handPos && C.toPouch < 1) _q.slerpQuaternions(C.handQuat, _q.clone(), smoother(C.toPouch));
        const pole = m.bones['UpperArm.R'].getWorldPosition(new Vector3()).addScaledVector(left(yaw, _v3), -0.4 * s).addScaledVector(fwd(yaw, new Vector3()), -0.3 * s);
        m.reach('R', p, { quat: _q, pole, w: C.pouch * w, qw: C.pouch * w * 0.85 });
      }
      // 2. carried prop: chest hold ↔ eye, blended from where the hand had it
      if (rec && rec.mode === 'both') {
        const chest = m.bones.Chest, head = m.bones.Head;
        const holdPos = chest.localToWorld(_v.copy(HOLD));
        const holdQuat = _q.setFromAxisAngle(UP, yaw).multiply(_q2.setFromAxisAngle(X, 0.62));
        if (C.aim > 0.001) {
          const eye = head.localToWorld(_v2.copy(EYE));
          // look direction: at the target if any, else straight out of the face (level)
          const dir = C.target ? _v3.subVectors(C.target, eye).normalize()
            : _v3.copy(Z).applyQuaternion(head.getWorldQuaternion(_q3)).setY(0).normalize();
          const ay = Math.atan2(dir.x, dir.z), ap = -Math.asin(clamp(dir.y, -1, 1));
          const aimQ = _q3.setFromAxisAngle(UP, ay).multiply(_q2.setFromAxisAngle(X, ap - 0.09 * C.recoil + 0.035 * C.press));
          const eyeNode = C.prop.getObjectByName('SOCKET_Eye');
          const off = (eyeNode ? eyeNode.position.clone() : new Vector3(0, 0, -0.03)).multiplyScalar(C.prop.scale.x).applyQuaternion(aimQ);
          const aimPos = eye.sub(off).addScaledVector(dir, -0.012 * C.recoil * s).addScaledVector(UP, -0.006 * C.press * s);
          const k = smoother(C.aim);
          holdPos.lerp(aimPos, k);
          holdQuat.slerp(aimQ, k);
        }
        if (C.outW > 0.001) {
          // review held out in front of her right hip, screen tilted up toward someone above / behind her right
          // shoulder (the film's push-in), rather than against her chest
          const o = C.outPose ?? {};
          const outPos = m.bones.Hips.localToWorld(_v2.set(-(o.side ?? 0.27), o.up ?? 0.19, o.forward ?? 0.33));
          const outQuat = _q3.setFromAxisAngle(UP, yaw + (o.turn ?? 0.42)).multiply(_q2.setFromAxisAngle(X, o.tilt ?? 0.75));
          const k = smoother(C.outW);
          holdPos.lerp(outPos, k);
          holdQuat.slerp(outQuat, k);
        }
        const hk = smoother(C.hold);
        if (hk < 1) { holdPos.lerpVectors(C.fromPos, holdPos.clone(), hk); holdQuat.slerpQuaternions(C.fromQuat, holdQuat.clone(), hk); }
        m.placeProp(C.prop, holdPos, holdQuat);
        rec.wR = w; rec.wL = smoother(C.left) * w;
        // elbows: down by the body when holding at the chest; at the eye the right elbow goes down-and-out (about
        // 45°, not up at shoulder height) and the left one tucks under the camera
        rec.poleR = m.bones['UpperArm.R'].getWorldPosition(rec.poleR ?? new Vector3())
          .addScaledVector(left(yaw, _v3), -(0.35 - 0.05 * C.aim + 0.1 * C.outW) * s).addScaledVector(UP, -(0.4 + 0.35 * C.aim) * s).addScaledVector(fwd(yaw, _v2), (-0.1 + 0.18 * C.aim) * s);
        rec.poleL = m.bones['UpperArm.L'].getWorldPosition(rec.poleL ?? new Vector3())
          .addScaledVector(left(yaw, _v3), (0.25 - 0.05 * C.aim) * s).addScaledVector(UP, -(0.5 + 0.3 * C.aim) * s).addScaledVector(fwd(yaw, _v2), (0.05 + 0.2 * C.aim) * s);
      }
    },
  });
  L.keep = true;
  return C;
}

function toCarry(m, C) {
  C.prop.updateMatrixWorld(true);
  C.prop.getWorldPosition(C.fromPos); C.prop.getWorldQuaternion(C.fromQuat);
  m.attach(C.prop, 'both');
  m.placeProp(C.prop, C.fromPos, C.fromQuat);
  C.hold = 0;
}

/** takeOutCamera { prop? } — right hand to the hip pouch, the camera appears in it, both hands bring it to the chest. */
export function* takeOutCamera(m, opts = {}) {
  const C = camState(m, opts), T = { ...T_CAMERA.takeOut, ...opts };
  if (C.out) return { already: true };
  const look = new Vector3();
  let t = 0;
  try {
    // reach down, eyes on the pouch
    while (t < T.reach) {
      t += yield;
      C.pouch = smoother(t / T.reach);
      m.look.action = m.bones.Hips.localToWorld(look.copy(POUCH)).addScaledVector(fwd(m.yaw, _v), 0.25 * m.scale);
    }
    // dip in, grab
    let u = 0;
    while (u < T.dip) {
      u += yield;
      C.dip = Math.sin(Math.PI * clamp(u / T.dip, 0, 1));
      if (!C.out && u > T.dip * 0.5) { C.prop.visible = true; m.attach(C.prop, 'handR'); C.out = true; m._emit('camera:grab', {}); }
    }
    C.dip = 0;
    // lift: the camera leaves the hand for the carry, the left hand comes to support it
    toCarry(m, C);
    u = 0;
    while (u < T.lift) {
      u += yield;
      const x = clamp(u / T.lift, 0, 1);
      C.hold = x;
      C.pouch = 1 - smoother(clamp(x * 1.6, 0, 1));
      C.left = sstep(0.35, 1, x);
      m.look.action = C.prop.getWorldPosition(look);
    }
    C.pouch = 0; C.hold = 1; C.left = 1;
    // a look at the screen, then up
    u = 0;
    while (u < T.settle) { u += yield; if (u > T.settle * 0.6) m.look.action = null; }
    m._emit('camera:ready', {});
  } finally {
    m.look.action = null;
    if (C.out) {
      if (m.held.get(C.prop)?.mode !== 'both') toCarry(m, C);
      C.pouch = 0; C.hold = Math.max(C.hold, 1); C.left = 1;
    } else C.pouch = 0;
  }
}

/** aimCamera { target?: Vector3, prop? } — raise to the eye with a slight lean; turns toward the target if needed. */
export function* aimCamera(m, opts = {}) {
  const C = camState(m, opts), T = { ...T_CAMERA.aim, ...opts };
  if (!C.out) yield* takeOutCamera(m, opts);
  C.target = opts.target ? opts.target.clone() : C.target;
  if (C.target) {
    const ang = wrap(Math.atan2(C.target.x - m.body.pos.x, C.target.z - m.body.pos.z) - m.body.yaw);
    if (Math.abs(ang) > 0.7) yield* turnInPlace(m, m.body.yaw + ang * 0.85, { keepLook: true });
  }
  m.look.action = C.target;
  let t = 0;
  const a0 = C.aim;
  while (t < T.raise) { t += yield; C.aim = lerp(a0, 1, smoother(t / T.raise)); }
  C.aim = 1;
  yield* wait(m, T.steady);
  m._emit('camera:aimed', {});
}

/**
 * shoot { count = 1, review? (true | { lower, hold, reaim, pose: 'chest' | 'out', side, up, forward, turn, tilt }) } — breath held, the press (camera dips a hair), 'shutter'
 * (lens world position + target), a small recoil; with review she lowers it and checks the screen ('camera:review').
 * review.pose 'out' (default 'chest'): the camera held lower and out in front of her right hip (Hips space: side 0.14,
 * up 0.16, forward 0.31), turned 0.28 rad to her right with the screen tilted up 0.78 rad — readable from above / behind
 * her right shoulder; her head turns down toward it.
 */
export function* shoot(m, opts = {}) {
  const C = camState(m, opts), T = { ...T_CAMERA.shoot, ...opts };
  if (C.aim < 0.95) yield* aimCamera(m, { target: C.target, ...opts });
  m.look.action = C.target;
  for (let i = 0; i < (opts.count ?? 1); i++) {
    // a held breath, then the press: the right hand squeezes, the camera dips a hair
    yield* wait(m, T.delay);
    let p = 0;
    while (p < T.press) { p += yield; C.press = smoother(clamp(p / T.press, 0, 1)); }
    const lens = C.prop.getObjectByName('SOCKET_Lens');
    m._emit('shutter', { position: lens ? lens.getWorldPosition(new Vector3()) : C.prop.getWorldPosition(new Vector3()), target: C.target?.clone() ?? null });
    let t = 0;
    while (t < T.recoil) {
      t += yield;
      const x = t / T.recoil;
      C.recoil = x < 0.12 ? x / 0.12 : 1 - smoother((x - 0.12) / 0.88);
      C.press = 1 - smoother(clamp(x / 0.35, 0, 1));
    }
    C.recoil = 0; C.press = 0;
  }
  // optional: lower the camera a little and check the screen
  if (opts.review) {
    let t = 0;
    const R = typeof opts.review === 'object' ? opts.review : {};
    const look = new Vector3();
    const out = R.pose === 'out';
    if (out) C.outPose = R;
    const lookAt = () => {
      // eyes on the screen (SOCKET_Eye on the back of the camera)
      const e = C.prop.getObjectByName('SOCKET_Eye');
      return e ? e.getWorldPosition(look) : C.prop.getWorldPosition(look);
    };
    while (t < (R.lower ?? 0.45)) {
      t += yield;
      const x = smoother(clamp(t / (R.lower ?? 0.45), 0, 1));
      C.aim = 1 - x;
      if (out) C.outW = x;
      m.look.action = lookAt();
    }
    C.aim = 0; if (out) C.outW = 1;
    m._emit('camera:review', {});
    let h = 0;
    while (h < (R.hold ?? 0.9)) { h += yield; m.look.action = lookAt(); }
    m.look.action = null;
    if (R.reaim) {
      t = 0;
      m.look.action = C.target;
      while (t < 0.5) { t += yield; C.aim = smoother(t / 0.5); if (out) C.outW = 1 - C.aim; }
      C.aim = 1; C.outW = 0;
    }
  }
}

/** putAwayCamera — lower, the left hand lets go, the right hand stows it in the pouch and comes back. */
export function* putAwayCamera(m, opts = {}) {
  const C = m._cam;
  if (!C || !C.out) return { already: true };
  const T = { ...T_CAMERA.putAway, ...opts };
  let t = 0;
  m.look.action = null;
  try {
    const a0 = C.aim;
    while (t < T.lower && a0 > 0) { t += yield; C.aim = a0 * (1 - smoother(t / T.lower)); }
    C.aim = 0; C.target = null;
    t = 0;
    while (t < T.release) { t += yield; C.left = 1 - smoother(t / T.release); }
    C.left = 0;
    // back into the right hand: remember where the grip is, then carry it down to the pouch
    C.handPos = m.gripPoint('R', new Vector3());
    m.bones['Hand.R'].getWorldQuaternion(C.handQuat);
    m.attach(C.prop, 'handR');
    C.toPouch = 0; C.pouch = 1;
    const look = new Vector3();
    t = 0;
    while (t < T.stow) {
      t += yield;
      C.toPouch = clamp(t / T.stow, 0, 1);
      m.look.action = m.bones.Hips.localToWorld(look.copy(POUCH)).addScaledVector(fwd(m.yaw, _v), 0.3 * m.scale);
    }
    t = 0;
    while (t < 0.18) {
      t += yield;
      C.dip = Math.sin(Math.PI * clamp(t / 0.18, 0, 1));
      if (C.prop.visible && t > 0.09) { m.detach(C.prop); C.prop.visible = false; C.out = false; m._emit('camera:away', {}); }
    }
    C.dip = 0; C.handPos = null;
    m.look.action = null;
    t = 0;
    while (t < T.back) { t += yield; C.pouch = 1 - smoother(t / T.back); }
  } finally {
    m.look.action = null;
    if (C.prop.visible) { m.detach(C.prop); C.prop.visible = false; }
    C.out = false; C.pouch = 0; C.hold = 0; C.left = 0; C.aim = 0; C.outW = 0; C.handPos = null;
    const L = m.getLayer('camera');
    if (L) { L.keep = false; L.off(0.2); }
    m._cam = null;
  }
}
