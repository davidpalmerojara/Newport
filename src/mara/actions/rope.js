// Liana actions: grabLiana → descendLiana → letGoLand (and `hang`). The rope is a THREE.Curve in world space given by
// the scene (getPointAt(0) = top, getPointAt(1) = bottom), or a provider `(t) => Curve` re-read every frame — t is the
// scrub time while scrubbing, Mara's own clock otherwise — so it can sway or switch to another curve mid-way.
// Positions along it are kept as fractions of the rope (arc length measured on the first curve), so a switch to a
// curve of another length keeps her at the same relative spot. Both hands are IK'd onto points
// of the curve (the glove's grip centre on the rope axis, thumb side up the rope); the body hangs under the upper grip.
import { Quaternion, Vector3 } from 'three';
import { GEOM } from '../mara.js';
import { clamp, lerp, sstep, smoother, env, fwd, left, UP, handFrame, curveAt, curveSAtHeight, wrap } from '../util.js';
import { wait, walkTo, settleFeet, turnInPlace } from './core.js';

export const T_ROPE = {
  grab: { standOff: 0.36, reach: 0.55, grip: 0.12, mount: 0.75, topGrip: 1.78 },
  descend: { speed: 0.5, cycle: 0.5, until: 0.45 },
  letGo: { release: 0.16, absorb: 0.17, recover: 0.55, push: 0.18 },
};

const _v = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3(), _q = new Quaternion();
const CHEST_GAP = 0.2; // rope in front of the chest while hanging

function ropeState(m, rope) {
  if (m._rope && m._rope.src === rope) return m._rope;
  const provider = typeof rope === 'function' ? rope : () => rope;
  const curve = provider(m._seqT ?? m.t);
  const len = curve.getLength();
  const R = m._rope = {
    src: rope, provider, curve, len, len0: len, sH: { L: 0, R: 0 }, gripW: { L: 0, R: 0 }, free: { L: null, R: null },
    hang: 0, wrap: 0, reach: 0, drop: 0, look: new Vector3(), yaw: m.body.yaw, sB: 0, legSwing: 0, release: 0,
  };
  // pose: arms overhead (IK finishes them), legs come up around the rope, chest opens
  m.layer('rope', {
    fade: 0.25, order: 4,
    pre: (P) => {
      const h = R.hang, r = R.reach, rel = R.release, d = R.drop;
      // overhead only once the hands hold (the IK lifts them through the front while reaching)
      for (const s of ['L', 'R']) {
        P.a(`Shoulder.${s}`, 0, 0, 0.22 * h);
        const ux = lerp(lerp(P.get(`UpperArm.${s}`, 0), -0.2, h), -0.7, d), uz = lerp(lerp(P.get(`UpperArm.${s}`, 2), 2.35, h), -0.3, d);
        P.s(`UpperArm.${s}`, ux, 0.15, uz);
        P.s(`LowerArm.${s}`, lerp(P.get(`LowerArm.${s}`, 0), 0.45, h), 0.2, 0);
      }
      P.a('Spine', 0.12 * r * (1 - h) - 0.06 * h, 0, 0);
      P.a('Chest', -0.08 * h - 0.06 * rel, 0, 0);
      P.a('Hips', 0.05 * h, 0, 0);
    },
    post: (w) => {
      const s = m.scale, yaw = R.yaw;
      refreshRope(m, R);
      const f = fwd(yaw, _v3);
      for (const side of ['L', 'R']) {
        const gw = R.gripW[side] * w;
        if (gw <= 0.001) continue;
        const p = R.free[side] ?? curveAt(R.curve, R.sH[side], _v, R.len0);
        const u = clamp(R.sH[side] / R.len0, 0, 1);
        const tan = R.curve.getTangentAt(u, _v2).negate();      // up the rope
        handFrame(side, f, tan, _q);
        const pole = m.bones[`UpperArm.${side}`].getWorldPosition(new Vector3())
          .addScaledVector(left(yaw, new Vector3()), (side === 'L' ? 1 : -1) * 0.45 * s).addScaledVector(UP, -0.25 * s).addScaledVector(f, 0.1 * s);
        m.reach(side, p, { quat: _q, pole, w: gw, qw: gw });
      }
    },
  });
  return R;
}

/** Re-read the rope (provider) for this frame. */
function refreshRope(m, R) {
  const c = R.provider(m._seqT ?? m.t);
  if (c !== R.curve) R.curve = c;
  R.len = c.getLength();
}
/** Arc length (in first-curve units) where the current curve crosses height y. */
const sAtHeight = (R, y) => curveSAtHeight(R.curve, y, R.len) * (R.len0 / R.len);

/** The body hangs from arc length sB: rope point there minus the hang height, rope just in front of the chest. */
function hangRoot(m, R, out) {
  refreshRope(m, R);
  curveAt(R.curve, R.sB, out, R.len0);
  // a gentle pendulum while she just hangs (R.sway: 0..1)
  if (R.sway > 0.001) {
    const t = m.t;
    out.addScaledVector(left(R.yaw, _v2), 0.035 * m.scale * R.sway * Math.sin(t * 1.55))
      .addScaledVector(fwd(R.yaw, _v2), 0.025 * m.scale * R.sway * Math.sin(t * 1.1 + 0.8));
  }
  out.addScaledVector(fwd(R.yaw, _v2), -CHEST_GAP * m.scale);
  out.y -= (GEOM.handHang - 0.1) * m.scale;   // grip centre sits ~0.1 above the wrists: arms just short of locked
  return out;
}

/** Feet hooked around the rope: one in front, one behind, knees soft; `wrap` 0..1 blends in from wherever they were. */
function wrapFeet(m, R, dt) {
  const b = m.body, s = m.scale, f = fwd(R.yaw, _v3), l = left(R.yaw, new Vector3());
  const swing = (0.05 + 0.05 * (R.sway ?? 0)) * Math.sin(m.t * 2.1) * s;
  for (const ft of b.feet) {
    const lead = ft.side === 'L';
    const y = b.pos.y + (lead ? 0.24 : 0.16) * s + (GEOM.ankle * s);
    const sAt = sAtHeight(R, y);
    const p = curveAt(R.curve, sAt, new Vector3(), R.len0)
      .addScaledVector(f, (lead ? -0.03 : -0.1) * s + swing * (lead ? 1 : -0.6))
      .addScaledVector(l, (lead ? 0.035 : -0.035) * s);
    ft.ankleAt ??= new Vector3();
    if (R.wrap < 1 && ft._from) ft.ankleAt.lerpVectors(ft._from, p, smoother(R.wrap)); else ft.ankleAt.copy(p);
    ft.pole = m.bones[`UpperLeg.${ft.side}`].getWorldPosition(ft.pole ?? new Vector3()).addScaledVector(f, 0.8 * s).addScaledVector(l, (lead ? 0.15 : -0.15) * s);
    ft.footQuat ??= new Quaternion();
    ft.footQuat.setFromAxisAngle(UP, R.yaw + (lead ? -0.5 : 0.5)).multiply(_q.setFromAxisAngle(new Vector3(1, 0, 0), 0.55)).multiply(m.restQ[`Foot.${ft.side}`]);
  }
}
function releaseFeet(m) {
  for (const f of m.body.feet) { f.ankleAt = null; f.pole = null; f.footQuat = null; f._from = null; }
}

/** While she just hangs: the rope's gentle pendulum and loose legs fade in. */
function hangHold(m, R) {
  return (function* hold() {
    for (;;) {
      const dt = yield;
      R.sway = Math.min(1, (R.sway ?? 0) + dt / 1.2);
      hangRoot(m, R, m.body.pos);
      wrapFeet(m, R, dt);
    }
  })();
}

/** Start already hanging (e.g. handed over from the level): both hands on the rope at fraction startT. */
function startHanging(m, opts) {
  const b = m.body, s = m.scale;
  const R = ropeState(m, opts.rope);
  R.yaw = opts.yaw ?? b.yaw;
  b.yaw = R.yaw;
  R.sH.R = clamp(opts.startT ?? 0.42, 0, 1) * R.len0;
  R.sH.L = R.sH.R + 0.2 * s;
  R.sB = R.sH.R;
  R.hang = 1; R.wrap = 1; R.reach = 0; R.release = 0; R.drop = 0; R.sway = 0;
  R.gripW.L = R.gripW.R = 1;
  const L = m.getLayer('rope');
  if (L) L.x = 1;
  b.rootLocked = true;
  for (const f of b.feet) { f.free = true; f.swing = null; f._from = null; f.heelRise = 0; }
  hangRoot(m, R, b.pos);
  wrapFeet(m, R, 0);
  m._hold = () => hangHold(m, R);
  m._emit('grab:rope', { position: curveAt(R.curve, R.sH.R, new Vector3(), R.len0), fromHang: true });
  return R;
}

/**
 * hang { rope, startT?, yaw?, duration } — hold on and hang (gentle sway, loose legs). If she is not on this rope
 * yet, she starts hanging at fraction startT (default 0.42).
 */
export function* hang(m, opts = {}) {
  let R = m._rope && (!opts.rope || m._rope.src === opts.rope) ? m._rope : null;
  if (!R) { if (!opts.rope) return { noRope: true }; R = startHanging(m, opts); yield; }
  const g = hangHold(m, R);
  g.next();
  let t = 0;
  const D = opts.duration ?? Infinity;
  try { while (t < D) { const dt = yield; t += dt; g.next(dt); } } finally { g.return(); }
}

/** grabLiana { rope: Curve | (t) => Curve } — step up to the rope, reach, grip with both hands, hop on and wrap the legs. */
export function* grabLiana(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_ROPE.grab, ...opts };
  const curve = typeof opts.rope === 'function' ? opts.rope(m._seqT ?? m.t) : opts.rope;
  // where the rope passes at chest height, and where to stand
  const at = curveAt(curve, curveSAtHeight(curve, b.pos.y + 1.3 * s), new Vector3());
  const dir = new Vector3(at.x - b.pos.x, 0, at.z - b.pos.z);
  const yaw = dir.lengthSq() > 1e-6 ? Math.atan2(dir.x, dir.z) : b.yaw;
  const stand = at.clone().addScaledVector(fwd(yaw, new Vector3()), -T.standOff * s);
  stand.y = m.groundY(stand.x, stand.z, b.pos.y);
  if (stand.distanceTo(b.pos) > 0.1 * s) yield* walkTo(m, { point: stand, face: yaw, speed: opts.speed ?? 1.2, settle: false });
  else if (Math.abs(wrap(yaw - b.yaw)) > 0.15) yield* turnInPlace(m, yaw);
  const R = ropeState(m, opts.rope);
  R.yaw = yaw;
  const top0 = b.pos.y + T.topGrip * s;
  try {
    // eyes up the rope, reach with both hands (the far hand higher)
    R.look.copy(at).setY(top0 + 0.3 * s);
    m.look.action = R.look;
    let t = 0;
    while (t < T.reach) {
      t += yield;
      const x = clamp(t / T.reach, 0, 1);
      R.reach = smoother(x);
      R.sH.R = curveSAtHeight(curve, top0); R.sH.L = curveSAtHeight(curve, top0 - 0.24 * s);
      R.gripW.R = sstep(0.1, 1, x); R.gripW.L = sstep(0.25, 1, x);
      b.support = 0;
    }
    yield* wait(m, T.grip);
    m._emit('grab:rope', { position: curveAt(curve, R.sH.R, new Vector3()) });
    // hop on: the body swings in under the grip, legs leave the ground and wrap the rope
    R.sB = R.sH.R;
    const p0 = b.pos.clone();
    const hang = hangRoot(m, R, new Vector3());
    b.rootLocked = true;
    for (const f of b.feet) { f.free = true; f.swing = null; f._from = m.bones[`Foot.${f.side}`].getWorldPosition(new Vector3()); }
    t = 0;
    while (t < T.mount) {
      t += yield;
      const x = clamp(t / T.mount, 0, 1);
      hangRoot(m, R, hang);
      b.pos.lerpVectors(p0, hang, smoother(x));
      b.pos.y += 0.12 * s * Math.sin(Math.PI * Math.min(1, x * 1.3));  // the little hop
      R.hang = smoother(x);
      R.reach = 1 - R.hang;
      R.wrap = sstep(0.15, 0.9, x);
      wrapFeet(m, R, 0);
      // the lower hand slides to its hang spot
      R.sH.L = lerp(curveSAtHeight(curve, top0 - 0.24 * s), R.sH.R + 0.2 * s, smoother(x));
    }
    R.hang = 1; R.reach = 0; R.wrap = 1;
    m.look.action = null;
  } finally {
    if (R.hang < 1) { /* interrupted mid-grab: keep hanging state consistent */ R.hang = 1; R.wrap = 1; }
  }
  // the action ends hanging; the rope layer keeps her there until descendLiana / letGoLand
  m._hold = () => hangHold(m, R);
  yield* settleHang(m, R, 0.35);
}

function* settleHang(m, R, dur) {
  let t = 0;
  while (t < dur) { t += yield; hangRoot(m, R, m.body.pos); wrapFeet(m, R, 0); }
}

/**
 * descendLiana { rope, speed (m/s), until: feet height above the ground to stop at, fromHang?, startT?, yaw? } —
 * hand over hand down the rope. With fromHang (or startT) and no current grip, she starts already hanging at fraction
 * startT (default 0.42) instead of walking up and grabbing.
 */
export function* descendLiana(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_ROPE.descend, ...opts };
  let R = m._rope && (!opts.rope || m._rope.src === opts.rope) ? m._rope : null;
  if (!R && (opts.fromHang || opts.startT != null)) { R = startHanging(m, opts); yield; }
  if (!R) { yield* grabLiana(m, opts); return yield* descendLiana(m, { ...opts }); }
  const D = T.cycle * s;                 // body travel per hand cycle
  const grip = 0.8;                       // fraction of the cycle a hand holds on
  let phase = 0;                          // body travel / D
  let v = 0;
  const vMax = T.speed * s;
  const hands = {
    R: { off: 0.8, s0: R.sH.R, from: new Vector3(), moving: false },   // the top hand moves first
    L: { off: 0.3, s0: R.sH.L, from: new Vector3(), moving: false },
  };
  const startSB = R.sB;
  // first frames: blend from the hang grips into the cycle
  const blendT = 0.25;
  let t = 0, stopping = false;
  try {
    m.look.action = R.look;
    for (;;) {
      const dt = yield;
      t += dt;
      const ground = m.groundY(b.pos.x, b.pos.z, b.pos.y - 5);
      const feetH = b.pos.y - ground;
      const remaining = feetH - T.until * s;
      if (remaining <= 0.002 * s) stopping = true;
      const vT = stopping ? 0 : Math.min(vMax, Math.sqrt(Math.max(0, 2 * 1.2 * s * remaining)));
      v = v < vT ? Math.min(vT, v + vMax * 2.2 * dt) : vT;
      // a pulse per hand change: she lowers mostly while both hands hold
      const local = (phase + 0.2) % 0.5 / 0.5;
      const pulse = 0.65 + 0.7 * Math.sin(Math.PI * local) ** 2;
      const ds = v * dt * pulse;
      phase += ds / D;
      R.sway = Math.max(0, (R.sway ?? 0) - dt * 2.5);
      R.sB = startSB + phase * D;
      R.look.copy(b.pos).addScaledVector(fwd(R.yaw, _v), 0.6 * s).addScaledVector(left(R.yaw, _v2), 0.9 * s).setY(ground);
      for (const side of ['L', 'R']) {
        const h = hands[side];
        const cyc = (phase + h.off) % 1;
        const base = Math.floor(phase + h.off);
        // grip spot of this cycle: 0.4·(2D) below the hang line at the cycle start
        const gripS = startSB + (base - h.off) * D + 0.8 * D;
        let sH;
        if (cyc < grip) sH = gripS;
        else {
          const x = smoother((cyc - grip) / (1 - grip));
          sH = lerp(gripS, gripS + D, x);
          // off the rope a little while it moves
          const p = curveAt(R.curve, sH, h.from, R.len0);
          p.addScaledVector(fwd(R.yaw, _v), -0.05 * s * Math.sin(Math.PI * x));
          R.free[side] = p;
        }
        if (cyc < grip) R.free[side] = null;
        const k = smoother(clamp(t / blendT, 0, 1));
        R.sH[side] = lerp(side === 'R' ? hands.R.s0 : hands.L.s0, sH, k);
        if (!h.moving && cyc >= grip) { h.moving = true; m._emit(`release:hand${side}`, {}); }
        if (h.moving && cyc < grip) { h.moving = false; m._emit(`grip:hand${side}`, {}); }
      }
      hangRoot(m, R, b.pos);
      wrapFeet(m, R, dt);
      if (stopping && v < 1e-3) {
        // finish any hand that was moving
        let u = 0;
        while (u < 0.25) {
          u += yield;
          for (const side of ['L', 'R']) if (R.free[side]) { R.sH[side] = R.sB + (side === 'R' ? 0 : 0.2) * s; R.free[side] = null; }
          hangRoot(m, R, b.pos); wrapFeet(m, R, 0);
        }
        break;
      }
    }
  } finally {
    R.free.L = R.free.R = null;
    m.look.action = null;
    m._hold = () => hangHold(m, R);
  }
}

/** letGoLand { rope } — hands open, short drop away from the rope, contact (left then right), absorb, step back. */
export function* letGoLand(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_ROPE.letGo, ...opts };
  const R = m._rope;
  if (!R) { yield* settleFeet(m); return; }
  const p0 = b.pos.clone();
  const to = p0.clone().addScaledVector(fwd(R.yaw, _v), -T.push * s);
  to.y = m.groundY(to.x, to.z, p0.y - 10);
  const H = Math.max(0, p0.y - to.y);
  const g = 9.81 * s;
  const fall = Math.sqrt((2 * H) / g);
  const absorbA = clamp(0.05 + 0.1 * H / s, 0.06, 0.24);
  let t = 0, ab = 0;
  const L = m.layer('ropeLand', {
    fade: 0.08, order: 6,
    pre: (P, w) => {
      const k = ab * w;
      P.d[P.d.length - 16] -= absorbA * k;
      P.a('Hips', 0.12 * k); P.a('Spine', 0.22 * k); P.a('Chest', 0.06 * k); P.a('Head', -0.12 * k);
      for (const sd of ['L', 'R']) { P.a(`UpperArm.${sd}`, -0.4 * k, 0, 0.25 * k); P.a(`LowerArm.${sd}`, 0.4 * k); }
    },
  });
  try {
    // let go: hands come off, arms stay up a beat
    m._emit('release:rope', {});
    while (t < T.release) {
      t += yield;
      const x = clamp(t / T.release, 0, 1);
      R.gripW.L = R.gripW.R = 1 - smoother(x);
    }
    R.gripW.L = R.gripW.R = 0;
    // fall: legs unwrap and reach for the floor
    const feetFrom = b.feet.map((f) => f.ankleAt?.clone() ?? m.bones[`Foot.${f.side}`].getWorldPosition(new Vector3()));
    releaseFeet(m);
    const land = b.feet.map((f) => b.stancePoint(f.side, R.yaw, to).addScaledVector(fwd(R.yaw, new Vector3()), (f.side === 'L' ? 0.04 : -0.03) * s));
    b.feet.forEach((f, i) => { f.free = true; f.ankleAt = feetFrom[i].clone(); });
    let ft = 0;
    const gap = 0.07;
    const contacted = { L: false, R: false };
    let absorbT = null;
    for (;;) {
      const dt = yield;
      ft += dt;
      const x = clamp(ft / Math.max(fall, 1e-3), 0, 1);
      b.pos.lerpVectors(p0, to, x);
      b.pos.y = ft < fall ? p0.y - 0.5 * g * ft * ft : to.y;
      R.hang = 1 - sstep(0, 0.5, x);
      R.drop = sstep(0, 0.7, x) * (absorbT == null ? 1 : 1 - smoother(clamp((ft - absorbT) / 0.4, 0, 1)));
      R.release = 1 - x;
      b.feet.forEach((f, i) => {
        const tc = f.side === 'L' ? fall : fall + gap;
        const xf = clamp(ft / tc, 0, 1);
        if (xf >= 1) {
          if (!contacted[f.side]) {
            contacted[f.side] = true;
            f.ankleAt = null; f.free = false; f.pos.copy(land[i]); f.yaw = b.stanceYaw(f.side, R.yaw); f.pitch = -0.06; f.landT = 0; f.landPitch = -0.06; f.lift = 0;
            m._emit(`contact:foot${f.side}`, { position: f.pos.clone(), side: f.side });
            if (f.side === 'L') { absorbT = ft; m._emit('land', { impact: clamp(H / s / 1.2, 0, 1) }); }
          }
          return;
        }
        // from the wrap (relative to the body) to the landing spot
        const rel = _v.copy(feetFrom[i]).sub(p0);
        const target = _v2.copy(land[i]).setY(land[i].y + GEOM.ankle * s).sub(to);
        f.ankleAt.copy(b.pos).add(rel.lerp(target, smoother(xf)));
      });
      if (absorbT != null) {
        const at = ft - absorbT;
        ab = at < T.absorb ? Math.sin(0.5 * Math.PI * at / T.absorb) : 1 - smoother((at - T.absorb) / T.recover);
        if (at > T.absorb + T.recover) break;
      }
    }
    b.pos.copy(to); b.groundS = to.y;
  } finally {
    b.rootLocked = false;
    releaseFeet(m);
    for (const f of b.feet) f.free = false;
    L.off(0.25);
    const RL = m.getLayer('rope');
    if (RL) RL.off(0.3);
    m._rope = null;
    m._hold = null;
  }
  yield* settleFeet(m, { yaw: R.yaw });
}
