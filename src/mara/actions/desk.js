// Desk actions: sitDown → type ⇄ think / glance → closeLaptop → standUp.
// A persistent 'seat' layer owns the seated posture (pelvis on the seat, torso lean, hands on the thighs); typing and
// thinking add their own layers on top. No finger bones: typing is wrist / hand taps on scene-given key positions,
// with a varied rhythm (words, spaces, pauses), small forearm travel and the odd nod.
import { Quaternion, Vector3 } from 'three';
import { GEOM } from '../mara.js';
import { clamp, lerp, sstep, smoother, env, fwd, left, UP, handFrame, wrap } from '../util.js';
import { wait, walkTo, settleFeet, turnInPlace, stepFoot } from './core.js';

export const T_DESK = {
  sit: { approach: 0.3, lower: 1.15, settle: 0.6, seatLift: 0.14 },
  stand: { prep: 0.35, rise: 0.95, settle: 0.4 },
  type: { lean: 0.32, hover: 0.022, press: 0.012 },
  think: { duration: 2.8 },
  close: { reach: 0.6, close: 0.7, rest: 0.3, back: 0.55 },
};

const _v = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3(), _q = new Quaternion();

function seatState(m) { return m._seat ?? null; }

/** The seated posture layer (kept until standUp). */
function makeSeat(m, seatPoint, yaw, T) {
  const S = m._seat = {
    point: seatPoint.clone(), yaw, sit: 0, horiz: 0, lean: 0, back: 0, thigh: 0, guide: 0, bounce: 0,
    from: new Vector3(), screen: null, typing: 0,
  };
  const hipsSeat = () => _v.copy(S.point).addScaledVector(UP, T.seatLift * m.scale);
  // the scarf tails would otherwise be pushed straight out by the hips collider: softer springs while seated
  // (gravity drapes them) and a capsule along the seat's back edge for them to rest on
  const scarves = m.rig.chains.filter((c) => c.p.kind === 'scarf');
  for (const c of scarves) c.p._stiff ??= c.p.stiff;
  const l0 = left(yaw, new Vector3()), f0 = fwd(yaw, new Vector3());
  const seatCol = {
    a: seatPoint.clone().addScaledVector(l0, 0.16 * m.scale).addScaledVector(f0, -0.12 * m.scale).addScaledVector(UP, -0.02 * m.scale),
    b: seatPoint.clone().addScaledVector(l0, -0.16 * m.scale).addScaledVector(f0, -0.12 * m.scale).addScaledVector(UP, -0.02 * m.scale),
    r: 0.04 * m.scale,
  };
  m._postureColliders = [seatCol];
  S.restoreScarf = () => { for (const c of scarves) c.p.stiff = c.p._stiff; m._postureColliders = null; };
  const L = m.layer('seat', {
    fade: 0.15, order: 3,
    pre: (P, w) => {
      if (S.sit > 0 || S.horiz > 0) {
        // pelvis: back over the seat first, then down onto it
        const target = _v2.copy(S.from);
        const hs = hipsSeat();
        target.x = lerp(S.from.x, hs.x, S.horiz); target.z = lerp(S.from.z, hs.z, S.horiz);
        target.y = lerp(S.from.y, hs.y, S.sit) - 0.012 * m.scale * S.bounce;
        m.hipsTo(P, target, w);
      }
      const k = w;
      const lean = S.lean, sat = S.sit;
      P.a('Hips', (-0.12 * sat + 0.35 * lean) * k, 0, 0);
      P.a('Spine', (0.05 * sat + 0.32 * lean - 0.1 * S.back) * k, 0, 0);
      P.a('Chest', (0.12 * lean - 0.06 * S.back) * k, 0, 0);
      P.a('Head', (-0.22 * lean + 0.04 * sat) * k, 0, 0);
      for (const s of ['L', 'R']) {
        // arms forward for balance while she lowers / rises
        P.a(`UpperArm.${s}`, -0.45 * lean * (1 - S.thigh) * k, 0, 0.1 * lean * k);
        P.a(`LowerArm.${s}`, 0.4 * lean * k);
      }
    },
    post: (w) => {
      const s = m.scale, yaw = S.yaw;
      const f = fwd(yaw, _v3);
      // hands resting on the thighs (palm down, fingers toward the knees)
      if (S.thigh > 0.001) {
        for (const side of ['L', 'R']) {
          const hip = m.bones[`UpperLeg.${side}`].getWorldPosition(new Vector3());
          const knee = m.bones[`LowerLeg.${side}`].getWorldPosition(new Vector3());
          const p = hip.lerp(knee, side === 'R' ? 0.62 : 0.56).addScaledVector(UP, 0.075 * s)
            .addScaledVector(left(yaw, new Vector3()), (side === 'L' ? -0.015 : 0.015) * s);
          const kneeDir = knee.clone().sub(m.bones[`UpperLeg.${side}`].getWorldPosition(new Vector3())).normalize();
          const palm = new Vector3(0, -1, 0).addScaledVector(left(yaw, new Vector3()), side === 'L' ? 0.25 : -0.25);
          const thumb = left(yaw, new Vector3()).multiplyScalar(side === 'L' ? -1 : 1).addScaledVector(kneeDir, 0.2);
          handFrame(side, palm, thumb, _q);
          const pole = m.bones[`UpperArm.${side}`].getWorldPosition(new Vector3())
            .addScaledVector(left(yaw, new Vector3()), (side === 'L' ? 0.4 : -0.4) * s).addScaledVector(f, -0.25 * s).addScaledVector(UP, -0.2 * s);
          m.reach(side, p, { quat: _q, pole, w: S.thigh * w, qw: S.thigh * w });
        }
      }
      // the guide hand feels for the seat behind her
      if (S.guide > 0.001) {
        const p = _v.copy(S.point).addScaledVector(left(yaw, _v2), -0.19 * s).addScaledVector(f, 0.06 * s).addScaledVector(UP, 0.03 * s);
        handFrame('R', _v2.set(0, -1, 0), f.clone().negate(), _q);
        const pole = m.bones['UpperArm.R'].getWorldPosition(new Vector3()).addScaledVector(left(yaw, _v3), -0.35 * s).addScaledVector(fwd(yaw, _v2), -0.3 * s);
        m.reach('R', p, { quat: _q, pole, w: S.guide * w, qw: S.guide * w });
      }
    },
  });
  L.keep = true;
  return S;
}

/** sitDown { seat: Vector3 (seat surface centre), yaw (facing when seated), approach?, instant? (start seated) } — back to the seat, a hand feels for it, lower, settle. */
export function* sitDown(m, opts = {}) {
  const b = m.body, s = m.scale, T = { ...T_DESK.sit, ...opts };
  const yaw = opts.yaw ?? b.yaw;
  const seat = opts.seat.clone();
  const stand = seat.clone().addScaledVector(fwd(yaw, _v), T.approach * s);
  stand.y = m.groundY(stand.x, stand.z, b.pos.y);
  if (opts.instant) {
    // already seated (a scene / scrubbed beat that starts at the desk): no approach, no lowering
    b.place(stand, yaw);
    const S = makeSeat(m, seat, yaw, T);
    S.from.copy(stand).addScaledVector(UP, GEOM.hipsY * s);
    S.horiz = 1; S.sit = 1; S.thigh = 1;
    S.screen = opts.screen ?? null;
    m.look.action = S.screen;
    m._hold = () => seatedIdle(m);
    const L = m.getLayer('seat'); if (L) L.x = 1;
    yield;
    m._emit('seated', { position: S.point.clone() });
    return;
  }
  if (Math.hypot(stand.x - b.pos.x, stand.z - b.pos.z) > 0.06 * s) yield* walkTo(m, { point: stand, face: yaw, speed: opts.speed ?? 0.95 });
  else if (Math.abs(wrap(yaw - b.yaw)) > 0.1) yield* turnInPlace(m, yaw);
  yield* settleFeet(m, { yaw });
  const S = makeSeat(m, seat, yaw, T);
  m.bones.Hips.getWorldPosition(S.from);
  S.screen = opts.screen ?? null;
  // a glance over the shoulder at the seat
  m.look.action = _v3.copy(seat).addScaledVector(left(yaw, _v2), -0.4 * s);
  yield* wait(m, 0.25);
  let t = 0;
  try {
    while (t < T.lower) {
      t += yield;
      const x = clamp(t / T.lower, 0, 1);
      S.horiz = sstep(0, 0.75, x);
      S.sit = sstep(0.12, 1, x);
      S.lean = env(x, 0.05, 0.55, 0.7, 1.15);          // counterbalance: chest forward, arms forward
      S.guide = env(x, 0.15, 0.55, 0.78, 1.0);
      if (x > 0.35) m.look.action = S.screen ?? null;
    }
    S.horiz = 1; S.sit = 1;
    m._emit('seated', { position: S.point.clone() });
    t = 0;
    while (t < T.settle) {
      t += yield;
      const x = clamp(t / T.settle, 0, 1);
      S.bounce = Math.sin(Math.PI * Math.min(1, x * 2)) * (1 - x);
      S.lean = 0.15 * (1 - smoother(x)) * (1 - x);
      S.guide = 0;
      S.thigh = smoother(x);
    }
    S.lean = 0; S.bounce = 0; S.thigh = 1;
  } finally {
    S.horiz = 1; S.sit = 1; S.guide = 0; S.thigh = Math.max(S.thigh, 1);
    m._hold = () => seatedIdle(m);
  }
  // relax: one foot slides a little forward
  const f = b.foot(m.random() < 0.5 ? 'L' : 'R');
  const p = f.pos.clone().addScaledVector(fwd(yaw, _v), 0.07 * s);
  p.y = m.groundY(p.x, p.z, p.y);
  yield* stepFoot(m, f.side, p, f.yaw + (f.side === 'L' ? 0.08 : -0.08), 0.45, 0.02);
}

function* seatedIdle(m) {
  const S = seatState(m), R = m.random;
  let next = lerp(2.5, 5, R());
  for (;;) {
    const dt = yield;
    if (!S) continue;
    if ((next -= dt) <= 0) {
      next = lerp(3.5, 7, R());
      const side = R() < 0.5 ? -1 : 1;
      m.look.action = new Vector3().copy(m.body.pos).addScaledVector(fwd(m.body.yaw + side * lerp(0.6, 1.1, R()), _v), 3 * m.scale).setY(m.body.pos.y + 1.3 * m.scale);
      let u = 0;
      while (u < 1.2) u += yield;
      m.look.action = S.screen;
    }
  }
}

/** Key layout from opts.keys ({ L, R } Object3D | Vector3) or opts.laptop (KEYS_L / KEYS_R nodes). */
function keyLayout(m, opts) {
  const lap = opts.laptop ?? null;
  let kl = opts.keys?.L ?? lap?.getObjectByName('KEYS_L');
  let kr = opts.keys?.R ?? lap?.getObjectByName('KEYS_R');
  const basis = lap ?? kl?.parent ?? null;
  const size = lap?.userData.keySize ?? { x: 0.019, z: 0.019 };
  return () => {
    basis?.updateMatrixWorld(true);
    const L = kl?.isVector3 ? kl.clone() : kl.getWorldPosition(new Vector3());
    const R = kr?.isVector3 ? kr.clone() : kr.getWorldPosition(new Vector3());
    const q = basis ? basis.getWorldQuaternion(new Quaternion()) : new Quaternion().setFromAxisAngle(UP, m.yaw + Math.PI);
    const ax = new Vector3(1, 0, 0).applyQuaternion(q), az = new Vector3(0, 0, 1).applyQuaternion(q);
    return { L, R, ax, az, size };
  };
}

/** type { laptop | keys: {L, R}, screen?: Vector3, duration? } — seated (or standing) typing with a human rhythm. */
export function* type(m, opts = {}) {
  const S = seatState(m), R = m.random, s = m.scale, T = { ...T_DESK.type, ...opts };
  const layout = keyLayout(m, opts);
  const screen = opts.screen?.clone() ?? (opts.laptop ? opts.laptop.getObjectByName('Lid')?.localToWorld(new Vector3(0, 0.11, 0)) : null);
  if (S && screen) S.screen = screen;
  const hands = {
    L: { col: 0, row: 0, press: 0, pt: new Vector3(), from: new Vector3(), to: new Vector3(), move: 1, t: 0 },
    R: { col: 0, row: 0, press: 0, pt: new Vector3(), from: new Vector3(), to: new Vector3(), move: 1, t: 0 },
  };
  let w = 0, lean = 0, nod = 0, rest = 0;
  const keyPos = (side, col, row, out) => {
    const k = layout();
    const c = side === 'L' ? k.L : k.R;
    return out.copy(c).addScaledVector(k.ax, col * k.size.x * (side === 'L' ? 1 : 1)).addScaledVector(k.az, row * k.size.z);
  };
  for (const side of ['L', 'R']) { keyPos(side, 0, 0, hands[side].to); hands[side].from.copy(hands[side].to); }
  const L = m.layer('type', {
    fade: 0.35, order: 7,
    pre: (P, wl) => {
      const k = wl;
      P.a('Spine', T.lean * 0.6 * lean * k); P.a('Chest', 0.08 * lean * k);
      P.a('Head', (0.12 * lean + 0.05 * nod) * k, 0, 0);
      P.a('Neck', 0.04 * nod * k);
    },
    post: (wl) => {
      const k = layout();
      const fingers = k.az.clone().negate();                 // away from her, toward the screen
      for (const side of ['L', 'R']) {
        const h = hands[side];
        const x = smoother(h.move);
        h.pt.lerpVectors(h.from, h.to, x);
        h.pt.addScaledVector(UP, (T.hover * (1 + 0.8 * rest) + 0.012 * Math.sin(Math.PI * x) * (h.move < 1 ? 1 : 0) - T.press * h.press) * s);
        // the grip centre sits a little behind the fingertips: pull the target back toward her
        h.pt.addScaledVector(fingers, -0.035 * s);
        const thumb = k.ax.clone().multiplyScalar(side === 'L' ? 1 : -1);
        const palm = new Vector3(0, -1, 0).addScaledVector(k.ax, side === 'L' ? 0.25 : -0.25);
        handFrame(side, palm, thumb, _q);
        // tilt the hand down a touch on the press (wrist tap)
        _q.premultiply(new Quaternion().setFromAxisAngle(k.ax.clone().multiplyScalar(side === 'L' ? 1 : 1), 0.18 * h.press));
        const pole = m.bones[`UpperArm.${side}`].getWorldPosition(new Vector3())
          .addScaledVector(left(m.yaw, new Vector3()), (side === 'L' ? 0.45 : -0.45) * s).addScaledVector(UP, -0.35 * s).addScaledVector(fwd(m.yaw, new Vector3()), -0.15 * s);
        m.reach(side, h.pt, { quat: _q, pole, w: wl, qw: wl * 0.9 });
      }
    },
  });
  const duration = opts.duration ?? Infinity;
  let t = 0;
  // rhythm: words of 3–7 strokes, alternating hands with a bias, spaces, short and long pauses
  let next = 0.35, inWord = 0, pause = 0;
  const strike = (side) => {
    const h = hands[side];
    h.from.copy(h.to);
    const col = Math.round(lerp(-2, 2, R())), row = Math.round(lerp(-1, 1, R()));
    keyPos(side, col, row, h.to);
    h.move = 0; h.t = 0;
    m._emit('key', { side });
  };
  try {
    m.look.action = screen;
    for (;;) {
      const dt = yield;
      t += dt;
      const ending = t >= duration;
      w = Math.min(1, w + dt / 0.35);
      lean = lerp(lean, ending ? 0 : 1, 1 - Math.exp(-4 * dt));
      nod = Math.max(0, nod - dt * 2.5);
      rest = lerp(rest, pause > 0.5 ? 1 : 0, 1 - Math.exp(-5 * dt));
      for (const side of ['L', 'R']) {
        const h = hands[side];
        if (h.move < 1) h.move = Math.min(1, h.move + dt / 0.075);
        // press after arriving, release
        h.t += dt;
        h.press = h.move >= 1 ? Math.max(0, Math.sin(Math.PI * clamp((h.t - 0.075) / 0.085, 0, 1))) : 0;
      }
      if (ending) break;
      if (pause > 0) { pause -= dt; continue; }
      if ((next -= dt) <= 0) {
        if (inWord <= 0) {
          // between words: a space (right thumb → a small right-hand dip) or a real pause
          const r = R();
          if (r < 0.12) { pause = lerp(0.9, 1.8, R()); nod = 1; next = 0.2; inWord = 0; continue; }
          if (r < 0.35) { pause = lerp(0.25, 0.5, R()); }
          inWord = Math.floor(lerp(3, 8, R()));
          next = lerp(0.12, 0.2, R());
          continue;
        }
        strike(R() < 0.55 ? (inWord % 2 ? 'L' : 'R') : (R() < 0.5 ? 'L' : 'R'));
        inWord--;
        next = lerp(0.1, 0.21, R()) * (R() < 0.15 ? 1.8 : 1);
      }
    }
  } finally {
    L.off(0.45);
    m.look.action = S?.screen ?? null;
  }
}

/** think { duration? } — leans back, right hand to the chin, eyes up and aside; then back. */
export function* think(m, opts = {}) {
  const T = { ...T_DESK.think, ...opts }, s = m.scale, R = m.random;
  const D = T.duration;
  let t = 0;
  const side = R() < 0.5 ? 1 : -1;
  const L = m.layer('think', {
    fade: 0.4, order: 8,
    pre: (P, w) => {
      const k = env(t, 0, 0.6, D - 0.6, D) * w;
      P.a('Spine', -0.1 * k); P.a('Chest', -0.05 * k); P.a('Head', -0.08 * k, 0, 0.06 * side * k);
    },
    post: (w) => {
      const k = env(t, 0.1, 0.7, D - 0.7, D - 0.05) * w;
      if (k <= 0) return;
      const head = m.bones.Head, yaw = m.yaw;
      const chin = head.localToWorld(_v.set(-0.012, 0.0, 0.115));
      const palm = _v2.copy(fwd(yaw, _v2)).negate().addScaledVector(UP, 0.7);
      const thumb = _v3.copy(UP).addScaledVector(left(yaw, new Vector3()), 0.4);
      handFrame('R', palm, thumb, _q);
      const pole = m.bones['UpperArm.R'].getWorldPosition(new Vector3()).addScaledVector(fwd(yaw, new Vector3()), 0.25 * s)
        .addScaledVector(UP, -0.5 * s).addScaledVector(left(yaw, new Vector3()), -0.15 * s);
      m.reach('R', chin, { quat: _q, pole, w: k, qw: k });
    },
  });
  const prev = m.look.action;
  try {
    const head = m.bones.Head.getWorldPosition(new Vector3());
    m.look.speed = 0.6;
    m.look.action = head.clone().addScaledVector(fwd(m.yaw + side * 0.7, _v), 3 * s).addScaledVector(UP, 1.1 * s);
    while (t < D) {
      t += yield;
      if (t > D * 0.55 && t < D * 0.6) m.look.action = head.clone().addScaledVector(fwd(m.yaw - side * 0.4, _v), 3 * s).addScaledVector(UP, 0.8 * s);
      if (t > D - 0.6) m.look.action = prev;
    }
  } finally { L.off(0.3); m.look.speed = 1; m.look.action = prev ?? null; }
}

/**
 * closeLaptop { laptop, onLid?(f) } — right hand to the lid's top edge (SOCKET_Lid), closes it about the hinge (the
 * laptop's userData.setLid(f) or its `Lid` node's X rotation; onLid gets 0 → 1 every frame), then the hand comes back.
 * Emits 'laptopClosed'.
 */
export function* closeLaptop(m, opts = {}) {
  const T = { ...T_DESK.close, ...opts }, s = m.scale;
  const lap = opts.laptop;
  const sock = lap.getObjectByName('SOCKET_Lid');
  const lid = lap.getObjectByName('Lid');
  const open0 = lid ? lid.rotation.x : 0;
  const setLid = lap.userData.setLid ?? ((f) => { if (lid) lid.rotation.x = lerp(open0, Math.PI / 2, f); });
  let reach = 0, f = 0, lean = 0;
  const L = m.layer('closeLaptop', {
    fade: 0.3, order: 8,
    pre: (P, w) => { P.a('Hips', 0.15 * lean * w); P.a('Spine', 0.32 * lean * w); P.a('Chest', 0.12 * lean * w, 0.12 * lean * w, 0); P.a('Head', -0.05 * lean * w); P.a('Shoulder.R', 0, 0, 0.1 * lean * w); },
    post: (w) => {
      if (reach <= 0.001) return;
      lap.updateMatrixWorld(true);
      const p = sock.getWorldPosition(_v);
      sock.getWorldQuaternion(_q);
      const palm = _v2.set(0, 0, -1).applyQuaternion(_q), thumb = _v3.set(1, 0, 0).applyQuaternion(_q);
      const hq = handFrame('R', palm, thumb, new Quaternion());
      const pole = m.bones['UpperArm.R'].getWorldPosition(new Vector3()).addScaledVector(left(m.yaw, new Vector3()), -0.45 * s).addScaledVector(UP, -0.3 * s);
      m.reach('R', p, { quat: hq, pole, w: reach * w, qw: reach * w });
    },
  });
  try {
    m.look.action = sock.getWorldPosition(new Vector3());
    let t = 0;
    while (t < T.reach) { t += yield; const x = clamp(t / T.reach, 0, 1); reach = smoother(x); lean = smoother(x); }
    t = 0;
    while (t < T.close) {
      t += yield;
      // slow start, quick middle, soft landing on the base
      f = smoother(clamp(t / T.close, 0, 1));
      setLid(f); opts.onLid?.(f); m._lidF = f;
      m.look.action = sock.getWorldPosition(m.look.action);
    }
    f = 1; setLid(1); opts.onLid?.(1); m._lidF = 1;
    m._emit('laptopClosed', {});
    yield* wait(m, T.rest);
    t = 0;
    while (t < T.back) { t += yield; const x = clamp(t / T.back, 0, 1); reach = 1 - smoother(x); lean = 1 - smoother(x); }
    reach = 0; lean = 0;
  } finally { L.off(0.3); m.look.action = null; }
}

/** standUp — feet under, lean forward, hands push off the thighs, rise over the feet, settle. */
export function* standUp(m, opts = {}) {
  const S = seatState(m), b = m.body, s = m.scale, T = { ...T_DESK.stand, ...opts };
  if (!S) return { already: true };
  m._hold = null;
  m.look.action = null;
  // one foot back under the seat edge to push from
  const back = b.feet.reduce((a, f) => (a && a.pos.distanceTo(S.point) < f.pos.distanceTo(S.point) ? a : f), null);
  const bp = b.stancePoint(back.side, S.yaw).addScaledVector(fwd(S.yaw, _v), -0.06 * s);
  bp.y = m.groundY(bp.x, bp.z, bp.y);
  yield* stepFoot(m, back.side, bp, b.stanceYaw(back.side, S.yaw), 0.4, 0.025);
  // stand target: pelvis over the feet at standing height
  const standHips = b.pos.clone().addScaledVector(UP, GEOM.hipsY * s);
  let t = 0;
  try {
    while (t < T.prep) { t += yield; const x = clamp(t / T.prep, 0, 1); S.lean = smoother(x); }
    m._emit('standing', {});
    t = 0;
    const from = new Vector3();
    m.bones.Hips.getWorldPosition(from);
    S.from.copy(standHips);   // reuse the seat interpolation in reverse: 1 = seat, 0 = standing
    while (t < T.rise) {
      t += yield;
      const x = clamp(t / T.rise, 0, 1);
      S.horiz = 1 - sstep(0, 0.72, x);
      S.sit = 1 - sstep(0.08, 0.95, x);
      S.lean = 1 - sstep(0.35, 1, x);
      S.thigh = 1 - sstep(0.45, 0.95, x);
    }
    S.horiz = 0; S.sit = 0; S.lean = 0; S.thigh = 0;
    t = 0;
    while (t < T.settle) t += yield;
  } finally {
    const L = m.getLayer('seat');
    if (L) { L.keep = false; L.off(0.25); }
    S.restoreScarf();
    m._seat = null;
    m._hold = null;
  }
  yield* settleFeet(m, { yaw: S.yaw });
}
