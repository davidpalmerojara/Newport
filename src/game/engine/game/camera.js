// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/camera.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Side-scrolling platformer camera (3D World / Wonder style framing).
//  • Distance is derived from the aspect ratio: a constant vertical extent in landscape (16:9 and ~19.5:9 phones
//    both see ~10 tiles of height; wider screens just see further ahead), pulled back in narrow/portrait views so
//    at least ~11 tiles stay visible horizontally.
//  • Horizontal look-ahead with hysteresis: the look side only flips after you commit to the new direction, and the
//    offset moves through a speed-capped critically-damped spring, so quick turnarounds never whip the view.
//  • Vertical platform snapping: the frame only re-bases when you land on a new height, or when you leave a comfort
//    band mid-air (falls are tracked quickly). Wall-climbing tracks upward with a small bias so you see the next kick.
//  • Level-bounds clamp (the frustum never shows past the level's side walls / far below the floor).
//  • Trauma shake (trauma² falloff, deterministic noise), frozen framing while the player is dead or her fall is doomed
//    (Player.doomT, def.fallDoom: the camera never chases a hopeless fall into the mist).
//  • Screen bands (setBands): the HUD pills (top) and, on touch layouts, the RUN/JUMP cluster (bottom) are measured by
//    main.js as fractions of the frame height. With a bottom band the frame is biased so the hero's floor sits above the
//    thumbs (feet ≈ band + 9 %) and the view zooms out just enough to keep ~6.3 tiles of clear headroom under the HUD.
//    Desktop (no bottom band) keeps the exact gameplay zoom — enemy dormancy is keyed to halfW, so the bots' sim is
//    unchanged — and only uses the top band to keep the hero's head out from under the pills.
//  • Hanging on a liana (LIANA_SPEC §4.10): the look direction is locked to her facing (backswings never flip it), the
//    frame follows the anchor with 35 % of her swing, and the vertical keeps the swing-bottom feet on the normal feet
//    band, lifting toward the anchor by at most LIANA.camAnchorLift (feet first: long ropes run out of the top edge).
//    Landing reveal (docs/LEVEL_1_2.md §17.1, LIANA_SPEC §4.10 build note): when the floor a launch from this rope lands
//    on (no rope in between) sits below that frame, the frame shows the launch instead — 0.3 under the floor up to her
//    head at the swing apex (and at a top release's flight apex for a near-level floor) — looking down when that fits and
//    pulling back (≤ LIANA.camRevealZoom) when not; a chain launch pre-rolls it for the rope she is flying onto, it holds
//    through the flight and eases out once she stands. A landing already in frame changes nothing.
//  • The lip reveal (docs/LEVEL_1_4.md §3.16, rafts): while she rides a raft whose reach has a lip ≤ 10 tiles ahead, or
//    the raft is tipping / falling / plunging, or she is airborne with the air carry after leaving such a raft, the frame
//    shows from 1 under the lower reach's deck to 0.5 over a full jump's head from the upper deck (span = drop + 7.3),
//    pulling back (the same zoom channel, ≤ LIP_ZOOM) when that does not fit; the look-ahead eases to 0 meanwhile, so
//    the plunge pool sits bottom-centre (between the touch clusters). It eases out once she stands on anything else.
//  • Touch look-ahead of the floor (touchAhead): standing, the next floor change in her look direction moves the frame —
//    a floor 1.2-4.5 below within 8 columns (a step down, the far side of a gap: the 1-5 chase) lowers it until that
//    floor shows over the thumb cluster (≤ 2.4), a ledge 3.5-6.5 above within 11 columns (a cliff with a beast on it)
//    lifts it toward clearing the HUD pills (≤ the room between her feet and the thumbs). Desktop framing is unchanged.
import * as THREE from 'three';
import { LIANA } from './liana.js';
import { P } from './player.js';

const FOV = 33;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2)), HALF_FOV = THREE.MathUtils.degToRad(FOV / 2);
// landing reveal: how far a top release carries her feet above the swing's forward apex (vy ≥ releaseVyMin against
// gravityUp, plus the held-Jump apex hang; 1-2's F1 measures 1.95)
const REVEAL_RISE = (LIANA.releaseVyMin * LIANA.releaseVyMin) / (2 * P.gravityUp) + 0.4;
const V_EXTENT = 10.0;       // visible tiles of height in landscape at the gameplay plane
const H_MIN = 11.5;          // minimum visible tiles of width (narrow / portrait screens pull back)
const DIST_MAX = 38;
const FEET = 0.28;           // minimum feet height in the frame on touch layouts (fraction from the bottom)
const HEAD_CLEAR = 6.3;      // touch: tiles of clear view between the feet and the HUD band
const _look = new THREE.Vector3();
const LIP_AHEAD = 10, LIP_ZOOM = 1.35;
const DOWN_COLS = 8, UP_COLS = 11, DOWN_MAX = 2.4;   // touch: the floor change ahead the frame shows (touchAhead)
const COURT_CLEAR = 0.045;   // the boss court's top edge over the touch band, as a fraction of the frame's height (≈ 38 px at 848)
// the boss's P3 frame (the head resting on a balcony): its pan toward that side (tiles) — toward the west balcony only.
// With the head east, a pan east slid the skill idol over the west balcony (78.5, 23) to the HUD's idol pill (0.3: tangent
// to it), so that frame eases P3_EAST the other way (the idol's halo ≈ 28 px clear of the pill at 924 × 424 @2; she
// stands 0.45 tile further right in the frame, still ≈ 90 px over the RUN button). The brackets leave the head on their
// own (warden.js)
const P3_PAN = 0.3, P3_EAST = -0.15;
const LIP_TOP = 4.2 + P.height + 0.5;   // over the upper deck: a full jump's head + 0.5

export function smoothDamp(cur, target, state, key, smoothTime, maxSpeed, dt) {
  // Unity-style critically damped spring with a speed cap. state[key] holds the velocity.
  if (dt <= 0) return cur;
  const omega = 2 / smoothTime, x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  let change = cur - target;
  const maxChange = maxSpeed * smoothTime;
  change = Math.max(-maxChange, Math.min(maxChange, change));
  const t = cur - change;
  const temp = (state[key] + omega * change) * dt;
  state[key] = (state[key] - omega * temp) * exp;
  let out = t + (change + temp) * exp;
  if ((target - cur > 0) === (out > target)) { out = target; state[key] = (out - target) / dt; }
  return out;
}

export class GameCamera {
  constructor(aspect) {
    this.cam = new THREE.PerspectiveCamera(FOV, aspect, 1.0, 700)   // near 1.0: the camera is ≥ 9 units from anything; 10× depth precision on phones;
    this.focus = new THREE.Vector3();
    this.look = 0; this.lookDir = 1; this.dirHold = 0;
    this.vel = { look: 0, y: 0, zoom: 0 };
    this.zoom = 1; this.zoomT = 1;   // landing-reveal pull-back (hanging only; 1 = the gameplay zoom)
    this.revealY = Infinity;         // landing reveal: the focus y that frames the launch's floor (a cap in the flight after it)
    this.lip = null;                 // the lip reveal's lip (rafts) while it holds
    this.baseY = 0;
    this.trauma = 0;
    this.dist = 16.5;
    this.halfH = 5; this.halfW = 8;
    this.t = 0;
    this.bands = { top: 0, bottom: 0 };
    this.feetF = FEET;
    this.hMin = H_MIN;   // (portfolio) minimum visible width; the page narrows it for portrait phones (src/game/index.js)
    this.lookMul = 1;    // (portfolio) look-ahead scale: the narrow portrait frame looks further ahead (the next jump in view)
    // render interpolation: the pose after the previous and the latest fixed step (update() runs at the sim rate)
    this.pose0 = { p: new THREE.Vector3(), l: new THREE.Vector3(), r: 0 };
    this.pose1 = { p: new THREE.Vector3(), l: new THREE.Vector3(), r: 0 };
    this.manual = false;   // title diorama: the caller drives cam directly
    this.setAspect(aspect);
  }

  /** UI bands as fractions of the frame height: top = HUD pills, bottom = touch controls (0 without touch). */
  setBands({ top = 0, bottom = 0 } = {}) {
    top = Math.max(0, Math.min(0.3, +top || 0)); bottom = Math.max(0, Math.min(0.4, +bottom || 0));
    if (Math.abs(top - this.bands.top) < 1e-3 && Math.abs(bottom - this.bands.bottom) < 1e-3) return false;
    this.bands = { top, bottom };
    this.setAspect(this.cam.aspect);
    return true;
  }

  setAspect(a) {
    this.cam.aspect = a;
    const { top, bottom } = this.bands;
    // touch: the floor sits above the control band; zoom out only as far as the headroom under the HUD needs
    this.feetF = bottom > 0 ? Math.max(FEET, bottom + 0.08) : FEET;
    const vExt = bottom > 0 ? Math.max(V_EXTENT, HEAD_CLEAR / Math.max(0.4, 1 - top - this.feetF)) : V_EXTENT;
    const dV = vExt / (2 * TAN);
    const dH = this.hMin / (2 * TAN * a);
    this.dist0 = Math.min(DIST_MAX, Math.max(dV, dH));
    this.applyZoom();
    this.cam.updateProjectionMatrix();
  }
  /** The frame's distance / extents at the current pull-back (zoom 1 = exactly the gameplay distance). */
  applyZoom() {
    this.dist = this.zoom === 1 ? this.dist0 : this.dist0 * this.zoom;
    this.halfH = TAN * this.dist;
    this.halfW = this.halfH * this.cam.aspect;
  }

  shake(amount) { this.trauma = Math.min(1, this.trauma + amount); }

  snap(p, level) {
    this.revealY = Infinity; this.lip = null;
    if (this.zoom !== 1 || this.zoomT !== 1) { this.zoom = this.zoomT = 1; this.vel.zoom = 0; this.applyZoom(); }
    this.lookDir = p.facing || 1; this.dirHold = 0;
    this.look = this.targetLook(p); this.vel.look = 0; this.vel.y = 0;
    this.baseY = p.y;
    this.focus.set(p.x + this.look, p.y + this.frameOffset(), 0);
    this.update(0, p, level);
  }

  // Desktop: feet ≈ 23 % up the frame (the historical 0.44·halfH; the camera aims 0.6 above its focus, see update()).
  // Touch: feet exactly feetF up the frame (the aim offset is compensated), i.e. just above the RUN/JUMP cluster.
  frameOffset() { return this.bands.bottom > 0 ? this.halfH * (1 - 2 * this.feetF) - 0.6 : this.halfH * 0.44; }

  /** Hanging baseY (LIANA_SPEC §4.10): the swing-bottom feet at grip r, lifted toward the anchor by at most
   *  camAnchorLift (the anchor ≥ 1 under the HUD band). Measured at the gameplay zoom, so a reveal's pull-back never
   *  feeds back into it. */
  feetFirstBase(e, r) {
    const feetBottom = e.y - r - LIANA.handY;                                           // feet at the swing bottom (stable)
    const feetFrac = this.bands.bottom > 0 ? this.feetF : 0.23, topF = Math.max(0.05, this.bands.top);
    const anchorFit = e.y + 1.0 - 2 * TAN * this.dist0 * (1 - topF - feetFrac);          // baseY that puts the anchor ≥ 1 under the HUD band
    return feetBottom + Math.min(Math.max(anchorFit - feetBottom, 0), LIANA.camAnchorLift);
  }
  /** frameOffset() at zoom z (focus y − baseY). */
  frameOffsetAt(z) { const H = TAN * this.dist0 * z; return this.bands.bottom > 0 ? H * (1 - 2 * this.feetF) - 0.6 : H * 0.44; }
  /** World y where the frame's top (side 1) or bottom (side −1) edge meets the gameplay plane for focus y `fy` at zoom
   *  z: the camera sits 2.2 above its focus and aims 0.6 above it, so each edge ray is FOV/2 off that aim. */
  edgeY(fy, z, side) { const d = this.dist0 * z, a = Math.atan2(1.6, d); return fy + 2.2 + side * d * Math.tan(HALF_FOV - side * a); }
  /**
   * Landing reveal (docs/LEVEL_1_2.md §14, build notes): the frame a launch from rope `e` needs — its bottom 0.3 under
   * the floor the launch comes down on (the highest standable top at most 2 above the swing-bottom feet, 5-10 columns
   * past the pivot in her facing d), its top over her head at the swing apex (grip r, amplitude amp) and, when that
   * floor is within 6 of her swing-bottom feet, over her head at a top release's flight apex (the launch arc itself:
   * 1-2's skill idol hangs there). null when another rope hangs 3-10.5 ahead (a chain: the next rope is the target)
   * or there is no floor there.
   */
  revealFor(e, r, amp, d, level, lianas) {
    const map = level?.map;
    if (!map) return null;
    d = d || 1;
    for (const o of lianas ?? []) if (o !== e && !o.snapped && (o.x - e.x) * d >= 3 && (o.x - e.x) * d <= 10.5) return null;
    const feet = e.y - r - LIANA.handY;
    let land = null;
    for (let i = 5; i <= 10; i++) {
      const tx = Math.floor(e.x + d * i);
      for (let ty = Math.min(map.h - 1, Math.floor(feet + 2)); ty >= 0; ty--) {
        if ((map.isSolid(tx, ty) || map.isOneWay(tx, ty)) && !map.isSolid(tx, ty + 1)) { if (land === null || ty + 1 > land) land = ty + 1; break; }
      }
    }
    if (land === null) return null;
    const head = e.y - (r + LIANA.bodyMid) * Math.cos(Math.max(amp, 30 * Math.PI / 180)) + P.height / 2;
    return { land, top: land >= feet - 6 ? head + REVEAL_RISE + 0.8 : head + 0.3 };
  }
  /** Apply a reveal for a rope whose feet-first framing is baseY: when its floor is below that frame, set the focus cap
   *  (revealY) and the pull-back (zoomT) that frame [floor − 0.3, top] — looking down when it fits, pulling back
   *  (≤ LIANA.camRevealZoom) when not, and then keeping her top in view first. */
  applyReveal(rv, baseY) {
    if (!rv || rv.land >= this.edgeY(baseY + this.frameOffsetAt(1), 1, -1)) return;
    const lo = rv.land - 0.3, span = (z) => this.edgeY(0, z, 1) - this.edgeY(0, z, -1);
    let z = 1;
    while (z < LIANA.camRevealZoom && span(z) < rv.top - lo) z = Math.min(LIANA.camRevealZoom, z + 0.01);
    this.zoomT = z;
    this.revealY = span(z) >= rv.top - lo ? lo - this.edgeY(0, z, -1) : rv.top - this.edgeY(0, z, 1);
  }

  /** The lip reveal's lip for her state (see the header), or null. Keeps the held one through the air carry. */
  lipFor(p) {
    const g = p.game, river = g?.river;
    if (!river?.lips.length) return null;
    const r = p.raft;
    if (r) {
      const reach = r.reach;
      if (r.state === 'fall' || r.state === 'plunge') return river.lips.find((l) => l.lower === reach) ?? this.lip;
      const lip = reach?.lip;
      if (lip && (r.state === 'tip' || (lip.x - p.x <= LIP_AHEAD && lip.x - p.x >= -1))) return lip;
      return r.state === 'float' && this.lip && this.lip.lower === reach && r.z < 0 ? this.lip : null;   // (the rebound)
    }
    if (!p.grounded && (p.carryVx || this.lip) && !p.liana) return this.lip;
    return null;
  }
  applyLip(lip) {
    const rv = { land: lip.lower.deck - 0.7, top: lip.upper.deck + LIP_TOP };
    const lo = rv.land - 0.3, span = (z) => this.edgeY(0, z, 1) - this.edgeY(0, z, -1);
    let z = 1;
    while (z < LIP_ZOOM && span(z) < rv.top - lo) z = Math.min(LIP_ZOOM, z + 0.01);
    this.zoomT = z;
    this.revealY = span(z) >= rv.top - lo ? lo - this.edgeY(0, z, -1) : rv.top - this.edgeY(0, z, 1);
  }

  /**
   * The boss arena's frame (docs/BOSS_1.md §8): x centred on the arena when it fits at the zoom cap (2.4 desktop — the
   * 32-tile arena fits from 16:9 down to 4:3, so the gripped tower's crown and both chimneys stay in frame in P3 —, 1.35
   * touch), else following her clamped to its walls; baseY F + 1.9 (P1; 1.6 on desktop), F + 2.4 (P2), F + 2.95 (intro),
   * F + 1 below the balconies in P3
   * (the normal climb logic above them), F − 1 and ×1.1 while the court falls. On touch the court cap in update() binds
   * first while the court stands (its top edge COURT_CLEAR over the RUN / JUMP band: the palm's slam spots and her runway
   * never under a thumb).
   */
  arenaFrame(B, p) {
    const c = B.cfg, x0 = c.door[0], x1 = c.floor[1] + 3, F = B.F, mid = (x0 + x1) / 2;
    const cap = this.bands.bottom > 0 ? 1.35 : 2.4;
    const need = (x1 - x0) / 2 / (TAN * this.dist0 * this.cam.aspect);
    let zoom = Math.min(cap, Math.max(1, need));
    if (B.state === 'trans23') zoom = Math.min(cap * 1.1, zoom * 1.1);
    const halfW = TAN * this.dist0 * zoom * this.cam.aspect, fit = halfW >= (x1 - x0) / 2 - 0.01;
    let x = fit || B.state === 'trans23' ? mid : Math.max(x0 + halfW - 0.5, Math.min(x1 - halfW + 0.5, p.x));
    if (B.phase === 3 && /^(lean|vuln3|hit3|ungrip|unhit3)$/.test(B.state)) x += (B.gside || 1) < 0 ? -P3_PAN : P3_EAST;   // (a little more ledge for her beside a head resting west; the idol clear of the pill)
    // (P1 / P2: the frame sits a tile higher than the gameplay frame would — the court's face is the stage's foot, not
    // its subject; the feet clamp below still keeps her above the touch cluster)
    const up = this.bands.bottom > 0 ? 1.9 : 1.6;
    let baseY = F + up;
    if (B.state === 'intro') baseY = F + 2 + up * 0.5;                        // (looks up at the colossus waking)
    else if (B.state === 'trans23') baseY = F - 1;
    else if (B.phase === 2) baseY = F + 0.5 + up;
    else if (B.phase === 3) {
      if (p.y < F + 7.5) baseY = F + 1;
      else if (p.grounded) baseY = p.y + up;   // (on a balcony: framed a little high, the colossus' near arm below her)
      else baseY = Math.max(F + 1, this.baseY, p.wall || p.wallClimbT < 0.5 ? p.y + 0.9 : p.y - 3.4);
    }
    return { x, baseY, zoom, fit };
  }

  /**
   * Touch only (the thumb cluster under her feet, the HUD pills over her head): the next change of floor ahead in the look
   * direction — a floor 1.2-4.5 BELOW her feet within DOWN_COLS (a step down, the far side of a gap; before any step up)
   * lowers the frame until its top shows 0.3 over the thumb band (at most DOWN_MAX: a full jump's head stays near the
   * frame); a standable top 3.5-6.5 ABOVE her within UP_COLS (a key ledge, a cliff with a beast on it; lower steps on the
   * way do not hide it) lifts it until 1 tile over that top clears the HUD band, at most as far as her feet can go toward
   * the thumbs. The nearer of the two wins. Returns the baseY offset (0: nothing to show).
   */
  touchAhead(p, level) {
    const map = level?.map;
    if (!map || p.raft) return 0;                                   // (on a raft the "floor below" is the river bed)
    const H = this.edgeY(0, this.zoom, 1) - this.edgeY(0, this.zoom, -1), top = Math.max(0.05, this.bands.top), bot = this.bands.bottom;
    const below = (this.feetF - bot) * H - 0.3, above = (1 - top - this.feetF) * H, lift = Math.max(0, (this.feetF - bot - 0.02) * H);
    const d = this.lookDir || 1, fy = p.y, ft = Math.floor(fy + 0.01);
    const topAt = (tx, from, to) => { for (let ty = from; ty >= to; ty--) if ((map.isSolid(tx, ty) || map.isOneWay(tx, ty)) && !map.isSolid(tx, ty + 1) && !map.isSolid(tx, ty + 2)) return ty + 1; return null; };
    // at speed the floor below is looked for further ahead (≤ +6 columns at a run): a moving frame needs the lead time
    const downCols = DOWN_COLS + Math.min(6, Math.floor(Math.abs(p.vx) * 0.6));
    let down = null, stepUp = false;
    for (let i = 1; i <= Math.max(UP_COLS, downCols); i++) {
      const tx = Math.floor(p.x) + d * i;
      if (tx < 0 || tx >= map.w) break;
      const up = topAt(tx, ft + 6, ft + 3);                       // a ledge 3.5-6.5 over her floor (past lower steps too)
      if (up !== null && up - fy >= 3.5) {
        if (down !== null) break;                                 // (the nearer change wins: the floor below comes first)
        return Math.max(0, Math.min(lift, up + 1 - fy - above));
      }
      let wall = true;                                            // a wall taller than any key ledge (not an overhang): stop
      for (let ty = ft; ty <= ft + 6 && wall; ty++) wall = map.isSolid(tx, ty);
      if (wall) break;
      if (stepUp || down !== null || i > downCols) continue;     // (only ledges are looked for past these)
      if (map.isSolid(tx, ft) || map.isSolid(tx, ft + 1)) { stepUp = true; continue; }   // a step up: nothing below to show
      const t = topAt(tx, ft + 2, ft - 5);
      if (t === null) continue;                                   // a gap: its far side may be lower
      if (t > fy + 0.5) { stepUp = true; continue; }
      if (fy - t >= 1.2 && fy - t <= 4.5) down = t;
    }
    return down === null ? 0 : -Math.max(0, Math.min(DOWN_MAX, fy - down - below));
  }

  targetLook(p) {
    const speed = Math.min(1, Math.abs(p.vx) / 10.2);
    const base = Math.min(this.halfW * 0.16 * this.lookMul, 2.2), extra = Math.min(this.halfW * 0.14 * this.lookMul, 2.0);
    return this.lookDir * (base + extra * speed);
  }

  update(dt, p, level) {
    this.t += dt;
    if (!p.dead && !(p.doomT >= 0)) {                   // (dead, or a doomed fall — def.fallDoom: the frame stops)
      let smooth, maxSpeed;
      const arena = p.game?.boss?.arena ? p.game.boss : null;
      if (arena) {
        // ---- boss arena mode (docs/BOSS_1.md §8): fixed rules instead of the gameplay frame
        const a = this.arenaFrame(arena, p);
        this.revealY = Infinity; this.zoomT = a.zoom;
        this.look = smoothDamp(this.look, 0, this.vel, 'look', 0.55, 4.5, dt);
        this.focus.x += (a.x - this.focus.x) * (1 - Math.exp(-(a.fit ? 3 : 8) * dt));
        this.baseY = a.baseY;
        smooth = 0.3; maxSpeed = 18;
      } else if (p.liana) {
        // ---- hanging: follow the anchor (35 % of the swing), look locked to her facing, feet first vertically
        const h = p.liana, e = h.e;
        this.lookDir = h.facing; this.dirHold = 0;
        const base = Math.min(this.halfW * 0.16 * this.lookMul, 2.2), extra = Math.min(this.halfW * 0.14 * this.lookMul, 2.0);
        this.look = smoothDamp(this.look, this.lookDir * (base + extra * 0.6), this.vel, 'look', 0.55, 4.5, dt);
        const tx = e.x + 0.35 * (p.x - e.x) + this.look;
        this.focus.x += (tx - this.focus.x) * (1 - Math.exp(-4 * dt));
        this.baseY = this.feetFirstBase(e, h.r);
        // landing reveal: the floor this rope launches her onto, when it is below the feet-first frame
        this.revealY = Infinity; this.zoomT = 1;
        this.applyReveal(this.revealFor(e, h.r, h.amp, h.facing, level, p.game?.lianas), this.baseY);
        smooth = 0.35; maxSpeed = 18;
      } else {
        // ---- horizontal look-ahead with direction hysteresis
        const moving = Math.abs(p.vx) > 1.2 ? Math.sign(p.vx) : 0;
        if (moving && moving !== this.lookDir) {
          this.dirHold += dt * (Math.abs(p.vx) > 7 ? 2 : 1);
          if (this.dirHold > 0.28) { this.lookDir = moving; this.dirHold = 0; }
        } else this.dirHold = Math.max(0, this.dirHold - dt * 2);
        this.lip = this.lipFor(p);
        // a level mechanic's frame (game.frameHook → { look?: [min, max], x?, baseY?, zoom? }; docs/LEVEL_1_5.md §12: the
        // Sun Disc keeps itself and the road ahead in frame while it chases her, and its whole wheel while she rides it)
        const fh = p.game?.frameHook?.(this, p) ?? null;
        const tl = this.lip ? 0 : fh?.look ? Math.max(fh.look[0], Math.min(fh.look[1], this.targetLook(p))) : this.targetLook(p);   // (the lip reveal centres her)
        this.look = smoothDamp(this.look, tl, this.vel, 'look', this.lip ? 0.4 : 0.55, 4.5, dt);
        const tx = fh?.x ?? p.x + this.look;
        this.focus.x += (tx - this.focus.x) * (1 - Math.exp(-10 * dt));

        // ---- vertical: platform snapping + bands
        const climbing = p.wall || p.wallClimbT < 0.5;
        const ahead = p.grounded && this.bands.bottom > 0 ? this.touchAhead(p, level) : 0;
        if (p.grounded) this.baseY = p.y + ahead;
        else if (climbing) this.baseY = Math.max(this.baseY, p.y + 0.9);                  // upward bias on climbs
        else if (p.y > this.baseY + 3.4) this.baseY = p.y - 3.4;
        else if (p.y < this.baseY - 0.8) this.baseY = p.y + 0.8;
        if (fh?.baseY != null) this.baseY = fh.baseY;
        const falling = !p.grounded && p.vy < -10;
        // (running toward a lower floor on touch: the frame eases down faster, so the drop shows before she gets there)
        smooth = falling ? 0.12 : climbing ? 0.16 : p.grounded ? (ahead < -0.2 && Math.abs(p.vx) > 3 ? 0.15 : 0.28) : 0.4;
        maxSpeed = falling || climbing ? 40 : 18;
        if (this.lip) { this.revealY = Infinity; this.applyLip(this.lip); }              // rafts: the lip reveal
        else if (p.grounded || p.wall || fh?.zoom) { this.zoomT = fh?.zoom ?? 1; this.revealY = Infinity; }   // (a reveal holds through the flight)
        else if (p.lianaCarry && this.revealY === Infinity) {
          // a chain launch: pre-roll the reveal of the rope she is flying onto (she catches it near its top, and a
          // quick release leaves before a frame that starts at the catch could get there)
          let nx = null;
          for (const o of p.game?.lianas ?? []) if (!o.snapped && o !== p.lastLiana && (o.x - p.x) * this.lookDir > 0.5 && (o.x - p.x) * this.lookDir <= 10.5 && (!nx || (o.x - p.x) * this.lookDir < (nx.x - p.x) * this.lookDir)) nx = o;
          if (nx) {
            const rv = this.revealFor(nx, LIANA.rMin, LIANA.thetaEntryMax * Math.PI / 180, this.lookDir, level, p.game.lianas);
            if (rv) rv.top = Math.max(rv.top, p.y + (p.vy > 0 ? (p.vy * p.vy) / (2 * P.gravityUp) + 0.3 : 0) + P.height + 0.3);   // (and this flight's apex)
            this.applyReveal(rv, this.feetFirstBase(nx, LIANA.rMin));
          }
        }
      }
      if (this.revealY < Infinity) smooth = Math.min(smooth, 0.22);                       // (a reveal must be there by the release)
      if (this.zoom !== this.zoomT) {
        this.zoom = smoothDamp(this.zoom, this.zoomT, this.vel, 'zoom', 0.2, 3, dt);
        if (Math.abs(this.zoom - this.zoomT) < 1e-4) { this.zoom = this.zoomT; this.vel.zoom = 0; }
        this.applyZoom();
      }
      // (hanging with a reveal: its frame; in the flight after it: never above it, until she stands)
      const ty = p.liana && this.revealY < Infinity ? this.revealY : Math.min(this.baseY + this.frameOffset(), this.revealY);
      this.focus.y = smoothDamp(this.focus.y, ty, this.vel, 'y', smooth, maxSpeed, dt);
      // never let the player leave the frame vertically
      // (head stays under the HUD band, feet stay above the touch-control band)
      // (a landing reveal only keeps her inside the frustum: the pills fade over her — ui.hudSeeThrough)
      const topF = this.revealY < Infinity ? 0.02 : Math.max(0.05, this.bands.top), botF = Math.max(0.1, this.bands.bottom + 0.02);
      const aim = this.bands.bottom > 0 ? 0.6 : 0;   // (touch: exact screen fractions, see frameOffset)
      const lo = p.y + 1.4 - this.halfH * (1 - 2 * topF);
      let hi = p.y + this.halfH * (1 - 2 * botF) - aim;
      // (the boss court on touch, while it stands: its whole walkway — her runway and the palm's slam spots at its ends —
      // stays ≥ 20 px over the RUN / JUMP cluster: the court's top edge, a little nearer than her plane, sits COURT_CLEAR
      // of the frame's height above the touch band; never so low that her head leaves the frame)
      if (arena && this.bands.bottom > 0 && arena.phase <= 2 && arena.state !== 'trans23') hi = Math.max(lo, Math.min(hi, arena.F + this.halfH * (1 - 2 * (this.bands.bottom + COURT_CLEAR)) - aim));
      if (this.focus.y < lo) { this.focus.y = lo; this.vel.y = Math.max(0, this.vel.y); }
      if (this.focus.y > hi) { this.focus.y = hi; this.vel.y = Math.min(0, this.vel.y); }
    }

    // ---- clamp to the level (gameplay-plane frustum stays inside [0, width] and above the floor)
    if (level) {
      const w = level.width ?? 0;
      const bx = p.game?.boss?.arena && p.game.boss.phase === 3 ? P3_PAN : 0;   // (the boss's P3 frame: its pan may look past the edge)
      const minX = this.halfW - 0.5 - bx, maxX = Math.max(minX, w - this.halfW + 0.5 + bx);
      this.focus.x = THREE.MathUtils.clamp(this.focus.x, minX, maxX);
      const minY = this.halfH - 0.6 - 1.2;              // visible bottom ≈ 1.2 tiles under y=0
      const maxY = Math.max(minY, (level.height ?? 18) + 3 - this.halfH);
      this.focus.y = THREE.MathUtils.clamp(this.focus.y, minY, maxY);
    }

    // ---- trauma shake
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    const s = this.trauma * this.trauma;
    const t = this.t;
    const sx = s * 0.45 * (Math.sin(t * 47.3) * 0.7 + Math.sin(t * 83.1 + 0.7) * 0.3);
    const sy = s * 0.35 * (Math.sin(t * 41.7 + 1.3) * 0.7 + Math.sin(t * 71.9) * 0.3);
    const a = this.pose0, b = this.pose1;
    a.p.copy(b.p); a.l.copy(b.l); a.r = b.r;
    b.p.set(this.focus.x + sx, this.focus.y + 2.2 + sy, this.dist);
    b.l.set(this.focus.x + sx * 0.5, this.focus.y + 0.6 + sy * 0.5, 0);
    b.r = s * 0.012 * Math.sin(t * 37.0);
    if (dt <= 0) { a.p.copy(b.p); a.l.copy(b.l); a.r = b.r; }   // snap / teleport: nothing to blend from
    this.interpolate(1);
  }

  /** Place the camera between the last two sim poses (call once per rendered frame with the loop's alpha). */
  interpolate(alpha) {
    if (this.manual) return;
    const a = this.pose0, b = this.pose1;
    this.cam.position.lerpVectors(a.p, b.p, alpha);
    _look.lerpVectors(a.l, b.l, alpha);
    this.cam.lookAt(_look);
    this.cam.rotation.z += a.r + (b.r - a.r) * alpha;
  }
}
