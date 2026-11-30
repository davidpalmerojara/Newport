// Small math + IK helpers shared by the Mara pipeline (src/mara). World-space, allocation-free in the hot path.
import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three';

export const { clamp, lerp } = MathUtils;
export const TAU = Math.PI * 2;
export const UP = new Vector3(0, 1, 0);
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const smoother = (t) => { t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
/** 0→1→0 bump over [a, d] with plateaus: rises a..b, holds b..c, falls c..d */
export const env = (x, a, b, c, d) => sstep(a, b, x) * (1 - sstep(c, d, x));
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const dampAngle = (a, b, rate, dt) => a + wrap(b - a) * (1 - Math.exp(-rate * dt));
export const fwd = (yaw, out = new Vector3()) => out.set(Math.sin(yaw), 0, Math.cos(yaw));
/** her left (+X when facing +Z) */
export const left = (yaw, out = new Vector3()) => out.set(Math.cos(yaw), 0, -Math.sin(yaw));
export const yawOf = (v) => Math.atan2(v.x, v.z);

/** Deterministic PRNG (mulberry32) so the bench can scrub / replay. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Critically damped spring for a scalar (x, v) toward target; returns new x. */
export function spring(state, target, omega, dt) {
  const k = omega * omega, c = 2 * omega;
  state.v += (-(state.x - target) * k - state.v * c) * dt;
  state.x += state.v * dt;
  return state.x;
}

const _v1 = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3();
const _q1 = new Quaternion(), _q2 = new Quaternion(), _qp = new Quaternion();
const _S = new Vector3(), _E = new Vector3(), _W = new Vector3(), _T = new Vector3(), _E2 = new Vector3(), _pv = new Vector3();
const _q0u = new Quaternion(), _q0l = new Quaternion();

/** Rotate `bone` (world) so the direction from `from` to `childPos` points at `to`. Updates its world matrices. */
export function aimBone(bone, from, childPos, to) {
  _v1.subVectors(childPos, from);
  _v2.subVectors(to, from);
  if (_v1.lengthSq() < 1e-12 || _v2.lengthSq() < 1e-12) return;
  _q1.setFromUnitVectors(_v1.normalize(), _v2.normalize());
  bone.parent.getWorldQuaternion(_qp);
  _q2.copy(_qp).invert().multiply(_q1).multiply(_qp);
  bone.quaternion.premultiply(_q2);
  bone.updateWorldMatrix(false, true);
}

/**
 * Analytic 2-bone IK in world space (upper → lower → end), knee/elbow toward `pole`.
 * Blends with the incoming (FK) rotation by `w`. `soft` caps the reach (0.999 = nearly straight).
 * Returns the distance by which the target was out of reach (0 when reached).
 */
export function twoBoneIK(upper, lower, end, target, pole, w = 1, soft = 0.999) {
  if (w <= 0.0005) return 0;
  upper.getWorldPosition(_S); lower.getWorldPosition(_E); end.getWorldPosition(_W);
  const L1 = _S.distanceTo(_E), L2 = _E.distanceTo(_W);
  _T.subVectors(target, _S);
  const want = _T.length();
  const dist = clamp(want, Math.abs(L1 - L2) + 1e-4, (L1 + L2) * soft);
  _T.normalize();
  const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  _pv.subVectors(pole, _S); _pv.addScaledVector(_T, -_pv.dot(_T));
  if (_pv.lengthSq() < 1e-10) _pv.set(0, 0, 1).addScaledVector(_T, -_T.z);
  _pv.normalize();
  _E2.copy(_S).addScaledVector(_T, a).addScaledVector(_pv, h);
  _q0u.copy(upper.quaternion); _q0l.copy(lower.quaternion);
  aimBone(upper, _S, _E, _E2);
  lower.getWorldPosition(_E); end.getWorldPosition(_W);
  _v3.copy(_S).addScaledVector(_T, dist);
  aimBone(lower, _E, _W, _v3);
  if (w < 0.9995) {
    upper.quaternion.copy(_q0u.slerp(upper.quaternion, w));
    lower.quaternion.copy(_q0l.slerp(lower.quaternion, w));
    upper.updateWorldMatrix(false, true);
  }
  return Math.max(0, want - (L1 + L2) * soft);
}

/** Set a bone's WORLD orientation (blended by w). */
export function setWorldQuat(bone, qWorld, w = 1) {
  if (w <= 0.0005) return;
  bone.parent.getWorldQuaternion(_qp);
  _q1.copy(_qp).invert().multiply(qWorld);
  if (w >= 0.9995) bone.quaternion.copy(_q1); else bone.quaternion.slerp(_q1, w);
  bone.updateWorldMatrix(false, true);
}

const _m3x = new Vector3(), _m3y = new Vector3(), _m3z = new Vector3();
const _mat = new Matrix4();
/**
 * Hand bone world orientation from a palm direction and a thumb direction (world). The glove's grip tube runs along
 * the hand bone's local X (thumb side = +X on the left hand, −X on the right), fingers along +Y, palm toward −Z.
 */
export function handFrame(side, palm, thumb, out = new Quaternion()) {
  _m3z.copy(palm).normalize().negate();
  _m3x.copy(thumb).addScaledVector(_m3z, -thumb.dot(_m3z)).normalize();
  if (side === 'R') _m3x.negate();
  _m3y.crossVectors(_m3z, _m3x);
  _mat.makeBasis(_m3x, _m3y, _m3z);
  return out.setFromRotationMatrix(_mat);
}

/** Point on a curve (THREE.Curve, arc-length u) at a given arc length from its start, clamped. */
export function curveAt(curve, s, out, len = curve.getLength()) {
  return curve.getPointAt(clamp(s / Math.max(len, 1e-6), 0, 1), out);
}
/** Arc length along a top→bottom hanging curve where it crosses height y (bisection on getPointAt). */
export function curveSAtHeight(curve, y, len = curve.getLength()) {
  let lo = 0, hi = 1;
  const p = _v1;
  const top = curve.getPointAt(0, p).y;
  const bottom = curve.getPointAt(1, _v2).y;
  if (y >= top) return 0;
  if (y <= bottom) return len;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    if (curve.getPointAt(mid, p).y > y) lo = mid; else hi = mid;
  }
  return ((lo + hi) / 2) * len;
}
