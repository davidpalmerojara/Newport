// Vendored from plataformgame (Mara Vey) — src/game/liana.js @ 9d73d6c, trimmed to the constants and helpers the
// hero rig reads (LIANA, amplitude, vBottom, omegaForAmplitude).
export const DEG = Math.PI / 180;

export const LIANA = Object.freeze({
  // --- body on the rope
  handY: 1.95,          // hands above the feet in the hang pose (visual feet = hands + 1.95·u)
  comOff: 1.0,          // pendulum radius R = r + comOff (body CoM ≈ 1.0 below the hands, arms overhead)
  bodyMid: 1.14,        // AABB centre = hands + 1.14·u → AABB feet = visual feet when upright
  rMin: 1.1,            // highest grip (the head clears the anchor knot)
  tipGrip: 0.1,         // lowest grip = len − 0.1 (just above the tip knot)
  // --- the catch
  grabR: 0.5,           // rope ↔ grip-line distance (0.19 outside her silhouette: generous, not magnetic)
  gripLo: 1.0, gripHi: 2.05,   // grip line: x = Player.x, y ∈ [feet + 1.0, feet + 2.05] (chest → fingertips)
  grabSettle: 0.1,      // s: Jump presses right after a catch are ignored (a masher's second tap never throws her off)
  regrabSame: 0.3,      // s: same-rope re-grab lock after a launch / drop
  regrabHurt: 0.6,      // s: same-rope lock after being knocked off
  // --- the pendulum
  g: 40,                // t/s² pendulum gravity (period 2.2 s for len 4)
  thetaMax: 60,         // ° pumping adds nothing past this amplitude
  thetaEntryMax: 75,    // ° entry momentum is clamped to this amplitude
  pumpA: 13,            // t/s² tangential push with the motion
  pumpStartW: 0.5,      // rad/s: below this a push in either direction starts the swing
  pumpDeadX: 0.2,       // stick dead zone for pumping
  dampPump: 0.1,        // 1/s ω damping while the stick is held
  dampIdle: 0.45,       // 1/s ω damping for the first settleAfter s of neutral stick (a lifted thumb keeps momentum)
  dampSettle: 1.6, settleAfter: 1.2, settleRamp: 0.6,   // then ramps to 1.6 over 0.6 s: a waiting player comes to rest
  // --- climbing
  climbUp: 3.2, slideDown: 5.5,   // t/s along the rope
  climbRunMul: 1.5,     // RUN held climbs ×1.5
  vertMaxX: 0.55,       // Up/Down count only when |axisX| < 0.55 (pumping never climbs; a diagonal Down+Jump launches)
  tipDropHold: 0.18,    // s of Down held at the tip that lets go
  // --- the launch (lianaReleaseVelocity)
  boostVx: 1.2, boostVy: 5.5,     // kick added to the swing velocity
  releaseVyMin: 10.5,   // every launch leaves with vy ≥ 10.5 (a still rope still gives a real hop)
  floorK: 0.55, floorFrom: 0.2, floorTo: 0.5,   // front-half speed floor = 0.55·v_bottom(A), ramped 20 % → 50 % of A
  stickPick: 0.35,      // near either apex (|v_t| < 0.35·v_bottom) a held stick picks the launch direction
  releaseGrace: 0.1,    // s: a late press after the forward apex = the apex launch (× diff.coyoteMul)
  graceMinAmp: 15,      // ° no grace on a nearly still rope (there is no "top")
  snapCoyote: 0.12,     // s after a fray snap in which Jump still launches from the snap state (× diff.coyoteMul)
  // --- other exits
  dropVxMul: 0.5,       // a drop keeps half the horizontal swing speed and no upward speed
  gpLockAfterDrop: 0.15,// s: no ground pound right after a drop (and it always needs a fresh Down press)
  bumpRestitution: 0.35,// swinging into masonry reverses ω at 35 %
  dismountSpeed: 3.0,   // t/s: feet meeting a floor slower than this = step off onto it (else bump)
  dismountGap: 0.5,     // sliding down / holding Down: a floor this close under the feet is stepped onto (§5.4 rule 4)
  // --- the empty rope
  freeLenK: 0.6, freeDamp: 2.2,   // an empty rope swings as a pendulum of 0.6·len (uniform rope), settling in ≈ 1.5 s
  swayDefault: 3,       // ° ambient sway of a still rope (collision follows it)
  swayPeriod: 3.2,      // s
  // --- old expedition ropes (fray) and their return
  frayMin: 0.9,         // s: hard floor on `fray`
  restoreAfter: 1.0,    // s: a snapped rope uncoils back at the first grounded step once this long has passed (and on respawn)
  restoreUncoil: 0.35,  // s: uncoil animation; the rope cannot be caught until it is fully down
  // --- camera / facing
  camAnchorLift: 1.0,   // tiles: while hanging, the most the camera lifts toward the anchor above the feet-first framing
  camRevealZoom: 1.65,  // while hanging: the most the camera pulls back to frame a launch down to its floor (1-2's K3 → terrace)
  facingTau: 1.5, facingFlip: 0.5,   // facing on the rope follows an EMA of the stick (rhythmic pumping averages out)
  // --- driven ropes (metronome)
  swingMax: 60,         // ° clamp on `swing`
  periodMin: 1.4, periodMax: 3.2,   // s clamp on `period`
});

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Swing amplitude (rad) of a pendulum of radius R at angle θ with angular velocity ω (energy form, spec §4.4). */
export function amplitude(th, w, R) {
  const E = 0.5 * (w * R) ** 2 + LIANA.g * R * (1 - Math.cos(th));
  const c = 1 - E / (LIANA.g * R);
  return c <= -1 ? Math.PI : Math.acos(clamp(c, -1, 1));
}
/** Tangential speed at the bottom of a swing of amplitude A (rad). */
export function vBottom(A, R) { return Math.sqrt(2 * LIANA.g * R * (1 - Math.cos(A))); }
/** |ω| at angle θ on a swing of amplitude A (0 past the apex): ½(ωR)² = gR(cos θ − cos A). */
export function omegaForAmplitude(th, A, R) { return Math.sqrt(Math.max(0, (2 * LIANA.g * (Math.cos(th) - Math.cos(A))) / R)); }
