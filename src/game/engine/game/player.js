// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/player.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Mara's platforming controller. Tile units (1 tile = 1 unit), y up, fixed 120 Hz step.
//
// Feel checklist (every number lives in P; tools/qa/mechanics.mjs asserts the important ones):
//  • Variable jump: tap ≈ 2 tiles, full ≈ 4.2, full at run speed ≈ 4.8 (bonus scales with |vx|).
//  • Apex hang (low gravity near the top while Jump is held), heavier fall gravity.
//  • Coyote time (100 ms, also off one-way planks) and jump buffer (130 ms, fires on the landing step).
//    Only the Explorer difficulty preset lengthens them (game.diff.coyoteMul / bufferMul ≥ 1, never shorter).
//  • Walk → run: 0.14 s to walk speed, then a longer 0.22 s build-up to full run (≈ 0.36 s from standstill) so
//    the run is felt as earned momentum (QA: accelRun 26 → 18); runJumpBonus carries the reward.
//  • Ground accel / skid / turnaround curves, analog-aware top speed, crouch (Down: 1.0-tall hitbox, slow walk,
//    momentum slide), drop through one-way planks with Down+Jump (never also jumps).
//  • Wall slide (grab → ramp to slide speed) + wall jump with a brief stick when pushing away, an input lock
//    and a fixed (non-cuttable) height per kick so chimney climbs are rhythmic and reliable.
//  • Ground pound: Down in the air (fires at/after the apex) → brief hang → fast slam → EV.GROUND_POUND;
//    slamming an enemy bounces you high.
//  • Corner correction (head clips a corner → slide past; relic blocks get a much smaller window so edge hits
//    still bump them), ledge assist (feet a sliver below a ledge top → pop up), swept sub-stepped collision.
//  • Stomps: generous from above (wider box, "came from above" test on the previous step), strict from the side
//    (shrunken hurt boxes), hurt knockback with a short control lock + invulnerability.
//  • Lianas (docs/LIANA_SPEC.md §4): auto-catch while airborne, a pendulum swing pumped with the stick, climb / slide,
//    JUMP launches (top of the forward swing = best, 0.1 s late grace), Down+Jump or a Down hold at the tip lets go.
//    The hanging branch (stepLiana) replaces the normal movement; every rope number lives in game/liana.js. None of it
//    runs unless a level has ropes, so P and every non-rope path are unchanged.
//  • Fall doom (def.fallDoom, docs/LEVEL_1_2.md §10.6; off unless the level sets it): a fall that can no longer land on
//    anything is "doomed" — the camera stops, the mist swallows her and the pit death follows 0.3 s later instead of
//    after a second of dead air (on Explorer the Helping Breeze fires at that moment instead).
//  • Rafts (docs/LEVEL_1_4.md §3.7; only in levels with def.river): the raft (entities/raft.js) carries and lands her
//    like a moving platform and sets `raft`; three hooks live here — the air carry (a jump / walk-off from a raft keeps
//    its drift as carryVx until she lands, grabs a wall or a rope, or is hurt), the POP (Jump within popWindow of a pound
//    landing on a raft = a 22 t/s spring) and the swept test (feet 1.0 under a deep reach's surface: die('water'), the
//    Helping Breeze on Explorer, or an eddy's wash ashore). With no river none of it runs.
import { EV } from './events.js';
import { T } from './tilemap.js';
import { LIANA, DEG, amplitude, vBottom, omegaForAmplitude, clampAmp, lianaReleaseVelocity, segSegDist2D } from './liana.js';
import { RAFT, sweptReach } from './raft.js';

export const P = {
  width: 0.62, height: 1.62, crouchHeight: 1.0,
  // horizontal
  walkMax: 6.2, runMax: 10.2, crouchMax: 2.4,
  accelGround: 44, accelRun: 18, decelGround: 38, skidDecel: 64, skidMin: 3.0, turnBoost: 1.6,
  crouchDecel: 13,
  accelAir: 28, accelAirTurn: 40, decelAir: 7,
  // vertical
  gravityUp: 36, gravityHoldApex: 19, gravityCut: 70, gravityDown: 80, maxFall: 23,
  jumpVel: 17.4, runJumpBonus: 1.3, apexThreshold: 2.6,
  coyote: 0.1, buffer: 0.13,
  // walls
  wallSlideMax: 3.6, wallSlideAccel: 22, wallGrabVy: -0.6, wallProbe: 0.08, wallJumpProbe: 0.22,
  wallJumpVx: 8.6, wallJumpVy: 16.4, wallJumpMaxRise: 8, wallLock: 0.15, wallStick: 0.1, wallReturn: 0.3, wallReturnMul: 0.3, wallCoyote: 0.12,
  // ground pound
  gpHang: 0.2, gpSpeed: 28, gpRecover: 0.14, gpRiseMax: 3.0, gpBounce: 17.5,
  // enemies
  stompBounce: 12.5, stompBounceHeld: 17.0, stompLateJump: 0.1,
  // assists
  cornerNudge: 0.34, blockNudge: 0.12, ledgeAssist: 0.3,
  hurtInvuln: 1.6, hurtKnock: 7, hurtLock: 0.3,
};

/** Fall doom (docs/LEVEL_1_2.md §10.6): she is doomed when she is airborne and not hanging, falls faster than `vy`, her
 *  feet are at least `below` under the last safe ground (Game.safeGround), no standable top (solid or plank) lies at or
 *  below her feet in the columns floor(x) ± `cols`, and no unsnapped liana passes within `rope` of her grip line.
 *  die('pit') follows `fade` s later. */
export const FALL_DOOM = Object.freeze({ vy: 8, below: 3, cols: 4, rope: 2, fade: 0.3 });

/** Ground-pound phases (Player.gp). GP_LAND = the slam's landing (a crumbling slab under it skips its crack). */
export const GP_NONE = 0, GP_HANG = 1, GP_SLAM = 2, GP_LAND = 3;
const SUB = 0.3;      // max displacement per collision sub-step (< half the hitbox width → no tunnelling)

export class Player {
  constructor(game, x, y) {
    this.game = game;
    this.x = x; this.y = y;          // feet center
    this.px = x; this.py = y;        // previous (render interpolation)
    this.vx = 0; this.vy = 0;
    this.h = P.height;               // current hitbox height (crouch shrinks it)
    this.facing = 1;
    this.grounded = false; this.onOneWay = false;
    this.sinceGround = 1; this.sincePress = 1;
    this.coyoteT = 0; this.bufferT = 0;          // kept for debugging / HUD (derived from the two timers above)
    this.jumping = false;            // voluntary jump in progress (variable-height cut allowed)
    this.launched = false;           // any launch (jump/wall/spring/bounce): apex hang allowed while held
    this.jumpHeld = false;
    this.wall = 0; this.prevWall = 0; this.wallContact = 0; this.wallStickT = 0; this.wallLockT = 0; this.lastWallJumpDir = 0;
    this.wallSlideT = 0; this.wallClimbT = 9; this.wallEmitted = false; this.wallPushSide = 0; this.wallPushT = 9;
    this.skid = false; this.skidEmitted = false;
    this.crouch = false;
    this.gp = GP_NONE; this.gpT = 0; this.gpQueued = false;
    this.dropT = 0;
    this.bounceT = 9;
    this.invulnT = 0; this.hurtT = 9;
    this.dead = false;
    this.power = 0;                  // 0 = normal, 1 = powered (extra hit)
    this.airT = 0;
    this.lastGroundY = y;
    this.peakY = y;                  // highest point since last grounded / on a wall (landing impact = fall height)
    this.lastImpact = 0.5;           // impact (0..1) of the last landing, for the rig's squash
    this.stepAcc = 0;
    this.onSpring = false;
    // liana (see stepLiana): hanging state, launch carry, same-rope re-grab lock, snap coyote, render tilt
    this.liana = null;               // { e, r, th, w, t, amp, vb, sinceApex, apexDir, idleT, tipDownT, facing, facingEMA, … } while hanging
    this.lianaCarry = false;         // after a rope launch: air top speed = runMax without RUN (cleared on land / wall / catch / hurt)
    this.lastLiana = null; this.lastLianaT = 9; this.lastLianaLock = 0; this.lastLianaNeedExit = false; this.lastLianaExited = true;
    this.gpLockT = 0;                // no ground pound right after a rope drop
    this.snapState = null; this.snapT = 9;                 // fray snap: Jump within snapCoyote still launches from this state
    this.visTh = 0; this.pvisTh = 0; this.visW = 0;        // render swing tilt: θ while hanging, springs back to 0 after
    this.lianaSnapX = 0; this.lianaSnapY = 0; this.lianaCatchT = -9;   // render: ease of the catch snap
    this.lianaLaunchT = 9; this.lianaLaunchTop = false; this.lianaDropT = 9;
    this.doomT = -1;                 // fall doom: s since the fall became hopeless (−1 = not doomed; see FALL_DOOM)
    this.raft = null;                // the raft she rides (set by the raft each step; docs/LEVEL_1_4.md §3.6)
    this.carryVx = 0;                // air carry: the drift of the raft she left (t/s), until she lands / walls / ropes / is hurt
    this.popT = 9;                   // s since a ground-pound landing on a raft (the POP window)
    this._anim = { vx: 0, vy: 0, grounded: true, runSpeed: P.runMax, wall: 0, skid: false, crouch: false, groundPound: 0, glide: false, hurt: false, pose: undefined, landImpact: 0.5,
      swingTh: 0, liana: null, lianaLaunch: null, lianaDrop: -1 };
    this._animLiana = { th: 0, w: 0, vt: 0, r: 0, amp: 0, pump: 0, climb: false, slide: false, fray01: 0, facing: 1, catchT: 0 };
    this._animLaunch = { t: 0, top: false };
  }

  get aabb() { const hw = P.width / 2; return { x0: this.x - hw, x1: this.x + hw, y0: this.y, y1: this.y + this.h }; }
  /** Difficulty-aware leniency windows (read live so Pause → Assist changes apply at once; ×1 on Adventurer). */
  get coyote() { return P.coyote * (this.game.diff?.coyoteMul ?? 1); }
  get buffer() { return P.buffer * (this.game.diff?.bufferMul ?? 1); }
  get groundPounding() { return this.gp !== GP_NONE; }

  step(dt, input) {
    const g = this.game, map = g.map, ev = g.events;
    this.px = this.x; this.py = this.y; this.pvisTh = this.visTh;
    this.frame = (this.frame || 0) + 1;
    if (this.dead) return;
    if (this.invulnT > 0) this.invulnT -= dt;
    this.hurtT += dt; this.bounceT += dt; this.wallClimbT += dt; this.wallPushT += dt;
    if (this.dropT > 0) this.dropT -= dt;
    if (this.gpLockT > 0) this.gpLockT -= dt;
    this.lastLianaT += dt; this.lianaLaunchT += dt; this.lianaDropT += dt;
    this.popT += dt;

    const ax = input.axisX();
    const run = input.held('run');
    const down = input.held('down');
    let jumpPressed = input.pressed('jump');
    const downPressed = input.pressed('down');       // (on a rope the Down edge is consumed: it never queues a pound)
    this.jumpHeld = input.held('jump');
    if (this.liana) { this.stepLiana(dt, input, ax, run, down, jumpPressed); return; }
    if (this.visTh !== 0 || this.visW !== 0) this.settleSwingTilt(dt);
    if (this.snapState) {
      // snap coyote: a Jump just after a fray snap still launches, from the state she had on the rope
      this.snapT += dt;
      if (jumpPressed && this.snapT <= LIANA.snapCoyote * (g.diff?.coyoteMul ?? 1)) { this.launchFromLiana(this.snapState, ax, true); jumpPressed = false; }
      else if (this.snapT > 0.5) this.snapState = null;
    }
    if (jumpPressed) this.sincePress = 0; else this.sincePress += dt;
    const locked = this.hurtT < P.hurtLock;

    let dir = !locked && Math.abs(ax) > 0.2 ? Math.sign(ax) : 0;
    // touch sticks report Down on diagonals: only crouch when the stick is mostly vertical
    const downIntent = down && !locked && (input.lastDevice !== 'touch' || Math.abs(ax) < 0.55);

    // ---------- crouch ----------
    if (this.grounded && downIntent && this.gp === GP_NONE) this.setCrouch(true);
    else if (this.crouch && (!downIntent || !this.grounded) && this.hasHeadroom(P.height)) this.setCrouch(false);

    // ---------- horizontal ----------
    const analog = Math.abs(ax) > 0.2 ? Math.min(1, Math.abs(ax) * 1.25) : 1;
    const maxV = (this.crouch && this.grounded ? P.crouchMax : run || this.lianaCarry ? P.runMax : P.walkMax) * analog;
    this.skid = false;
    if (this.gp !== GP_NONE) {
      this.vx = approach(this.vx, 0, 60 * dt);          // pound is purely vertical
    } else if (this.wallLockT > 0) {
      this.wallLockT -= dt;                             // kick lock: keep the kick's momentum, ignore input
      if (dir !== 0 && dir !== this.lastWallJumpDir) this.facing = dir;
    } else if (this.grounded) {
      if (dir !== 0) {
        if (Math.sign(this.vx) === -dir && Math.abs(this.vx) > P.skidMin && !this.crouch) {
          this.vx += dir * P.skidDecel * dt;            // skid: strong brake, turnaround pops at the end
          this.skid = true;
          if (Math.sign(this.vx) !== -dir) this.vx = dir * P.turnBoost;
          if (!this.skidEmitted) { ev.emit(EV.SKID, { x: this.x, y: this.y, dir }); this.skidEmitted = true; }
        } else if (Math.abs(this.vx) > maxV && Math.sign(this.vx) === dir) {
          // over the cap (released run / entered crouch): bleed off, crouch keeps a longer slide
          this.vx = approach(this.vx, dir * maxV, (this.crouch ? P.crouchDecel : P.decelGround * 0.5) * dt);
          this.skidEmitted = false;
        } else {
          const acc = Math.abs(this.vx) > P.walkMax ? P.accelRun : P.accelGround;
          this.vx = approach(this.vx, dir * maxV, acc * dt);
          this.skidEmitted = false;
        }
        this.facing = dir;
      } else {
        this.vx = approach(this.vx, 0, (this.crouch ? P.crouchDecel : P.decelGround) * dt);
        this.skidEmitted = false;
      }
    } else if (dir !== 0) {
      const reversing = Math.sign(this.vx) === -dir;
      // steering back toward the wall you just kicked off is weak for a moment (no single-wall climbing)
      const k = dir === this.lastWallJumpDir && this.wallClimbT < P.wallLock + P.wallReturn ? P.wallReturnMul : 1;
      if (reversing) this.vx += dir * P.accelAirTurn * k * dt;
      else if (Math.abs(this.vx) < maxV) this.vx = Math.min(Math.abs(this.vx) + P.accelAir * k * dt, maxV) * dir;
      this.facing = dir;
    } else this.vx = approach(this.vx, 0, P.decelAir * dt);
    this.vx = clamp(this.vx, -P.runMax * 1.15, P.runMax * 1.15);

    // ---------- wall contact / slide ----------
    const airborne = !this.grounded;
    this.wallContact = 0;
    if (airborne && this.gp === GP_NONE) {
      // kick-eligible contact: pushing toward a wall, the wall you were just sliding on, or (mid wall-climb chain)
      // the opposite chimney wall even with the stick released
      if (dir !== 0 && this.touchingWall(dir, P.wallJumpProbe)) { this.wallContact = dir; this.wallPushSide = dir; this.wallPushT = 0; }
      else if (this.prevWall && this.touchingWall(this.prevWall, P.wallJumpProbe)) this.wallContact = this.prevWall;
      // "wall coyote": pressing Jump + away a moment after pushing into the wall still kicks
      else if (this.wallPushT < P.wallCoyote && this.touchingWall(this.wallPushSide, P.wallJumpProbe)) this.wallContact = this.wallPushSide;
      else if (this.wallClimbT < 0.8 && this.touchingWall(-this.lastWallJumpDir, P.wallJumpProbe)) this.wallContact = -this.lastWallJumpDir;
    }
    const prevWallState = this.wall;
    this.wall = 0;
    if (airborne && this.gp === GP_NONE && this.vy < 0.5 && !locked) {
      if (dir !== 0 && this.touchingWall(dir, P.wallProbe)) this.wall = dir;
      else if (this.prevWall && this.wallStickT > 0 && this.touchingWall(this.prevWall, P.wallProbe)) this.wall = this.prevWall;
    }
    if (this.wall) {
      if (dir === this.wall) this.wallStickT = P.wallStick;        // pushing in refreshes the stick
      else { this.wallStickT -= dt; if (dir === -this.wall) this.vx = 0; } // pushing away: stay glued briefly
      this.prevWall = this.wall;
      this.lianaCarry = false;
      this.facing = -this.wall;                                    // face out of the wall (kick-ready)
      if (!prevWallState) { this.wallSlideT = 0; if (this.vy < P.wallGrabVy) this.vy = Math.max(this.vy, -1.2); }
      this.wallSlideT += dt;
      if (this.vx * this.wall > 0) this.vx = 0;
      this.moveX(this.wall * (P.wallProbe + 0.01), g.map);          // sit flush against the wall (and let ledge assist catch lips)
    } else { this.wallStickT = 0; this.wallSlideT = 0; if (!this.wallContact) this.prevWall = 0; }
    if (this.wall && downIntent) { this.wall = 0; this.wallStickT = 0; }   // Down lets go of the wall
    if (this.wall && this.vy < 0 && !this.wallEmitted) { ev.emit(EV.WALL_SLIDE, { x: this.x, y: this.y, dir: this.wall, active: true }); this.wallEmitted = true; }
    else if ((!this.wall || this.vy >= 0) && this.wallEmitted) { ev.emit(EV.WALL_SLIDE, { x: this.x, y: this.y, dir: 0, active: false }); this.wallEmitted = false; }

    // ---------- jump / drop / wall kick ----------
    if (this.grounded) { this.sinceGround = 0; this.airT = 0; } else { this.sinceGround += dt; this.airT += dt; }
    // fall-height tracking for the LAND impact (onLand ran above with last step's peak). A wall slide caps the fall
    // speed, so the drop is measured from where she leaves the wall.
    if (this.grounded || this.wall) this.peakY = this.y; else if (this.y > this.peakY) this.peakY = this.y;
    // POP arming: a Jump pressed any time during the pound's hang or slam is kept until the slam lands, so "pound, then
    // mash Jump" pops a raft instead of losing the press to the 130 ms buffer (playtest: the POP read as unintuitive)
    if (jumpPressed && (this.gp === GP_HANG || this.gp === GP_SLAM)) this.popArm = true;
    else if (this.gp === GP_NONE) this.popArm = false;
    const popArmed = this.popArm && this.gp === GP_LAND && this.raft && this.popT <= RAFT.popWindow * (this.game.diff?.bufferMul ?? 1);
    const buffered = this.sincePress <= this.buffer || popArmed;
    if (buffered && !locked && this.gp !== GP_SLAM && this.gp !== GP_HANG) {
      if (this.grounded && downIntent && this.onOneWay && this.standingOnlyOnOneWay()) {
        this.dropThrough();
      } else if (this.sinceGround <= this.coyote && !this.jumping && this.dropT <= 0) {
        this.groundJump();
      } else if (airborne && (this.wall || (this.wallContact && this.vy < P.wallJumpMaxRise))) {
        this.wallJump(this.wall || this.wallContact);
      }
    }
    // late jump press right after a stomp still gives the high bounce
    if (jumpPressed && this.bounceT < P.stompLateJump && this.vy > 0 && this.vy < P.stompBounceHeld) {
      this.vy = P.stompBounceHeld - (P.stompLateJump > 0 ? this.bounceT * P.gravityUp : 0);
      this.jumping = true; this.sincePress = 1;
    }

    // ---------- ground pound ----------
    if (airborne && this.gp === GP_NONE && !locked && this.dropT <= 0 && this.gpLockT <= 0) {
      if (downPressed && !this.wall) this.gpQueued = true;
      if (this.gpQueued && (!down || this.wall)) this.gpQueued = false;
      if (this.gpQueued && this.vy <= P.gpRiseMax && this.airT > 0.05) this.startGroundPound();
    } else if (this.grounded) this.gpQueued = false;

    // ---------- gravity (variable jump) ----------
    let maxFall = P.maxFall;
    if (this.gp === GP_HANG) {
      this.gpT += dt; this.vy = 0;
      if (this.gpT >= P.gpHang) { this.gp = GP_SLAM; this.vy = -P.gpSpeed; }
    } else if (this.gp === GP_SLAM) {
      this.vy = -P.gpSpeed; maxFall = P.gpSpeed;
    } else if (this.gp === GP_LAND) {
      this.gpT += dt; if (this.gpT >= P.gpRecover) this.gp = GP_NONE;
      this.vy -= P.gravityDown * dt;
    } else {
      const hang = this.launched && this.jumpHeld && Math.abs(this.vy) < P.apexThreshold;
      let grav;
      if (this.vy > 0) grav = this.jumping && !this.jumpHeld ? P.gravityCut : hang ? P.gravityHoldApex : P.gravityUp;
      else grav = hang ? P.gravityHoldApex : P.gravityDown;
      this.vy -= grav * dt;
      if (this.wall && this.vy < 0) {
        // grab → ramp up to the slide speed (reads as a brief stick on contact)
        maxFall = P.wallSlideMax;
        if (this.vy < -maxFall) this.vy = approach(this.vy, -maxFall, 90 * dt);
        else this.vy = Math.max(this.vy, P.wallGrabVy - P.wallSlideAccel * this.wallSlideT);
      }
    }
    if (this.vy < -maxFall) this.vy = approach(this.vy, -maxFall, 120 * dt);

    // ---------- integrate + collide (swept, sub-stepped) ----------
    const wasGrounded = this.grounded;
    const fallSpeed = -this.vy;
    const dx = this.vx * dt, dy = this.vy * dt;
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / SUB));
    this.grounded = false; this.onOneWay = false;
    for (let i = 0; i < n; i++) {
      this.moveX(this.vx * dt / n, map);
      this.moveY(this.vy * dt / n, map);
    }

    if (this.grounded && !wasGrounded) this.onLand(fallSpeed);
    // footsteps
    if (this.grounded && Math.abs(this.vx) > 1) {
      this.stepAcc += Math.abs(this.vx) * dt;
      if (this.stepAcc > 1.35) { this.stepAcc = 0; ev.emit(EV.STEP, { x: this.x, y: this.y, speed: Math.abs(this.vx) }); }
    }
    if (this.carryVx) this.applyCarry(dt);                          // the air carry off a raft (before the auto-catch)
    if (!this.grounded && g.lianas?.length) this.tryGrabLiana();   // auto-catch (after integrate + collide, airborne only)
    this.resolveEnemies();
    if (this.overlapsHazard(map)) this.hurt(this.x - this.facing, 'hazard');
    const d = g.diff;
    if (this.doomT >= 0) {                                        // doomed: the mist swallows her, then the pit death
      this.doomT += dt;
      if (this.doomT >= FALL_DOOM.fade - 1e-9 || this.y < -6) this.die('pit');
      return;
    }
    if (g.level?.def?.fallDoom && !this.dead && this.fallIsDoomed()) {
      if (d?.pitRescue && g.startRescue?.(this)) return;          // Explorer: the Helping Breeze fires at doom time
      this.doomT = 0;
      ev.emit(EV.DOOM, { x: this.x, y: this.y, vx: this.vx, vy: this.vy });
      return;
    }
    if (d?.pitRescue && this.y < d.pitRescueY && !this.dead && g.startRescue?.(this)) return;   // Helping Breeze
    if (this.y < -6) this.die('pit');
    if (g.river && !this.dead && g.state === 'play') { const r = sweptReach(g.river, this); if (r) this.swept(r); }
  }

  /** The air carry (§3.7.1): move by the left raft's drift; a wall stops it (her own vx is kept). */
  applyCarry(dt) {
    if (this.grounded || this.wall || this.liana) { this.carryVx = 0; return; }
    const ox = this.x, vx = this.vx, d = this.carryVx * dt;
    this.moveX(d, this.game.map);
    if (Math.abs(this.x - (ox + d)) > 1e-6) { this.carryVx = 0; this.vx = vx; }
  }

  /** Swept by a deep reach (§3.5): an eddy washes her ashore (no cost), Explorer's Breeze sets her on stone, else death. */
  swept(r) {
    const g = this.game;
    if (r.ashore && g.startRescue?.(this, { to: { x: r.ashore[0], y: r.ashore[1] }, free: true })) {
      g.events.emit(EV.RAFT, { x: this.x, y: this.y, w: 0, id: '', phase: 'ashore', toX: r.ashore[0], toY: r.ashore[1] });
      return;
    }
    if (g.diff?.pitRescue && g.startRescue?.(this)) return;
    this.die('water');
  }

  /** Fall doom test (FALL_DOOM, docs/LEVEL_1_2.md §10.6). Deterministic: map + ropes only, never the camera. */
  fallIsDoomed() {
    const g = this.game, map = g.map, D = FALL_DOOM;
    if (this.grounded || this.liana || this.vy >= -D.vy) return false;
    if (this.y > (g.safeGround?.y ?? this.y) - D.below) return false;
    const cx = Math.floor(this.x), top = Math.floor(this.y + 1e-6) - 1;       // tiles whose top is at or below the feet
    for (let tx = cx - D.cols; tx <= cx + D.cols; tx++) {
      if (tx < 0 || tx >= map.w) continue;                                    // (the level's side walls are not floors)
      for (let ty = Math.min(top, map.h - 1); ty >= 0; ty--) {
        if ((map.isSolid(tx, ty) || map.isOneWay(tx, ty)) && !map.isSolid(tx, ty + 1)) return false;
      }
    }
    const gx = this.x, g0 = this.y + LIANA.gripLo, g1 = this.y + LIANA.gripHi;
    for (const e of g.lianas ?? []) {
      if (e.dead || e.snapped || Math.abs(e.x - gx) > e.len + D.rope + 1) continue;
      const th = e.angleNow();
      if (segSegDist2D(e.x, e.y, e.x + e.len * Math.sin(th), e.y - e.len * Math.cos(th), gx, g0, gx, g1) <= D.rope) return false;
    }
    return true;
  }

  onLand(fallSpeed) {
    const ev = this.game.events;
    this.jumping = false; this.launched = false;
    this.lianaCarry = false; this.lastLianaNeedExit = false;   // (landing counts as leaving a rope's grab zone)
    this.lastGroundY = this.y;
    if (this.gp === GP_SLAM) {
      this.gp = GP_LAND; this.gpT = 0;
      ev.emit(EV.GROUND_POUND, { x: this.x, y: this.y, phase: 'land', impact: 1 });
      this.lastImpact = 1;
      ev.emit(EV.LAND, { x: this.x, y: this.y, impact: 1 });
    } else {
      // impact from the height fallen, not the speed: maxFall is reached after ~3.3 tiles, so a speed-based impact
      // saturated on every ordinary jump (ground-pound-class juice on a hop). A full jump now lands at ≈ 0.14, a run
      // jump ≈ 0.26, an 8.5-tile drop at 1 (FEEL_REVIEW G3).
      const impact = clamp((this.peakY - this.y - 3.5) / 5, 0, 1);
      this.lastImpact = impact;
      ev.emit(EV.LAND, { x: this.x, y: this.y, impact, fallSpeed });
    }
    // jump buffer fires on the landing step itself (zero-frame delay)
    if (this.sincePress <= this.buffer && this.gp !== GP_LAND) {
      const downHeld = this.game.input.held('down');
      if (!(downHeld && this.onOneWay && this.standingOnlyOnOneWay())) this.groundJump();
    }
  }

  groundJump() {
    if (this.raft && this.popT <= RAFT.popWindow * (this.game.diff?.bufferMul ?? 1)) {   // the POP (§3.7.2)
      this.popT = 9;
      this.spring(RAFT.popVel, 'pop');
      return;
    }
    const sp = Math.abs(this.vx);
    const bonus = P.runJumpBonus * clamp((sp - 2) / (P.runMax - 2), 0, 1);
    if (this.crouch && this.hasHeadroom(P.height)) this.setCrouch(false);
    this.doJump(P.jumpVel + bonus, 'ground');
  }

  wallJump(wdir) {
    this.vx = -wdir * P.wallJumpVx;
    this.facing = -wdir;
    this.lastWallJumpDir = wdir;
    this.wallLockT = P.wallLock;
    this.wallStickT = 0; this.wall = 0; this.prevWall = 0;
    this.wallClimbT = 0;
    this.doJump(P.wallJumpVy, 'wall');
    this.jumping = false;            // fixed-height kick: releasing Jump does not cut it
  }

  doJump(v, kind) {
    this.vy = v;
    this.jumping = true; this.launched = true;
    this.grounded = false;
    this.sinceGround = 9; this.sincePress = 9;
    this.gp = GP_NONE; this.gpQueued = false;
    this.game.events.emit(EV.JUMP, { x: this.x, y: this.y, kind });
  }

  dropThrough() {
    // Down+Jump on a plank: fall through it, never also jump
    this.y -= 0.02;
    this.vy = Math.min(this.vy, -1.5);
    this.grounded = false; this.onOneWay = false;
    this.sinceGround = 9; this.sincePress = 9;
    this.dropT = 0.22;
    this.jumping = false; this.launched = false;
    if (this.crouch && this.hasHeadroom(P.height)) this.setCrouch(false);
  }

  startGroundPound() {
    this.gp = GP_HANG; this.gpT = 0; this.gpQueued = false;
    this.vx = 0; this.vy = 0;
    this.jumping = false; this.launched = false;
    this.game.events.emit(EV.GROUND_POUND, { x: this.x, y: this.y, phase: 'start' });
  }

  /** Called by the game when an enemy is stomped. */
  bounce() {
    if (this.gp === GP_SLAM || this.gp === GP_HANG) {
      this.gp = GP_NONE;
      this.vy = P.gpBounce;
      this.game.events.emit(EV.GROUND_POUND, { x: this.x, y: this.y, phase: 'bounce' });
    } else {
      const held = this.jumpHeld || this.sincePress <= this.buffer;
      this.vy = held ? P.stompBounceHeld : P.stompBounce;
    }
    this.jumping = true; this.launched = true;
    this.grounded = false;
    this.sinceGround = 9; this.sincePress = 9;
    this.bounceT = 0;
  }

  spring(v = 24, kind = 'spring') {
    this.vy = v; this.jumping = false; this.launched = true; this.grounded = false;
    this.sinceGround = 9; this.gp = GP_NONE; this.gpQueued = false;
    if (kind === 'pop') this.sincePress = 9;                        // (the press is spent)
    if (this.crouch && this.hasHeadroom(P.height)) this.setCrouch(false);
    this.game.events.emit(EV.JUMP, { x: this.x, y: this.y, kind });
  }

  /**
   * Take a hit. Order: invincibility assist → Sunstone absorbs it (unless Veteran one-hit) → a heart (hearts mode)
   * → death. cause = 'enemy' | 'hazard' (thorns); it is reported on EV.HURT / EV.DIE.
   */
  hurt(fromX = this.x - this.facing, cause = 'enemy') {
    if (this.invulnT > 0 || this.dead) return;
    const g = this.game, d = g.diff ?? {};
    if (d.invincible) return;
    if (this.power > 0 && !d.oneHit) { this.power = 0; this.knockback(fromX, cause); return; }
    this.power = 0;
    if (g.stats && g.stats.hearts > 1) { g.loseHeart(); this.knockback(fromX, cause); return; }
    this.die(cause);
  }

  knockback(fromX, cause = 'enemy') {
    if (this.liana) this.leaveLiana('hurt');                  // knocked off the rope (same-rope lock 0.6 s)
    this.lianaCarry = false; this.carryVx = 0;
    this.invulnT = P.hurtInvuln * (this.game.diff?.hurtInvulnMul ?? 1);
    this.hurtT = 0;
    this.gp = GP_NONE; this.gpQueued = false; this.wall = 0; this.wallLockT = 0;
    this.vx = Math.sign(this.x - fromX || -this.facing) * P.hurtKnock;
    this.vy = 9;
    this.jumping = false; this.launched = false;
    this.grounded = false; this.sinceGround = 9;
    this.game.events.emit(EV.HURT, { x: this.x, y: this.y, cause, hearts: this.game.stats?.hearts });
  }

  die(cause) {
    if (this.dead) return;
    if (this.liana) this.leaveLiana('death');
    this.lianaCarry = false; this.lastLiana = null; this.snapState = null; this.visTh = this.pvisTh = this.visW = 0;
    this.carryVx = 0; this.raft = null;
    this.dead = true;
    this.vx = 0; this.vy = 0;
    this.gp = GP_NONE; this.crouch = false; this.h = P.height;
    this.game.events.emit(EV.DIE, { x: this.x, y: this.y, cause });
  }

  /** Reset transient movement state (respawn / QA teleports). */
  resetMotion() {
    if (this.liana) this.leaveLiana('reset');
    this.vx = this.vy = 0; this.gp = GP_NONE; this.gpQueued = false; this.wall = 0; this.prevWall = 0; this.wallLockT = 0; this.wallStickT = 0;
    this.wallClimbT = 9; this.wallPushT = 9; this.lastWallJumpDir = 0;
    this.jumping = this.launched = false; this.sinceGround = 1; this.sincePress = 1; this.dropT = 0; this.hurtT = 9; this.bounceT = 9;
    this.crouch = false; this.h = P.height; this.skid = false; this.peakY = -Infinity;
    this.lianaCarry = false; this.lastLiana = null; this.lastLianaNeedExit = false; this.snapState = null; this.gpLockT = 0;
    this.visTh = this.pvisTh = this.visW = 0;
    this.doomT = -1;
    this.carryVx = 0; this.raft = null; this.popT = 9;
  }

  /** Reusable animation-state object for HeroRig.update (no per-frame allocation). */
  animState(hurt = false, pose = undefined) {
    const a = this._anim;
    a.vx = this.vx; a.vy = this.vy; a.grounded = this.grounded; a.runSpeed = P.runMax;
    a.wall = this.wall && this.vy < 0.5 ? this.wall : 0;
    a.skid = this.skid; a.crouch = this.crouch && this.grounded;
    a.groundPound = this.gp;         // 0 none, 1 hang/spin, 2 slam, 3 impact recovery
    a.glide = false; a.hurt = hurt || this.hurtT < 0.25; a.pose = pose;
    a.landImpact = this.lastImpact;  // 0..1, set on the landing step (HeroRig: squash depth)
    a.swingTh = this.visTh;          // (Game.render overwrites it with the interpolated tilt)
    const h = this.liana;
    if (h) {
      const L = this._animLiana, e = h.e, R = h.r + LIANA.comOff;
      L.th = h.th; L.w = h.w; L.vt = h.w * R; L.r = h.r; L.amp = h.amp; L.pump = h.pump; L.climb = h.climb; L.slide = h.slide;
      L.fray01 = e.fray ? Math.min(1, e.frayT / (e.fray * (this.game.diff?.frayMul ?? 1))) : 0; L.facing = h.facing; L.catchT = h.t;
      a.liana = L;
    } else a.liana = null;
    if (this.lianaLaunchT < 0.35) { this._animLaunch.t = this.lianaLaunchT; this._animLaunch.top = this.lianaLaunchTop; a.lianaLaunch = this._animLaunch; } else a.lianaLaunch = null;
    a.lianaDrop = this.lianaDropT < 0.2 ? this.lianaDropT : -1;
    return a;
  }

  // ---------- liana: catch, hanging step, exits (docs/LIANA_SPEC.md §4.3-4.6) ----------
  /** Auto-catch (after integrate + collide, airborne only): the closest eligible rope within grabR of the grip line. */
  tryGrabLiana() {
    const g = this.game;
    if (this.grounded || this.dead || this.gp !== GP_NONE || this.hurtT < P.hurtLock || g.state !== 'play' || this.doomT >= 0) return false;
    if (this.carryVx) {                                            // the air carry folds into the swing (§3.7.1)
      const c = this.carryVx; this.vx += c; this.carryVx = 0;
      const ok = this.tryGrabLiana();
      if (!ok) { this.vx -= c; this.carryVx = c; }
      return ok;
    }
    const reach = LIANA.grabR * (g.diff?.lianaGrabMul ?? 1);
    const gx = this.x, g0 = this.y + LIANA.gripLo, g1 = this.y + LIANA.gripHi;   // grip line: chest → fingertips
    let best = null, bestD = Infinity;
    for (const e of g.lianas) {
      if (e.dead || Math.abs(e.x - gx) > e.len + 2) continue;
      const th = e.angleNow();                                     // rigid rope P → T = P + len·u(θ)
      const d = segSegDist2D(e.x, e.y, e.x + e.len * Math.sin(th), e.y - e.len * Math.cos(th), gx, g0, gx, g1);
      if (e === this.lastLiana) {
        const blocked = this.lastLianaT < this.lastLianaLock || (this.lastLianaNeedExit && !this.lastLianaExited);
        if (d > reach) this.lastLianaExited = true;
        if (blocked) continue;
      }
      if (e.snapped || d > reach || d >= bestD) continue;
      best = e; bestD = d;
    }
    return best ? this.grabLiana(best) : false;
  }

  grabLiana(e) {
    const g = this.game, ev = g.events;
    const th = e.angleNow(), ux = Math.sin(th), uy = -Math.cos(th);
    // grip = the rope point closest to her hands
    const r = clamp((this.x - e.x) * ux + (this.y + LIANA.handY - e.y) * uy, LIANA.rMin, e.len - LIANA.tipGrip);
    if (!this.bodyFreeAt(e, th, r)) return false;                 // never grab into masonry
    const R = r + LIANA.comOff, vx = this.vx, vy = this.vy;
    // the radial part of her velocity is lost (the catch jolt); entry momentum is capped at thetaEntryMax
    const w = e.driven ? e.angVelAt(g.t) : clampAmp((vx * Math.cos(th) + vy * Math.sin(th)) / R, th, R, LIANA.thetaEntryMax * DEG);
    const amp = e.driven ? e.A : amplitude(th, w, R);
    const facing = Math.abs(vx) > 1 ? Math.sign(vx) : this.facing;
    this.liana = { e, r, th, w, t: 0, amp, vb: e.driven ? e.A * e.W * R : vBottom(amp, R), sinceApex: 9, apexDir: 0, idleT: 0, tipDownT: 0,
      facing, facingEMA: facing, catchV: Math.hypot(vx, vy), pump: 0, climb: false, slide: false, bumpT: 9 };
    // reset every ground / wall / jump state (a Jump pressed before the catch never releases)
    this.grounded = false; this.onOneWay = false; this.sinceGround = 9; this.sincePress = 9;
    this.jumping = false; this.launched = false; this.lianaCarry = false;
    this.gp = GP_NONE; this.gpQueued = false; this.skid = false;
    if (this.wallEmitted) { ev.emit(EV.WALL_SLIDE, { x: this.x, y: this.y, dir: 0, active: false }); this.wallEmitted = false; }
    this.wall = 0; this.prevWall = 0; this.wallContact = 0; this.wallStickT = 0; this.wallLockT = 0; this.lastWallJumpDir = 0; this.wallClimbT = 9;
    this.setCrouch(false);
    this.snapState = null;
    this.facing = facing;
    const ox = this.x, oy = this.y;
    this.placeOnLiana(e, this.liana);
    this.lianaSnapX = ox - this.x; this.lianaSnapY = oy - this.y; this.lianaCatchT = g.t;   // the render eases this jump
    this.setSwingVelocity(this.liana);
    this.visTh = th; this.visW = 0;
    e.loaded = true;
    const hx = e.x + r * ux, hy = e.y + r * uy;
    ev.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'grab', id: e.id, speed01: clamp(this.liana.catchV / 14, 0, 1), hx, hy });
    return true;
  }

  /**
   * Hanging step (replaces the normal movement once the Jump / Down edges are read). Order (spec §4.4): timers →
   * exits → climb / slide → swing → facing → place + collide → velocity → world.
   */
  stepLiana(dt, input, ax, run, down, jumpPressed) {
    const g = this.game, ev = g.events, h = this.liana, e = h.e;
    h.t += dt; h.sinceApex += dt;
    const vertical = Math.abs(ax) < LIANA.vertMaxX;              // Up/Down only when the stick is mostly vertical
    // ---- exits
    if (jumpPressed && h.t >= LIANA.grabSettle) {                // (presses in the first 0.1 s are ignored)
      if (down && vertical) this.dropFromLiana('jump');          // a diagonal down + Jump while pumping is a LAUNCH
      else this.launchFromLiana(h, ax);
      return;
    }
    const atTip = h.r >= e.len - LIANA.tipGrip - 1e-9;
    if (down && vertical && atTip) { h.tipDownT += dt; if (h.tipDownT >= LIANA.tipDropHold - 1e-9) { this.dropFromLiana('tip'); return; } }
    else h.tipDownT = 0;
    // ---- climb / slide (a physics rope keeps its amplitude; angular-momentum conservation turned 30° into a loop)
    const up = input.held('up');
    h.climb = false; h.slide = false;
    if (vertical && up !== down) {
      const r1 = clamp(h.r + (up ? -LIANA.climbUp * (run ? LIANA.climbRunMul : 1) : LIANA.slideDown) * dt, LIANA.rMin, e.len - LIANA.tipGrip);
      if (r1 !== h.r && this.bodyFreeAt(e, h.th, r1)) {
        if (!e.driven) h.w = Math.sign(h.w) * omegaForAmplitude(h.th, amplitude(h.th, h.w, h.r + LIANA.comOff), r1 + LIANA.comOff);
        h.r = r1; h.climb = up; h.slide = !up;
      }
    }
    const climbing = h.climb || h.slide;
    // ---- swing
    const R = h.r + LIANA.comOff, w0 = h.w, th0 = h.th;
    const pump = Math.abs(ax) > LIANA.pumpDeadX && !climbing ? Math.sign(ax) : 0;
    h.pump = pump;
    h.idleT = pump || climbing ? 0 : h.idleT + dt;
    if (e.driven) {                                               // the rope carries her; the stick only drives the pose
      h.th = e.angleAt(g.t); h.w = e.angVelAt(g.t); h.amp = e.A; h.vb = e.A * e.W * R;
    } else {
      const k = Math.min(1, 1.25 * Math.abs(ax));
      const c = pump ? LIANA.dampPump : LIANA.dampIdle + (LIANA.dampSettle - LIANA.dampIdle) * clamp((h.idleT - LIANA.settleAfter) / LIANA.settleRamp, 0, 1);
      let a = -(LIANA.g / R) * Math.sin(h.th) - c * h.w;
      // pushing WITH the motion adds energy (from rest either way); pushing against it does nothing (no brake)
      if (pump && (pump * h.w >= 0 || Math.abs(h.w) < LIANA.pumpStartW) && amplitude(h.th, h.w, R) < (e.pumpMax ?? LIANA.thetaMax) * DEG) a += (LIANA.pumpA * k * pump) / R;
      h.w += a * dt; h.th += h.w * dt;                            // semi-implicit Euler (energy-stable at 120 Hz)
      h.amp = amplitude(h.th, h.w, R); h.vb = vBottom(h.amp, R);
    }
    if (w0 && Math.sign(h.w) !== Math.sign(w0)) { h.apexDir = Math.sign(w0); h.sinceApex = 0; }
    // ---- facing: an EMA of the stick (rhythmic pumping averages out; a sustained push the other way turns her)
    const stickDir = Math.abs(ax) > LIANA.pumpDeadX ? Math.sign(ax) : 0;
    if (stickDir) {
      h.facingEMA += (stickDir - h.facingEMA) * (1 - Math.exp(-dt / LIANA.facingTau));
      if (h.facingEMA * h.facing < -LIANA.facingFlip) h.facing = -h.facing;
    }
    this.facing = h.facing;
    // ---- place + collide (one-way planks are ignored while hanging)
    h.bumpT += dt;
    this.placeOnLiana(e, h);
    const vt = h.w * R;
    if (!this.bodyFree()) {
      const top = this.lianaFloor(0, 0.6);                        // the blocking tile is under her feet?
      if (top !== null && Math.abs(vt) < LIANA.dismountSpeed && this.dismountLiana(top)) return;
      h.th = th0; this.placeOnLiana(e, h);
      if (e.driven) {                                              // a driven rope cannot bounce: a harmless fall (levelcheck flags it)
        this.setSwingVelocity(h);
        this.dropFromLiana('bump', false);
        return;
      }
      h.w = -w0 * LIANA.bumpRestitution;                         // swinging into masonry reverses ω at 35 %
      h.amp = amplitude(h.th, h.w, R); h.vb = vBottom(h.amp, R);
      if (h.bumpT >= 0.25) { h.bumpT = 0; ev.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'bump', id: e.id }); }
    } else if (down && vertical && Math.abs(vt) < LIANA.dismountSpeed) {
      // sliding down (or holding Down) onto a floor closer than dismountGap under the feet: step off onto it
      const top = this.lianaFloor(LIANA.dismountGap, 0);
      if (top !== null && this.dismountLiana(top)) return;
    }
    // ---- velocity for everyone else (camera, rig, scarf, bots, pit logic)
    this.setSwingVelocity(h);
    this.grounded = false;
    this.visTh = h.th; this.visW = 0;
    // ---- world
    this.resolveEnemies();                                        // hanging rule: any contact hurts (knocked off)
    if (this.overlapsHazard(g.map)) this.hurt(this.x - this.facing, 'hazard');
    const d = g.diff;
    if (d?.pitRescue && this.y < d.pitRescueY && !this.dead && g.startRescue?.(this)) return;
    if (this.y < -6) this.die('pit');
  }

  /** Feet / AABB from the hanging state (spec §4.2): centre M = P + (r + bodyMid)·u(θ). */
  placeOnLiana(e, h) {
    const m = h.r + LIANA.bodyMid;
    this.x = e.x + m * Math.sin(h.th);
    this.y = e.y - m * Math.cos(h.th) - P.height / 2;
  }
  setSwingVelocity(h) {
    const m = h.w * (h.r + LIANA.bodyMid);
    this.vx = m * Math.cos(h.th); this.vy = m * Math.sin(h.th);
  }
  /** Would her standing-height body be free of masonry hanging from `e` at angle th, grip r? */
  bodyFreeAt(e, th, r) {
    const m = r + LIANA.bodyMid, cx = e.x + m * Math.sin(th), y = e.y - m * Math.cos(th) - P.height / 2;
    const map = this.game.map, hw = P.width / 2;
    const x0 = Math.floor(cx - hw + 0.001), x1 = Math.floor(cx + hw - 0.001);
    for (let ty = Math.floor(y + 0.001); ty <= Math.floor(y + P.height - 0.001); ty++) for (let tx = x0; tx <= x1; tx++) if (map.isSolid(tx, ty)) return false;
    return true;
  }
  /** Top of a solid floor under the feet: at most `gap` below them, or at most `into` inside the body. null = none. */
  lianaFloor(gap, into) {
    const map = this.game.map, hw = P.width / 2;
    const x0 = Math.floor(this.x - hw + 0.001), x1 = Math.floor(this.x + hw - 0.001);
    for (let ty = Math.floor(this.y + into - 0.001); ty >= Math.floor(this.y - gap); ty--) {
      for (let tx = x0; tx <= x1; tx++) {
        if (!map.isSolid(tx, ty)) continue;
        const top = ty + 1;
        return top - this.y <= into + 1e-9 && this.y - top <= gap + 1e-9 ? top : null;
      }
    }
    return null;
  }

  /** Common exit bookkeeping: the rope gets its free swing, the same-rope lock starts. */
  leaveLiana(reason) {
    const h = this.liana;
    if (!h) return;
    const e = h.e;
    this.liana = null;
    e.loaded = false;
    if (reason !== 'snap') e.onRelease?.(h.th, h.w);
    this.lastLiana = e; this.lastLianaT = 0;
    this.lastLianaLock = reason === 'hurt' ? LIANA.regrabHurt : LIANA.regrabSame;
    this.lastLianaNeedExit = reason === 'drop' || reason === 'dismount'; this.lastLianaExited = false;
    this.peakY = this.y;                                          // a drop's landing impact counts from here
    this.visW = 0;
  }

  /** JUMP off the rope (or from the snap state within the snap coyote): lianaReleaseVelocity, non-cuttable. */
  launchFromLiana(s, ax, fromSnap = false) {
    const g = this.game, ev = g.events, e = s.e;
    const v = lianaReleaseVelocity(s, ax, g.diff?.coyoteMul ?? 1);
    if (fromSnap) this.snapState = null; else this.leaveLiana('launch');
    this.vx = clamp(v.vx, -P.runMax * 1.15, P.runMax * 1.15); this.vy = v.vy;   // (the normal air clamp flattens bottom releases)
    this.grounded = false; this.jumping = false; this.launched = true; this.lianaCarry = true;   // non-cuttable; apex hang while held
    this.sinceGround = 9; this.sincePress = 9; this.peakY = this.y; this.facing = v.d;
    this.gp = GP_NONE; this.gpQueued = false;
    this.lianaLaunchT = 0; this.lianaLaunchTop = v.top;
    ev.emit(EV.JUMP, { x: this.x, y: this.y, kind: 'liana' });
    ev.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'launch', id: e?.id, top: v.top, perfect: v.perfect, speed: Math.hypot(v.vx, v.vy), d: v.d });
  }

  /** Let go without a launch: half the horizontal swing speed, no upward speed; no pound for 0.15 s. */
  dropFromLiana(kind, fromSwing = true) {
    const h = this.liana, e = h.e, vt = h.w * (h.r + LIANA.comOff);
    this.leaveLiana('drop');
    if (fromSwing) { this.vx = vt * Math.cos(h.th) * LIANA.dropVxMul; this.vy = Math.min(vt * Math.sin(h.th), 0); }
    else { this.vx *= LIANA.dropVxMul; this.vy = Math.min(this.vy, 0); }
    this.grounded = false; this.jumping = false; this.launched = false; this.lianaCarry = false;
    this.sincePress = 9; this.gpQueued = false; this.gpLockT = LIANA.gpLockAfterDrop;
    this.lianaDropT = 0;
    this.game.events.emit(EV.LIANA, { x: this.x, y: this.y, phase: kind === 'bump' ? 'bump' : 'drop', id: e.id, kind });
  }

  /** Feet met a floor slowly: step off onto it (stand, LAND). Returns false when there is no room to stand. */
  dismountLiana(top) {
    const h = this.liana, e = h.e, oy = this.y, vx = h.w * (h.r + LIANA.comOff) * Math.cos(h.th);
    this.y = top;
    if (!this.bodyFree()) { this.y = oy; return false; }
    this.leaveLiana('dismount');
    this.vx = vx; this.vy = 0; this.grounded = true; this.onOneWay = false; this.jumping = false; this.launched = false;
    this.sincePress = 9; this.visTh = 0; this.visW = 0;
    this.game.events.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'dismount', id: e.id });
    this.peakY = this.y;
    this.onLand(0);
    return true;
  }

  /** Called by the rope in the step its fray runs out: she falls with the swing's v_t (no boost), snap coyote opens. */
  onLianaSnap(e) {
    const h = this.liana;
    if (!h || h.e !== e) return;
    const vt = h.w * (h.r + LIANA.comOff);
    this.leaveLiana('snap');
    this.snapState = { ...h }; this.snapT = 0;
    this.vx = clamp(vt * Math.cos(h.th), -P.runMax * 1.15, P.runMax * 1.15); this.vy = vt * Math.sin(h.th);
    this.grounded = false; this.jumping = false; this.launched = false; this.lianaCarry = false; this.sinceGround = 9;
  }

  /** Render tilt after leaving a rope: critically damped spring (k 400) back to upright in ≈ 0.2 s. */
  settleSwingTilt(dt) {
    this.visW += (-400 * this.visTh - 40 * this.visW) * dt;
    this.visTh += this.visW * dt;
    if (Math.abs(this.visTh) < 1e-4 && Math.abs(this.visW) < 1e-3) this.visTh = this.visW = 0;
  }

  // ---------- enemies: generous stomps from above, strict side hits ----------
  // ONE set of contact rules for every enemy: the player checks all enemies after moving (resolveEnemies), and each
  // enemy re-checks after IT moves (Enemy.checkPlayer → resolveEnemyContact), so an enemy that moves into a standing
  // player is resolved the same frame. An enemy may override checkPlayer() for special contact rules.
  resolveEnemies() {
    const ents = this.game.entities;
    for (let i = 0; i < ents.length; i++) {
      const e = ents[i];
      if (!e.isEnemy || e.dead || e.deadT >= 0 || this.dead) continue;
      this.resolveEnemyContact(e);
    }
  }

  /** Resolve contact with one enemy. Returns 'stomp' | 'hurt' | null. While hanging on a liana any contact hurts (no stomps). */
  resolveEnemyContact(e) {
    if (this.dead || e.dead || e.deadT >= 0 || e._stompF === this.frame) return null;   // one stomp per enemy per frame
    const hw = P.width / 2;
    const ew = e.w / 2, ex0 = e.x - ew, ex1 = e.x + ew, ey0 = e.y, ey1 = e.y + e.h;
    if (this.x + hw + 0.16 < ex0 || this.x - hw - 0.16 > ex1 || this.y > ey1 + 0.04 || this.y + this.h < ey0) return null;
    // stomp: descending and the feet were in the enemy's upper half (or above) on the previous step
    const descending = this.vy <= 0 || this.gp === GP_SLAM || this.py > this.y;
    const stompLine = ey1 - Math.max(0.3, e.h * 0.5);
    if (!this.liana && e.stompable !== false && descending && this.py >= stompLine && this.y <= ey1 + 0.04) {
      this.y = Math.max(this.y, ey1);             // sit on top: no residual overlap for the enemy's own check
      e._stompF = this.frame;
      this.game.stomp(e, this);
      return 'stomp';
    }
    if (e.harmless) return null;                  // a harmless part (the boss's crown) is stompable but never hurts
    // side / below: shrunken boxes so grazes don't hurt
    if (this.invulnT > 0) return null;
    if (this.x + hw - 0.08 > ex0 + 0.12 && this.x - hw + 0.08 < ex1 - 0.12 && this.y < ey1 - 0.12 && this.y + this.h - 0.1 > ey0) {
      this.hurt(e.x, 'enemy');
      if (!this.dead) this.moveX(e.x + Math.sign(this.x - e.x || 1) * (ew + hw + 0.02) - this.x, this.game.map); // separate
      return 'hurt';
    }
    return null;
  }

  // ---------- collision helpers ----------
  setCrouch(on) {
    if (on === this.crouch) return;
    this.crouch = on;
    this.h = on ? P.crouchHeight : P.height;
  }

  hasHeadroom(height) {
    const map = this.game.map, hw = P.width / 2;
    const x0 = Math.floor(this.x - hw + 0.001), x1 = Math.floor(this.x + hw - 0.001);
    const y0 = Math.floor(this.y + 0.001), y1 = Math.floor(this.y + height - 0.001);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (map.isSolid(tx, ty)) return false;
    return true;
  }

  standingOnlyOnOneWay() {
    const map = this.game.map, hw = P.width / 2;
    const ty = Math.floor(this.y - 0.01);
    const x0 = Math.floor(this.x - hw + 0.001), x1 = Math.floor(this.x + hw - 0.001);
    let any = false;
    for (let tx = x0; tx <= x1; tx++) { if (map.isSolid(tx, ty)) return false; if (map.isOneWay(tx, ty)) any = true; }
    return any;
  }

  touchingWall(dir, probe) {
    if (!dir) return false;
    const hw = P.width / 2;
    const x = dir > 0 ? this.x + hw + probe : this.x - hw - probe;
    const tx = Math.floor(x);
    const y0 = Math.floor(this.y + 0.2), y1 = Math.floor(this.y + this.h - 0.2);
    for (let ty = y0; ty <= y1; ty++) if (this.game.map.isSolid(tx, ty)) return true;
    return false;
  }

  moveX(dx, map) {
    if (dx === 0) return;
    const hw = P.width / 2;
    this.x += dx;
    const tx = Math.floor(dx > 0 ? this.x + hw : this.x - hw);
    const y0 = Math.floor(this.y + 0.001), y1 = Math.floor(this.y + this.h - 0.001);
    let hit = -1, lowOnly = true;
    for (let ty = y0; ty <= y1; ty++) if (map.isSolid(tx, ty)) { if (hit < 0) hit = ty; if (ty !== y0) lowOnly = false; }
    if (hit < 0) return;
    // ledge assist: only the lowest sliver hits a ledge while not rising → pop up onto it
    if (lowOnly && hit === y0 && (y0 + 1 - this.y) <= P.ledgeAssist && this.vy <= 1 && !this.grounded) {
      const oy = this.y; this.y = y0 + 1;
      if (this.hasHeadroom(this.h) && this.hasHeadroomAt(tx, this.y)) { if (this.vy > 0) this.vy = 0; return; }
      this.y = oy;
    }
    this.x = dx > 0 ? tx - hw - 0.0001 : tx + 1 + hw + 0.0001;
    this.vx = 0;
  }

  hasHeadroomAt(tx, yFeet) {
    const map = this.game.map;
    for (let ty = Math.floor(yFeet + 0.001); ty <= Math.floor(yFeet + this.h - 0.001); ty++) if (map.isSolid(tx, ty)) return false;
    return true;
  }

  moveY(dy, map) {
    const hw = P.width / 2;
    const prevY = this.y;
    const x0 = Math.floor(this.x - hw + 0.001), x1 = Math.floor(this.x + hw - 0.001);
    if (dy < 0) {
      this.y += dy;
      const ty = Math.floor(this.y);
      let land = false, oneway = true;
      for (let tx = x0; tx <= x1; tx++) {
        if (map.isSolid(tx, ty)) { land = true; oneway = false; }
        else if (map.isOneWay(tx, ty) && prevY >= ty + 1 - 0.001 && this.dropT <= 0) land = true;
      }
      if (land) { this.y = ty + 1; this.vy = 0; this.grounded = true; this.onOneWay = oneway; }
    } else if (dy > 0) {
      this.y += dy;
      const ty = Math.floor(this.y + this.h);
      const s0 = map.isSolid(x0, ty), s1 = x1 !== x0 && map.isSolid(x1, ty);
      if (!s0 && !s1) return;
      // corner correction: only one column clipped by a small overlap → slide around it (smaller window for relic blocks)
      if (x0 !== x1 && s0 !== s1) {
        const hitTx = s0 ? x0 : x1;
        const overlap = s0 ? (x0 + 1) - (this.x - hw) : (this.x + hw) - x1;
        const nudge = map.get(hitTx, ty) === T.BLOCK ? P.blockNudge : P.cornerNudge;
        if (overlap < nudge) {
          const ox = this.x;
          this.x += s0 ? overlap + 0.001 : -(overlap + 0.001);
          if (this.bodyFree()) return;
          this.x = ox;
        }
      }
      this.y = ty - this.h - 0.0001;
      this.vy = 0;
      // bump exactly one tile: the one under the head's centre, else the clipped one
      const cx = Math.floor(this.x);
      const bumpTx = (cx === x0 && s0) || (cx === x1 && s1) ? cx : s0 ? x0 : x1;
      this.game.onHeadBump?.(bumpTx, ty, this);
    } else {
      // resting: probe ground
      const ty = Math.floor(this.y - 0.01);
      for (let tx = x0; tx <= x1; tx++) {
        if (map.isSolid(tx, ty)) { this.grounded = true; this.onOneWay = false; break; }
        if (map.isOneWay(tx, ty) && Math.abs(this.y - (ty + 1)) < 0.01 && this.dropT <= 0) { this.grounded = true; this.onOneWay = true; }
      }
    }
  }

  bodyFree() {
    const map = this.game.map, hw = P.width / 2;
    const x0 = Math.floor(this.x - hw + 0.001), x1 = Math.floor(this.x + hw - 0.001);
    const y0 = Math.floor(this.y + 0.001), y1 = Math.floor(this.y + this.h - 0.001);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (map.isSolid(tx, ty)) return false;
    return true;
  }

  overlapsHazard(map) {
    const hw = P.width / 2;
    for (let ty = Math.floor(this.y + 0.05); ty <= Math.floor(this.y + this.h - 0.05); ty++)
      for (let tx = Math.floor(this.x - hw + 0.1); tx <= Math.floor(this.x + hw - 0.1); tx++)
        if (map.isHazard(tx, ty)) return true;
    return false;
  }
}

export function approach(v, target, delta) { return v < target ? Math.min(v + delta, target) : Math.max(v - delta, target); }
export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
