// Locomotion + attention actions: walkTo, turnTo, idle (variant scheduler), lookAround, glance, jumpDown, land.
// Actions are generators: each `yield` waits one frame and receives dt. They drive the body (root, steps, gait),
// layers (pose channels / IK requests) and the action look target; they never touch bones.
import { Quaternion, Vector3 } from 'three';
import { MASK, blendPose, GEOM, HIPS } from '../mara.js';
import { clamp, lerp, damp, dampAngle, wrap, sstep, smoother, env, fwd, left, TAU, UP, handFrame } from '../util.js';

export const T_CORE = {
  walk: { speed: 1.15, accel: 0.55, stopDist: 0.5, stepHeight: 0.085 },
  turn: { chunk: 1.25, lead: 0.38, trail: 0.32, height: 0.06, anticipation: 0.16 },
  settle: { dur: 0.32, height: 0.05, tol: 0.035 },
  jump: { anticipation: 0.34, push: 0.15, hop: 1.35, contactGap: 0.085, absorb: 0.15, recover: 0.3 },
  fall: { speed: 2.4, hop: 2.1, air: 1.1, spread: 0.55, set: 0 },
  land: { absorb: 0.18, recover: 0.55 },
};

// ---------------------------------------------------------------------------- helpers
export function* wait(m, sec) { let t = 0; while (t < sec) t += yield; }
export function* stepFoot(m, side, pos, yaw, dur, h, drive) {
  const sw = m.body.step(side, pos, yaw, dur, h, drive);
  while (!sw.done) yield;
}
const other = (s) => (s === 'L' ? 'R' : 'L');
const eyePoint = (m, dir, dist = 3, dy = 0, out = new Vector3()) =>
  out.copy(m.body.pos).addScaledVector(dir, dist * m.scale).add(new Vector3(0, (GEOM.eyeY + dy) * m.scale, 0));

/** Bring both feet to the stance around the root (trailing / worst foot first). */
export function* settleFeet(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_CORE.settle, ...opts };
  const yaw = opts.yaw ?? b.yaw;
  for (let pass = 0; pass < 2; pass++) {
    const errs = b.feet.map((f) => {
      const p = b.stancePoint(f.side, yaw);
      return { f, p, e: p.distanceTo(f.pos) / s + 0.12 * Math.abs(wrap(b.stanceYaw(f.side, yaw) - f.yaw)) };
    }).sort((a, c) => c.e - a.e);
    const worst = errs[0];
    if (worst.e < T.tol) return;
    b.support = worst.f.side === 'L' ? -0.6 : 0.6;
    yield* stepFoot(m, worst.f.side, worst.p, b.stanceYaw(worst.f.side, yaw), T.dur * clamp(0.7 + worst.e * 2, 0.8, 1.3), T.height);
  }
  b.support = 0;
}

/** Turn in place with steps: the head leads, the foot on the turning side opens first, the other follows. */
export function* turnInPlace(m, yawTarget, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_CORE.turn, ...opts };
  const total = wrap(yawTarget - b.yaw);
  const hadLook = m.look.action;
  if (Math.abs(total) < 0.14) {
    const y0 = b.yaw;
    let t = 0;
    while (t < 0.3) { t += yield; b.yaw = y0 + total * smoother(t / 0.3); }
    yield* settleFeet(m, { yaw: b.yaw });
    return;
  }
  const n = Math.ceil(Math.abs(total) / T.chunk);
  const lead = total > 0 ? 'L' : 'R';
  const start = b.yaw;
  // anticipation: eyes and head go first
  if (!opts.keepLook) {
    m.look.action = eyePoint(m, fwd(yawTarget, new Vector3()), 4, -0.05);
  }
  yield* wait(m, T.anticipation * Math.min(1.5, Math.abs(total)));
  // the body turns on one continuous ease over all the steps (no stop-and-go between them); each step plants its
  // foot at the stance of the end of its chunk
  const total2 = 2 * n;
  let k = 0;
  for (let i = 0; i < n; i++) {
    const y1 = start + total * ((i + 1) / n);
    for (const [side, dur] of [[lead, T.lead], [other(lead), T.trail]]) {
      const target = b.stancePoint(side, y1);
      const sw = b.step(side, target, b.stanceYaw(side, y1), dur, T.height);
      while (!sw.done) {
        yield;
        b.yaw = start + total * sstep(0, 1, (k + sw.u) / total2);
      }
      k++;
    }
  }
  b.yaw = start + total;
  if (!opts.keepLook) m.look.action = hadLook;
}

// ---------------------------------------------------------------------------- walkTo
/**
 * walkTo { point: Vector3, speed?: m/s, face?: yaw at arrival, look?: Vector3 | 'path', zones?: [...] }
 * Walk-cycle phase is driven by the root's actual displacement; each foot lands where the root will be plus half a
 * step, so planted feet never slide. Starts with a step-turn when the target is off to the side, ends with a settle.
 * zones: stretches of the path walked differently (e.g. a plank), each { from, to (Vector3, projected on the path),
 * ramp = 0.5 m, speed ×, stride ×, stance × (foot spacing), balance 0..1 (arms a little out), look: Vector3 }; the
 * factors ease in over `ramp` before `from` and out over `ramp` after `to`.
 */
export function* walkTo(m, opts = {}) {
  const b = m.body, s = m.scale;
  const T = { ...T_CORE.walk, ...opts };
  const target = (opts.point ?? opts.to).clone();
  const dx = target.x - b.pos.x, dz = target.z - b.pos.z;
  const S = Math.hypot(dx, dz);
  try {
    if (S < 0.08 * s) {
      if (opts.face != null) yield* turnInPlace(m, opts.face);
      yield* settleFeet(m);
      return;
    }
    const heading = Math.atan2(dx, dz);
    if (Math.abs(wrap(heading - b.yaw)) > 0.55) yield* turnInPlace(m, heading, { keepLook: false });
    const dir = new Vector3(dx / S, 0, dz / S);
    const side0 = new Vector3();
    const start = b.pos.clone();
    const vMax = T.speed * s;
    let L = (T.speed > 1.6 ? 0.62 + 0.07 * (T.speed - 1.6) : 0.3 + 0.2 * T.speed) * s;   // step length (a jog shortens it)
    if (S < 2 * L) L = Math.max(0.22 * s, S / 2);         // short hops: two short steps, not a lunge
    const along = (p) => (p.isVector3 ? (p.x - start.x) * dir.x + (p.z - start.z) * dir.z : p);
    const zones = (opts.zones ?? []).map((z) => ({ ...z, a: along(z.from), b: along(z.to), r: (z.ramp ?? 0.5) * s }));
    const Z = { speed: 1, stride: 1, stance: 1, balance: 0, lookW: 0, look: null };
    const zoneAt = (d) => {
      Z.speed = Z.stride = Z.stance = 1; Z.balance = 0; Z.lookW = 0; Z.look = null;
      for (const z of zones) {
        const w = sstep(z.a - z.r, z.a, d) * (1 - sstep(z.b, z.b + z.r, d));
        if (w <= 0) continue;
        Z.speed *= lerp(1, z.speed ?? 1, w); Z.stride *= lerp(1, z.stride ?? 1, w); Z.stance *= lerp(1, z.stance ?? 1, w);
        Z.balance = Math.max(Z.balance, (z.balance ?? 0) * w);
        if (z.look && w > Z.lookW) { Z.lookW = w; Z.look = z.look; }
      }
      return Z;
    };
    let bal = 0;
    const balL = zones.some((z) => z.balance) ? m.layer('walk-balance', {
      fade: 0.15,
      pre: (P, w) => {
        // careful footing: arms a touch out from the sides and slightly forward, elbows soft, chest quiet
        const k = bal * w;
        for (const sd of ['L', 'R']) { P.a(`UpperArm.${sd}`, -0.12 * k, 0, 0.42 * k); P.a(`LowerArm.${sd}`, 0.22 * k); P.a(`Hand.${sd}`, 0, 0, 0.12 * k); }
        P.a('Spine', 0.03 * k); P.a('Head', 0.04 * k);
      },
    }) : null;
    const through = !!opts.through;                       // run through the point (no stop): e.g. a take-off
    const acc = vMax / T.accel;
    const stopDist = T.stopDist * s * (T.speed / 1.15);
    const dec = (vMax * vMax) / (2 * stopDist);
    let dist = 0, v = 0, phase = 0, nextStep = 0;
    // first foot: the one behind along the path (else the one away from the turn)
    const proj = (f) => (f.pos.x - start.x) * dir.x + (f.pos.z - start.z) * dir.z;
    let side = proj(b.feet[0]) < proj(b.feet[1]) - 0.01 * s ? 'L' : proj(b.feet[1]) < proj(b.feet[0]) - 0.01 * s ? 'R' : other(b.lastSide);
    const wOff = side === 'L' ? -Math.PI / 2 : Math.PI / 2;
    const lookAhead = new Vector3();
    const lookUser = opts.look && opts.look !== 'path' ? opts.look : null;
    m.look.action = lookAhead;
    let swing = null;
    for (;;) {
      const dt = yield;
      const remaining = S - dist;
      zoneAt(dist);
      const vZ = vMax * Z.speed, Lz = L * Z.stride;
      bal = damp(bal, Z.balance, 6, dt);
      const vT = through ? vZ : Math.min(vZ, Math.sqrt(2 * dec * Math.max(0, remaining)));
      v = v < vT ? Math.min(vT, v + acc * dt) : vT;
      const ds = Math.min(v * dt, remaining);
      dist += ds;
      if (S - dist < 1e-4 * s) dist = S;
      const p = _p.copy(start).addScaledVector(dir, dist);
      b.pos.x = p.x; b.pos.z = p.z;
      // arriving with a final facing: the last steps already curve toward it (the rest is a short step-turn)
      const pre = opts.face != null ? clamp(wrap(opts.face - heading), -0.6, 0.6) * sstep(1.6 * L, 0.3 * L, S - dist) : 0;
      b.yaw = dampAngle(b.yaw, heading + pre, 6, dt);
      phase += ds / Lz;
      b.gait.w = Math.PI * phase + wOff;
      b.gait.kT = clamp(v / (0.75 * vMax), 0, 1);
      b.gait.run = clamp((v / s - 1.6) / 1.2, 0, 1);
      // eyes a few metres ahead along the path, a little down; the last metre goes to what she walks to
      if (lookUser) lookAhead.copy(lookUser);
      else eyePoint(m, dir, 3.2, -0.25, lookAhead);
      if (Z.look) lookAhead.lerp(Z.look, Z.lookW);
      // feet
      if (swing && swing.done) swing = null;
      if (!swing && phase >= nextStep && S - dist > 0.04 * s) {
        const sLand = Math.min(dist + 0.8 * Lz, S);
        let footS = Math.min(sLand + 0.5 * Lz, S);
        if (S - footS < 0.3 * Lz) footS = S;
        const st = GEOM.stance * s * (footS < S ? zoneAt(footS).stance : 1);
        zoneAt(dist);
        const pt = new Vector3().copy(start).addScaledVector(dir, footS)
          .addScaledVector(left(heading, side0), (side === 'L' ? 1 : -1) * st);
        pt.y = m.groundY(pt.x, pt.z, b.pos.y);
        const phase0 = phase;
        const dur = (0.8 * Lz) / Math.max(v, 0.45 * vZ);
        const fy = heading + (opts.face != null ? clamp(wrap(opts.face - heading), -0.6, 0.6) * sstep(1.6 * L, 0.3 * L, S - footS) : 0);
        if (fy !== heading) { pt.copy(start).addScaledVector(dir, footS).addScaledVector(left(fy, side0), (side === 'L' ? 1 : -1) * st); pt.y = m.groundY(pt.x, pt.z, b.pos.y); }
        swing = b.step(side, pt, b.stanceYaw(side, fy), dur, T.stepHeight * (0.7 + 0.3 * clamp(v / vMax, 0, 1)), () => (phase - phase0) / 0.8);
        nextStep = Math.floor(phase) + 1;
        side = other(side);
      }
      // heel of the planted back foot peels off before it swings
      const back = b.foot(side);
      if (!back.swing) back.heelRise = 0.72 * sstep(0.3, 1, phase - Math.floor(phase)) * clamp(v / (0.6 * vMax), 0, 1);
      if (through && dist >= S) { m._runV = v; return; }
      if (dist >= S && !b.swinging()) break;
    }
    balL?.off(0.3);
    for (const f of b.feet) f.heelRise = 0;
    b.gait.kT = 0;
    m._emit('arrive', { position: b.pos.clone() });
    yield* settleFeet(m, { yaw: b.yaw });
    // arrival: weight settles, a breath
    m.look.action = opts.face != null ? null : eyePoint(m, dir, 4, -0.1, new Vector3());
    if (opts.settle !== false) yield* arrivalSettle(m);
    if (opts.face != null) yield* turnInPlace(m, opts.face);
  } finally {
    for (const f of b.feet) f.heelRise = 0;
    b.gait.kT = 0; b.gait.run = 0;
    m.getLayer('walk-balance')?.off(0.3);
    if (!opts.through) m.look.action = null;
  }
}
const _p = new Vector3();

function* arrivalSettle(m) {
  let t = 0;
  const L = m.layer('arrive', {
    fade: 0.12,
    pre: (P, w) => {
      const k = env(t, 0, 0.16, 0.2, 0.55) * w;
      P.a('Spine', 0.03 * k); P.a('Chest', -0.025 * k); P.a('Head', -0.02 * k);
      P.d[HIPS + 1] -= 0.012 * k;
    },
  });
  while (t < 0.55) t += yield;
  L.off(0.2);
}

export function* turnTo(m, opts = {}) {
  const yaw = opts.yaw ?? (opts.point ? Math.atan2(opts.point.x - m.body.pos.x, opts.point.z - m.body.pos.z) : m.body.yaw);
  yield* turnInPlace(m, yaw, opts);
  yield* settleFeet(m);
}

// ---------------------------------------------------------------------------- attention
export function* glance(m, opts = {}) {
  const R = m.random, b = m.body;
  const prev = m.look.action;
  const tgt = opts.target ? opts.target.clone()
    : eyePoint(m, fwd(b.yaw + (R() < 0.5 ? -1 : 1) * lerp(0.8, 1.3, R()), new Vector3()), 4, lerp(-0.4, 0.15, R()));
  try {
    m.look.speed = 1.6;
    m.look.action = tgt;
    yield* wait(m, opts.hold ?? lerp(0.55, 0.9, R()));
    m.look.action = prev;
    yield* wait(m, 0.45);
  } finally { m.look.speed = 1; m.look.action = prev ?? null; }
}

export function* lookAround(m, opts = {}) {
  const R = m.random, b = m.body;
  const side = R() < 0.5 ? 1 : -1;
  const plan = opts.points ?? [
    [side * 1.05, -0.05, 1.1], [side * 0.45, 0.25, 0.7], [-side * 1.2, 0.0, 1.4], [-side * 0.5, -0.35, 0.8], [0, -0.05, 0.6],
  ].map(([a, dy, hold]) => ({ point: eyePoint(m, fwd(b.yaw + a, new Vector3()), 5, dy), hold }));
  try {
    m.look.speed = 0.75;
    for (const p of plan) {
      m.look.action = p.point.isVector3 ? p.point : p.point;
      yield* wait(m, p.hold ?? 1);
    }
    m.look.action = null;
    yield* wait(m, 0.5);
  } finally { m.look.speed = 1; m.look.action = null; }
}

// ---------------------------------------------------------------------------- idle (variant scheduler)
/**
 * idle { duration?, landmarks?, variants?: ['landmark','glance','scarf','goggles','hip','shoulders','ground'] (forced order),
 *        shift? (s: first weight shift), look? (Vector3 held gaze, e.g. the horizon) } — stands, breathes, shifts her weight every few seconds and, with intent, picks
 * something to do: look at one of the scene's landmarks (turning toward it if it is behind her), glance, fix the
 * scarf, push the goggles up, rest a hand on the belt, roll the shoulders. Never the same variant twice in a row.
 */
export function* idle(m, opts = {}) {
  const b = m.body, R = m.random;
  const duration = opts.duration ?? Infinity;
  if (m._hold) {
    // hanging / seated: that posture's own idle
    const g = m._hold();
    g.next();
    let t = 0;
    try { while (t < duration) { const dt = yield; t += dt; g.next(dt); } } finally { g.return(); }
    return;
  }
  const marks = opts.landmarks ? opts.landmarks.map((l) => (l.isVector3 ? { position: l, weight: 1 } : l)) : null;
  let t = 0, nextShift = opts.shift ?? lerp(1.5, 3.5, R()), nextVariant = opts.auto ? lerp(2.5, 4, R()) : lerp(1.0, 2.0, R());
  if (opts.look) { m.look.speed = 0.7; m.look.action = opts.look.clone(); }   // a held gaze (e.g. the horizon)
  if (Array.isArray(opts.variants) && opts.variants.length === 0) nextVariant = Infinity;   // variants: [] = none
  let variant = null, last = null, lastMark = null;
  b.gait.kT = 0;
  let seq = 0;
  const choose = () => {
    if (opts.variants?.length) return opts.variants[seq++ % opts.variants.length];
    const lm = marks ?? m.landmarks;
    const table = [
      ['landmark', lm.length ? 3.2 : 0], ['glance', 1.6], ['scarf', 1.0], ['goggles', 0.8],
      ['hip', 1.0], ['shoulders', 0.7], ['ground', 0.6],
    ].filter(([n, w]) => w > 0 && n !== last);
    const sum = table.reduce((a, [, w]) => a + w, 0);
    let r = R() * sum;
    for (const [n, w] of table) { if ((r -= w) <= 0) return n; }
    return table[0][0];
  };
  const make = (name) => {
    switch (name) {
      case 'landmark': {
        const lm = (marks ?? m.landmarks).filter((l) => l !== lastMark);
        const pool = lm.length ? lm : (marks ?? m.landmarks);
        let r = R() * pool.reduce((a, l) => a + (l.weight ?? 1), 0), mark = pool[0];
        for (const l of pool) { if ((r -= l.weight ?? 1) <= 0) { mark = l; break; } }
        lastMark = mark;
        return lookAtLandmark(m, mark);
      }
      case 'glance': return glance(m, {});
      case 'scarf': return adjust(m, 'scarf');
      case 'goggles': return adjust(m, 'goggles');
      case 'hip': return (function* () { m.handOnHip.target = m.handOnHip.target > 0.5 ? 0 : 1; yield* wait(m, 1.4); })();
      case 'shoulders': return shoulderRoll(m);
      case 'ground': return glance(m, { target: eyePoint(m, fwd(b.yaw + lerp(-0.4, 0.4, R()), new Vector3()), 1.3, -GEOM.eyeY), hold: lerp(0.8, 1.3, R()) });
      default: return wait(m, 1);
    }
  };
  try {
    if (!opts.auto) yield* settleFeet(m);
    while (t < duration) {
      const dt = yield;
      t += dt;
      if ((nextShift -= dt) <= 0 && !b.swinging() && !(variant && variant.feet)) {
        const cur = b.support;
        const opts2 = [0.8, -0.8, 0.3, -0.35, 0.05].filter((v) => Math.sign(v) !== Math.sign(cur) || Math.abs(v - cur) > 0.6);
        b.support = opts2[Math.floor(R() * opts2.length)];
        nextShift = lerp(4.5, 9, R());
        // now and then the unloaded foot finds a new spot
        if (R() < 0.35 && !variant) {
          const free = b.support > 0 ? 'R' : 'L';
          const f = b.foot(free);
          const p = b.stancePoint(free).addScaledVector(fwd(b.yaw, new Vector3()), lerp(-0.06, 0.08, R()) * m.scale)
            .addScaledVector(left(b.yaw, new Vector3()), (free === 'L' ? 1 : -1) * lerp(0, 0.04, R()) * m.scale);
          p.y = m.groundY(p.x, p.z, b.pos.y);
          if (p.distanceTo(f.pos) > 0.03 * m.scale) b.step(free, p, b.stanceYaw(free) + lerp(-0.1, 0.12, R()), 0.42, 0.035);
        }
      }
      if (variant) {
        const r = variant.next(dt);
        if (r.done) { variant = null; nextVariant = lerp(1.8, 4.8, R()); }
      } else if ((nextVariant -= dt) <= 0 && !b.swinging()) {
        last = choose();
        m._emit('idle:variant', { name: last });
        variant = make(last);
        variant.next();
      }
    }
  } finally {
    variant?.return();
    m.look.action = null;
    m.look.speed = 1;
    b.support = 0;
  }
}

function* lookAtLandmark(m, mark) {
  const b = m.body, R = m.random;
  const p = mark.position;
  const ang = wrap(Math.atan2(p.x - b.pos.x, p.z - b.pos.z) - b.yaw);
  try {
    if (Math.abs(ang) > 1.6) {
      // it is behind her: turn most of the way, keep a little twist in the torso
      yield* turnInPlace(m, b.yaw + ang - Math.sign(ang) * 0.6, { keepLook: true, anticipation: 0.1 });
      yield* settleFeet(m);
    }
    m.look.speed = 0.8;
    m.look.action = p;
    yield* wait(m, mark.hold ?? lerp(1.8, 3.4, R()));
    m.look.action = null;
    yield* wait(m, 0.6);
  } finally { m.look.speed = 1; m.look.action = null; }
}

function* shoulderRoll(m) {
  let t = 0;
  const D = 1.5;
  const L = m.layer('idle-shoulders', {
    fade: 0.2,
    pre: (P, w) => {
      const a = env(t, 0.05, 0.5, 0.6, 1.1) * w, back = env(t, 0.5, 0.8, 0.9, 1.4) * w;
      P.a('Shoulder.L', 0, -0.05 * back, 0.16 * a); P.a('Shoulder.R', 0, -0.05 * back, 0.16 * a);
      P.a('Chest', -0.07 * back); P.a('Head', -0.08 * a + 0.04 * back);
    },
  });
  try { while (t < D) t += yield; } finally { L.off(0.25); }
}

/** Idle hand business: 'scarf' (tug the knot) or 'goggles' (push them up on the forehead). */
function* adjust(m, what) {
  let t = 0;
  const D = what === 'scarf' ? 1.9 : 2.1;
  const pt = new Vector3(), palm = new Vector3(), thumb = new Vector3(), pole = new Vector3();
  const quat = new Quaternion();
  const L = m.layer(`idle-${what}`, {
    fade: 0.3,
    pre: (P, w) => {
      const k = env(t, 0.2, 0.6, D - 0.5, D) * w;
      if (what === 'goggles') { P.a('Head', 0.1 * k, 0.04 * k, 0.03 * k); P.a('Neck', 0.05 * k); }
      else { P.a('Head', 0.16 * k, 0, 0.04 * k); P.a('Neck', 0.08 * k); P.a('Chest', 0.03 * k); }
    },
    post: (w) => {
      const s = m.scale, yaw = m.yaw;
      const reachW = env(t, 0.0, 0.55, D - 0.55, D) * w;
      if (reachW <= 0) return;
      if (what === 'scarf') {
        // the knot at the front of the neck, a little to her right; two short tugs
        const tug = Math.max(0, Math.sin(Math.PI * clamp((t - 0.6) / 0.35, 0, 1))) + Math.max(0, Math.sin(Math.PI * clamp((t - 1.0) / 0.35, 0, 1)));
        m.bones.Chest.localToWorld(pt.set(-0.035, 0.205 - 0.03 * tug, 0.115));
        palm.copy(fwd(yaw, palm)).negate();
        thumb.set(0, 1, 0).addScaledVector(left(yaw, pole), 0.6);
      } else {
        const push = sstep(0.75, 1.15, t) * (1 - sstep(1.35, 1.7, t));
        m.bones.Head.localToWorld(pt.set(-0.085, 0.175 + 0.02 * push, 0.075 - 0.01 * push));
        palm.copy(left(yaw, palm)).multiplyScalar(0.7).addScaledVector(fwd(yaw, pole), -0.5).addScaledVector(UP, -0.4);
        thumb.copy(fwd(yaw, thumb)).addScaledVector(UP, 0.4);
      }
      // elbow: down by the ribs for the scarf, out to the side for the goggles
      m.bones['UpperArm.R'].getWorldPosition(pole);
      if (what === 'scarf') pole.addScaledVector(left(yaw, _p), -0.18 * s).addScaledVector(UP, -0.6 * s).addScaledVector(fwd(yaw, _q3), -0.12 * s);
      else pole.addScaledVector(left(yaw, _p), -0.5 * s).addScaledVector(UP, 0.05 * s).addScaledVector(fwd(yaw, _q3), -0.12 * s);
      m.reach('R', pt, { quat: handFrame('R', palm, thumb, quat), pole, w: reachW, qw: reachW * 0.9 });
    },
  });
  try { while (t < D) t += yield; } finally { L.off(0.3); }
}
const _q3 = new Vector3();

// ---------------------------------------------------------------------------- jump down / land
/**
 * jumpDown { to: Vector3 (landing ground point), yaw?, hop? (m/s up), lead?: 'L'|'R' }
 * anticipation (crouch, arms back, eyes on the spot) → push (heels up, arms swing through) → ballistic flight with
 * tucked knees → contact on the lead foot → second foot → absorb (scaled by the drop) → recover. Events:
 * 'takeoff', 'contact:footL' / 'contact:footR', 'land'.
 */
export function* jumpDown(m, opts = {}) {
  const b = m.body, s = m.scale;
  const T = { ...T_CORE.jump, ...opts };
  const to = opts.to.clone();
  to.y = m.groundY(to.x, to.z, to.y);
  const flat = new Vector3(to.x - b.pos.x, 0, to.z - b.pos.z);
  const D = flat.length();
  const heading = opts.yaw ?? (D > 0.05 * s ? Math.atan2(flat.x, flat.z) : b.yaw);
  if (Math.abs(wrap(heading - b.yaw)) > 0.4) yield* turnInPlace(m, heading);
  yield* settleFeet(m);
  const lead = opts.lead ?? 'L';
  const H = Math.max(0, b.pos.y - to.y);
  const g = 9.81 * s;
  const vy0 = T.hop * s;
  const flightT = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * H)) / g;
  const absorbA = clamp(0.035 + 0.09 * (H / s) + 0.03 * (D / s), 0.05, 0.22);
  const p0 = b.pos.clone();
  const look = new Vector3().copy(to).addScaledVector(UP, 0.15 * s);
  // pose parameters animated below and read by the layer
  const k = { crouch: 0, drive: 0, air: 0, tuck: 0, reach: 0, absorb: 0, rec: 0 };
  let t = 0;
  const L = m.layer('jump', {
    fade: 0.18,
    pre: (P, w) => {
      const T2 = m.T.zero();
      const c = k.crouch, d = k.drive, a = k.air, ab = k.absorb;
      // pelvis: down for the crouch / absorb, forward with the drive
      T2.hips(0, -0.1 * c - absorbA * ab + 0.03 * d, 0.02 * d - 0.02 * c);
      T2.s('Hips', 0.18 * c + 0.12 * ab, 0, 0);
      T2.s('Spine', 0.28 * c - 0.06 * d + 0.05 * a + 0.15 * ab, 0, 0);
      T2.s('Chest', 0.1 * c - 0.08 * d - 0.04 * a + 0.06 * ab, 0, 0);
      T2.s('Neck', -0.05 * c + 0.06 * a - 0.05 * ab);
      T2.s('Head', -0.12 * c + 0.03 * d + 0.12 * a - 0.08 * ab);
      for (const side of ['L', 'R']) {
        const sg = side === lead ? 1 : 0.85;
        // arms: back in the crouch, swing forward-up on the drive, open for balance in the air, forward on contact
        T2.s(`Shoulder.${side}`, 0, 0, 0.06 * d + 0.08 * a);
        T2.s(`UpperArm.${side}`, 0.75 * c * sg - 1.0 * d * sg - 0.35 * a - 0.55 * ab,
          0.15, -0.58 + 0.1 * c + 0.3 * d + 0.62 * a * sg + 0.2 * ab);
        T2.s(`LowerArm.${side}`, 0.3 + 0.15 * c + 0.35 * d + 0.25 * a + 0.35 * ab, 0.25, 0);
        T2.s(`Hand.${side}`, 0.1 - 0.15 * a, 0, 0.1);
      }
      blendPose(P, T2, w, MASK.upper);
    },
  });
  try {
    m.look.action = look;
    // 1. anticipation
    while (t < T.anticipation) {
      t += yield;
      k.crouch = smoother(t / T.anticipation);
    }
    // 2. push: heels peel up, arms drive, pelvis rises
    let u = 0;
    while (u < T.push) {
      u += yield;
      const x = clamp(u / T.push, 0, 1);
      k.crouch = 1 - smoother(x);
      k.drive = smoother(x);
      for (const f of b.feet) f.heelRise = 0.75 * sstep(0, 1, x);
    }
    m._emit('takeoff', {});
    // 3. flight: the root follows the parabola; feet are carried by the body, tucked, then reach for the ground
    b.rootLocked = true;
    const offs = b.feet.map((f) => ({
      f, start: f.pos.clone().sub(p0), startYaw: f.yaw,
      land: b.stancePoint(f.side, heading, to).addScaledVector(fwd(heading, new Vector3()), (f.side === lead ? 0.09 : -0.03) * s),
      landYaw: b.stanceYaw(f.side, heading),
    }));
    for (const o of offs) { o.f.free = true; o.f.swing = null; o.f.heelRise = 0; }
    const totalT = flightT;
    let ft = 0;
    const gap = T.contactGap;
    const contacted = { [lead]: false, [other(lead)]: false };
    const absorbStart = { t: null };
    for (;;) {
      const dt = yield;
      ft += dt;
      const x = clamp(ft / totalT, 0, 1);
      if (ft <= totalT) {
        b.pos.x = lerp(p0.x, to.x, x); b.pos.z = lerp(p0.z, to.z, x);
        b.pos.y = p0.y + vy0 * ft - 0.5 * g * ft * ft;
      } else { b.pos.copy(to); }
      b.yaw = dampAngle(b.yaw, heading, 8, dt);
      k.drive = 1 - sstep(0, 0.35, x);
      k.air = sstep(0.05, 0.4, x) * (1 - sstep(0.85, 1.0, x));
      for (const o of offs) {
        const f = o.f, isLead = f.side === lead;
        const tc = isLead ? totalT : totalT + gap;
        const xf = clamp(ft / tc, 0, 1);
        if (xf >= 1) {
          if (!contacted[f.side]) {
            contacted[f.side] = true;
            f.pos.copy(o.land); f.pos.y = m.groundY(f.pos.x, f.pos.z, to.y);
            f.yaw = o.landYaw; f.lift = 0; f.free = false; f.landT = 0; f.landPitch = -0.08; f.pitch = -0.08;
            m._emit(`contact:foot${f.side}`, { position: f.pos.clone(), side: f.side });
            if (isLead) { absorbStart.t = ft; m._emit('land', { impact: clamp(H / s / 1.2, 0, 1) }); }
          }
          continue;
        }
        // relative to the flying root: start offset → landing offset, knees tucked in the middle
        const tuck = Math.sin(Math.PI * xf) ** 0.9;
        const rel = _p.copy(o.start).lerp(_q3.copy(o.land).sub(to), smoother(xf));
        f.pos.copy(b.pos).add(rel);
        f.pos.y = b.pos.y + rel.y;
        f.lift = (isLead ? 0.2 : 0.26) * s * tuck + (isLead ? 0 : 0.05 * s * sstep(0.7, 1, xf));
        f.pos.addScaledVector(fwd(heading, _q3), (isLead ? 0.06 : -0.04) * s * tuck);
        f.yaw = lerp(o.startYaw, o.landYaw, smoother(xf));
        f.pitch = 0.75 * (1 - sstep(0, 0.35, xf)) + 0.25 * tuck - 0.1 * sstep(0.75, 1, xf);
      }
      if (absorbStart.t != null) {
        const at = ft - absorbStart.t;
        // fast give, slower rise
        k.absorb = at < T.absorb ? Math.sin(0.5 * Math.PI * at / T.absorb) : 1 - smoother((at - T.absorb) / T.recover);
        if (at > T.absorb + T.recover) break;
      }
    }
    b.pos.copy(to);
    b.groundS = to.y;
    m.look.action = null;
  } finally {
    b.rootLocked = false;
    for (const f of b.feet) { if (f.free) { f.free = false; f.lift = 0; } f.heelRise = 0; }
    L.off(0.22);
    m.look.action = null;
  }
  yield* settleFeet(m, { yaw: heading, dur: 0.26 });
}

/** land { impact 0..1 } — absorb a landing in place (e.g. after the game drop hands her to the scene). */
export function* land(m, opts = {}) {
  const T = { ...T_CORE.land, ...opts };
  const impact = clamp(opts.impact ?? 0.6, 0, 1);
  const A = 0.05 + 0.16 * impact;
  let t = 0;
  const L = m.layer('land', {
    fade: 0.06,
    pre: (P, w) => {
      const ab = (t < T.absorb ? Math.sin(0.5 * Math.PI * t / T.absorb) : 1 - smoother((t - T.absorb) / T.recover)) * w;
      P.d[HIPS + 1] -= A * ab;
      P.a('Hips', 0.1 * ab); P.a('Spine', 0.28 * ab * (0.5 + impact)); P.a('Chest', 0.1 * ab); P.a('Head', -0.14 * ab);
      for (const s of ['L', 'R']) { P.a(`UpperArm.${s}`, -0.45 * ab, 0, 0.3 * ab); P.a(`LowerArm.${s}`, 0.4 * ab); }
    },
  });
  m._emit('contact:footL', { position: m.body.feet[0].pos.clone(), side: 'L' });
  m._emit('contact:footR', { position: m.body.feet[1].pos.clone(), side: 'R' });
  m._emit('land', { impact });
  try { while (t < T.absorb + T.recover) t += yield; } finally { L.off(0.2); }
  yield* settleFeet(m);
}

// ---------------------------------------------------------------------------- fall / dive
/**
 * fall (alias dive) { edge: Vector3 (take-off point on the ledge), speed (jog, 2.4 m/s), hop (m/s up, 2.1),
 * air (seconds of flight to play, 1.1), land: false }
 * Jogs to the edge without stopping, springs off the lead foot, opens up in the air (arms spread, chest arched, eyes
 * down) and gathers into a ready-to-land shape (legs under her, arms up for balance). The flight is ballistic
 * (g = 9.81·scale); the action ends after `air` s, still airborne — hand her to the game (setLocomotion) or call
 * `land`. With `land: true` and ground below, she lands like jumpDown. Events: 'takeoff', ('contact:*', 'land').
 */
export function* fall(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_CORE.fall, ...opts };
  const edge = opts.edge.clone();
  edge.y = m.groundY(edge.x, edge.z, edge.y);
  const heading = Math.atan2(edge.x - b.pos.x, edge.z - b.pos.z);
  // 0. optional set: a breath and a crouch, weight forward, before the run
  if (T.set > 0) {
    if (Math.abs(wrap(heading - b.yaw)) > 0.4) yield* turnInPlace(m, heading);
    let t = 0, c = 0;
    const S = m.layer('fallSet', {
      fade: 0.15, order: 6,
      pre: (P, w) => {
        const k = c * w;
        P.d[HIPS + 1] -= 0.07 * k;
        P.a('Hips', 0.12 * k); P.a('Spine', 0.22 * k); P.a('Chest', 0.06 * k); P.a('Head', -0.2 * k);
        for (const sd of ['L', 'R']) { P.a(`UpperArm.${sd}`, 0.45 * k * (sd === 'L' ? 1 : 0.8), 0, 0.08 * k); P.a(`LowerArm.${sd}`, 0.35 * k); }
      },
    });
    m.look.action = eyePoint(m, fwd(heading, new Vector3()), 4, -0.6);
    while (t < T.set) { t += yield; c = smoother(t / T.set); }
    S.off(0.35);
  }
  // 1. jog to the edge without stopping
  yield* walkTo(m, { point: edge, speed: T.speed, through: true, accel: 0.7 });
  const v = (m._runV ?? T.speed * s);
  const dir = fwd(heading, new Vector3());
  const g = 9.81 * s, vy0 = T.hop * s;
  const p0 = b.pos.clone();
  const k = { push: 0, spread: 0, ready: 0 };
  let ft = 0;
  const L = m.layer('fall', {
    fade: 0.12, order: 6,
    pre: (P, w) => {
      const T2 = m.T.zero();
      const pu = k.push, sp = k.spread, rd = k.ready;
      T2.hips(0, 0, 0);
      T2.s('Hips', -0.1 * sp + 0.05 * rd);
      T2.s('Spine', 0.1 * pu - 0.18 * sp + 0.06 * rd);
      T2.s('Chest', -0.06 * pu - 0.12 * sp + 0.02 * rd);
      T2.s('Neck', 0.1 * sp + 0.05 * rd);
      T2.s('Head', -0.05 * pu + 0.22 * sp + 0.15 * rd);
      for (const side of ['L', 'R']) {
        const sg = side === 'L' ? 1 : 0.9;
        T2.s(`Shoulder.${side}`, 0, 0, 0.1 * sp + 0.12 * rd);
        // drive: arms swing forward-up; spread: wide and a little back; ready: up and forward for balance
        T2.s(`UpperArm.${side}`, -1.1 * pu * sg + 0.25 * sp - 0.45 * rd, 0.2, -0.4 * pu + 1.15 * sp * sg + 1.7 * rd);
        T2.s(`LowerArm.${side}`, 0.5 * pu + 0.25 * sp + 0.45 * rd, 0.25, 0);
        T2.s(`Hand.${side}`, -0.25 * sp - 0.2 * rd, 0, 0.1);
      }
      blendPose(P, T2, w, MASK.upper);
    },
  });
  // feet: from where the run left them to the air shapes (character space: x left, y up, z forward)
  const lead = b.lastSide === 'L' ? 'R' : 'L';      // the foot that pushes is the planted one; the other leads
  const shapes = {
    spread: { [lead]: [0.12, 0.42, 0.2], [other(lead)]: [-0.1, 0.3, -0.32] },
    ready: { L: [0.13, 0.2, 0.08], R: [-0.13, 0.15, -0.02] },
  };
  const rel = (side, out) => {
    const sp = shapes.spread[side] ?? shapes.spread[other(side)], rd = shapes.ready[side];
    const a = clamp(k.spread * (1 - k.ready), 0, 1), c = k.ready;
    const x = sp[0] * a + rd[0] * c, y = sp[1] * a + rd[1] * c, z = sp[2] * a + rd[2] * c;
    const l = left(heading, _p), f = fwd(heading, _q3);
    const norm = Math.max(1e-3, a + c);
    return out.copy(b.pos).addScaledVector(l, (x / norm) * s).addScaledVector(f, (z / norm) * s).add(_ups.set(0, ((y / norm) + GEOM.ankle) * s, 0));
  };
  const _ups = new Vector3();
  const from = b.feet.map((f) => m.bones[`Foot.${f.side}`].getWorldPosition(new Vector3()).sub(p0));
  const stepFlight = (dt, canLand) => {
    ft += dt;
    b.pos.copy(p0).addScaledVector(dir, v * ft);
    b.pos.y = p0.y + vy0 * ft - 0.5 * g * ft * ft;
    k.push = 1 - sstep(0, 0.22, ft);
    k.spread = sstep(0.05, 0.35, ft);
    k.ready = sstep(T.air * T.spread, T.air, ft);
    // eyes down ahead, on where she will come down
    m.look.action?.copy(b.pos).addScaledVector(dir, 2.2 * s).setY(b.pos.y - 2.5 * s);
    const blend = sstep(0, 0.3, ft);
    b.feet.forEach((f, i) => {
      const target = rel(f.side, _v4);
      const start = _v5.copy(p0).add(from[i]).addScaledVector(dir, v * ft);
      start.y = Math.max(start.y, b.pos.y + from[i].y);
      f.ankleAt.lerpVectors(start, target, blend);
    });
    if (!canLand || ft < 0.2) return false;
    const gy = m.groundY(b.pos.x, b.pos.z, -Infinity);
    if (b.pos.y > gy) return false;
    b.pos.y = gy;
    return true;
  };
  function* touchDown() {
    for (const f of b.feet) {
      f.ankleAt = null; f.free = false;
      b.stancePoint(f.side, heading, b.pos, f.pos); f.yaw = b.stanceYaw(f.side, heading); f.landT = 0; f.landPitch = -0.06; f.lift = 0;
    }
    b.groundS = b.pos.y;
    b.rootLocked = false;
    m.look.action = null;
    L.keep = false; L.off(0.15);
    m._hold = null;
    yield* land(m, { impact: 0.9 });
  }
  m._emit('takeoff', {});
  b.rootLocked = true;
  b.feet.forEach((f, i) => { f.free = true; f.swing = null; f.heelRise = 0; f.ankleAt = new Vector3().copy(p0).add(from[i]); });
  m.look.action = new Vector3();
  let landed = false;
  for (;;) {
    const dt = yield;
    if (stepFlight(dt, !!opts.land)) { landed = true; break; }
    if (!opts.land && ft >= T.air) break;
    if (ft > 6) break;
  }
  if (landed) { yield* touchDown(); return; }
  // the action ends airborne (the game or a scrubbed beat takes over); if nobody does, she keeps falling and lands
  L.keep = true;
  m._hold = function* airborne() {
    for (;;) {
      const dt = yield;
      if (stepFlight(dt, true) || ft > 8) { yield* touchDown(); return; }
    }
  };
}
const _v4 = new Vector3(), _v5 = new Vector3();

// ---------------------------------------------------------------------------- wave
/**
 * wave { target?: Vector3 (who she waves at, e.g. the camera), side ('R'), waves (3), raise (0.45), lower (0.5),
 * turn (true) } — turns toward the target if it is off to the side, shifts her weight onto the far leg, raises one
 * hand above the shoulder palm out and waves from the elbow, head tilted, then lowers it. Event 'wave' when the
 * hand starts waving.
 */
export function* wave(m, opts = {}) {
  const b = m.body, s = m.scale;
  const side = opts.side ?? 'R', sg = side === 'L' ? 1 : -1;
  const waves = opts.waves ?? 3, raise = opts.raise ?? 0.45, lower = opts.lower ?? 0.5, period = opts.period ?? 0.46;
  const target = opts.target?.clone() ?? null;
  if (target && opts.turn !== false) {
    const ang = wrap(Math.atan2(target.x - b.pos.x, target.z - b.pos.z) - b.yaw);
    // face it, keeping a quarter of the turn in the torso / head
    if (Math.abs(ang) > 0.45) yield* turnInPlace(m, b.yaw + ang * 0.85, { keepLook: !!target });
  }
  const look = target ?? eyePoint(m, fwd(b.yaw, new Vector3()), 4, 0);
  let t = 0, k = 0, osc = 0;
  const D = raise + waves * period + lower;
  const q = new Quaternion();
  const L = m.layer('wave', {
    fade: 0.2, order: 6,
    pre: (P, w) => {
      const a = k * w;
      P.a('Spine', -0.03 * a, 0, -0.05 * sg * a);
      P.a('Chest', -0.04 * a, 0, -0.03 * sg * a);
      P.a('Head', -0.02 * a, 0, 0.09 * sg * a + 0.02 * osc * a);
      P.a(`Shoulder.${side}`, 0, 0, 0.12 * a);
    },
    post: (w) => {
      const a = k * w;
      if (a <= 0.001) return;
      const yaw = m.yaw;
      const sh = m.bones[`UpperArm.${side}`].getWorldPosition(new Vector3());
      const l = left(yaw, new Vector3()), f = fwd(yaw, new Vector3());
      // hand above and outside the shoulder, a little forward; the wave swings it sideways from the elbow
      const p = sh.clone().addScaledVector(UP, (0.36 - 0.02 * Math.abs(osc)) * s).addScaledVector(l, sg * (0.24 + 0.1 * osc) * s).addScaledVector(f, 0.06 * s);
      // palm toward whoever she waves at, fingers up, tilting with the wave
      const toT = (target ? new Vector3().subVectors(target, p).setY(0).normalize() : f.clone());
      const palm = toT.clone();
      const thumb = l.clone().multiplyScalar(-sg).addScaledVector(UP, 0.4 * osc);
      handFrame(side, palm, thumb, q);
      const pole = sh.clone().addScaledVector(l, sg * 0.5 * s).addScaledVector(UP, -0.45 * s).addScaledVector(f, -0.05 * s);
      m.reach(side, p, { quat: q, pole, w: a, qw: a, grip: true });
    },
  });
  try {
    b.support = side === 'R' ? 0.65 : -0.65;       // weight onto the far leg
    m.look.speed = 0.9;
    m.look.action = look;
    let waving = false;
    while (t < D) {
      t += yield;
      k = sstep(0, raise, t) * (1 - sstep(D - lower, D, t));
      const wt = t - raise;
      osc = wt > 0 && wt < waves * period ? Math.sin((TAU * wt) / period) * sstep(0, 0.15, wt) * (1 - sstep(waves * period - 0.2, waves * period, wt)) : 0;
      if (!waving && wt > 0) { waving = true; m._emit('wave', { side }); }
    }
  } finally {
    L.off(0.25);
    b.support = 0;
    m.look.speed = 1;
    m.look.action = null;
  }
}
