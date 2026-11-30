// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/entities/liana.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Liana — the swingable rope entity (docs/LIANA_SPEC.md §4.9). Spawned from an 'L' anchor tile (entities/index.js
// spawnExtra) with its params in def.lianas (LevelBuilder.liana). The pure math and every constant live in
// game/liana.js; the hanging player is simulated by Player.stepLiana, this entity owns the rope itself:
//   • still rope: ambient sway (3°, collision follows it) + a residual free swing after she lets go;
//   • driven rope (`swing` > 0): an analytic metronome in game.t (a rider cannot change it, dormancy cannot desync it);
//   • old expedition rope (`fray` > 0): tears while loaded (pauses when unloaded), snaps, and uncoils back from its ring
//     at her first grounded step ≥ restoreAfter after the snap, or at once on respawn. No camera test: the sim never
//     depends on the viewport.
// Sim state is plain numbers + booleans (the bots' generic snapshot/restore covers it); the rider is always game.player
// (`loaded`), never a stored reference.
//
// Everything drawn (the tube with its verlet tail, leaves, glint, bough / knot / ring anchors, fray neck, snap and
// uncoil) is render/liana.js (LIANA_SPEC §7): buildVisual / sync only hand the entity to it.
import { EV } from '../events.js';
import { LIANA, DEG, clamp, naturalPeriod } from '../liana.js';
import { LianaVisual } from '../../render/liana.js';

const TAU = Math.PI * 2;
const EPS = 1e-9;        // fixed-step sums (n·dt) land a hair under round numbers: compare with a tolerance

export class Liana {
  /** cfg = def.lianas[i]: { x, y, len, sway = 3, swing = 0, period = 0, phase = 0, fray = 0, pumpMax? } (anchor tile x, y). */
  constructor(game, cfg) {
    this.game = game; this.cfg = cfg;
    this.isLiana = true; this.dead = false;
    this.id = `${cfg.x},${cfg.y}`;
    this.len = cfg.len;
    this.x = this.px = cfg.x + 0.5; this.y = this.py = cfg.y;      // pivot P: bottom-centre of the anchor tile
    this.sway = (cfg.sway ?? LIANA.swayDefault) * DEG;
    this.driven = (cfg.swing ?? 0) > 0;
    this.A = Math.min(cfg.swing ?? 0, LIANA.swingMax) * DEG;        // driven amplitude (rad)
    this.period = clamp(cfg.period || Math.round(naturalPeriod(cfg.len) / 0.05) * 0.05, LIANA.periodMin, LIANA.periodMax);
    this.W = TAU / this.period;                                     // driven Ω
    this.phase = cfg.phase ?? 0;
    this.fray = (cfg.fray ?? 0) > 0 ? Math.max(LIANA.frayMin, cfg.fray) : 0;
    this.pumpMax = Math.min(cfg.pumpMax || LIANA.thetaMax, LIANA.thetaMax);   // ° pumping adds nothing past this (a calm rope)
    this.seed = ((cfg.x * 0.37 + cfg.y * 0.11) % 1) * TAU;         // per-rope sway offset (anchor tiles are ≥ 0)
    // ---- sim state
    this.thf = 0; this.wf = 0;         // residual free swing of an empty physics rope (length freeLenK·len)
    this.loaded = false;               // Mara hangs on it (game.player.liana.e === this)
    this.frayT = 0; this.frayAcc = 0;  // seconds of load; fray-tick accumulator
    this.snapped = false; this.sinceSnap = 0; this.uncoilT = -1;   // snapped → (grounded, ≥ restoreAfter) → uncoiling → back
    this.held = false;                 // a boss rope (docs/BOSS_1.md §6.1): while held a snapped rope never auto-restores
    this.lastW = 0;                    // apex detection (creak)
    this.th = this.angleAt(game.t); this.pth = this.th; this.om = this.angVelAt(game.t);
    this.dormant = false;
    this.buildVisual();
  }

  /** The hanging player (spec's e.rider); stored as the plain `loaded` flag so bot snapshots can restore it. */
  get rider() { return this.loaded ? this.game.player : null; }
  /** Unloaded rope angle at time t without the residual free swing (driven clock or ambient sway). */
  angleAt(t) { return this.driven ? this.A * Math.sin(TAU * (t / this.period + this.phase)) : this.sway * Math.sin((TAU * t) / LIANA.swayPeriod + this.seed); }
  angVelAt(t) { return this.driven ? this.A * this.W * Math.cos(TAU * (t / this.period + this.phase)) : this.sway * (TAU / LIANA.swayPeriod) * Math.cos((TAU * t) / LIANA.swayPeriod + this.seed); }
  /** Rope angle as of the last step (the player's catch test runs before this entity steps: a deterministic 1-step lag). */
  angleNow() { return this.th; }
  get aabb() { const s = Math.sin(this.th) * this.len; return { x0: Math.min(this.x, this.x + s) - 0.1, x1: Math.max(this.x, this.x + s) + 0.1, y0: this.y - this.len, y1: this.y }; }

  step(dt) {
    const g = this.game, p = g.player, t = g.t;
    this.pth = this.th;
    const cam = g.camera;
    this.dormant = !!cam && Math.abs(this.x - cam.focus.x) > cam.halfW + this.len + 3;
    if (this.loaded) {
      const h = p?.liana;
      if (h && h.e === this) {
        this.th = h.th; this.om = h.w;
        this.creak(h.w, h.amp);
        if (this.fray) this.tear(dt, p);
        return;
      }
      this.loaded = false;                                          // (defensive: the player left without telling us)
    }
    if (this.snapped) {
      this.sinceSnap += dt;
      if (this.uncoilT >= 0) {
        this.uncoilT += dt;
        if (this.uncoilT >= LIANA.restoreUncoil - EPS) { this.snapped = false; this.uncoilT = -1; }
      } else if (!this.held && this.sinceSnap >= LIANA.restoreAfter - EPS && p && p.grounded && !p.dead) {
        // grounded restore (spec §4.9): deterministic on every viewport; a fresh rope uncoils down from the ring
        this.uncoilT = 0; this.frayT = 0; this.frayAcc = 0; this.thf = this.wf = 0;
        g.events.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'restore', id: this.id });
      }
    }
    if (!this.driven && (this.thf !== 0 || this.wf !== 0)) {
      const Lf = LIANA.freeLenK * this.len;
      this.wf += (-(LIANA.g / Lf) * Math.sin(this.thf) - LIANA.freeDamp * this.wf) * dt;
      this.thf += this.wf * dt;
      if (Math.abs(this.thf) < 1e-4 && Math.abs(this.wf) < 1e-3) this.thf = this.wf = 0;   // at rest: nothing left to integrate
    }
    // (dormancy: an empty rope at rest is analytic in game.t, so a dormant rope does no sim work that could desync)
    this.th = this.thf + this.angleAt(t);
    this.om = this.wf + this.angVelAt(t);
    if (this.driven && !this.dormant) this.creak(this.om, this.A);
  }

  /** Fray while loaded (spec §4.9): ticks at 3/s → 12/s over the last 40 %, then the snap (same step). */
  tear(dt, p) {
    const lim = this.fray * (this.game.diff?.frayMul ?? 1);
    this.frayT += dt;
    const k = Math.min(1, this.frayT / lim);
    this.frayAcc += (k < 0.6 ? 3 : 3 + (9 * (k - 0.6)) / 0.4) * dt;
    if (this.frayAcc >= 1) {
      this.frayAcc -= 1;
      const nx = this.x + 0.5 * Math.sin(this.th), ny = this.y - 0.5 * Math.cos(this.th);
      this.game.events.emit(EV.LIANA, { x: nx, y: ny, phase: 'fray', id: this.id, fray01: k, nx, ny });
    }
    if (this.frayT >= lim - EPS) this.snap(p);
  }

  snap(p) {
    this.snapped = true; this.sinceSnap = 0; this.uncoilT = -1; this.loaded = false; this.thf = this.wf = 0;
    this.game.events.emit(EV.LIANA, { x: this.x, y: this.y - 0.5, phase: 'snap', id: this.id, ax: this.x, ay: this.y });
    p?.onLianaSnap?.(this);                                          // no hanging from a dead rope
  }

  /**
   * The boss's rope modes (docs/BOSS_1.md §6.1): 'coiled' (on the sun ring, uncatchable, no event) · 'snapped' (the snap,
   * then held) · 'down' / 'free' (the 0.35 s uncoil starts now). A held rope ignores the grounded auto-restore; reset()
   * still restores it (the Warden re-applies its mode after the respawn resets, Game's EV.RESPAWN ordering).
   */
  setMode(mode) {
    if (mode === 'coiled') {
      if (this.loaded) this.game.player?.onLianaSnap?.(this);
      this.snapped = true; this.held = true; this.sinceSnap = 0; this.uncoilT = -1; this.loaded = false; this.thf = this.wf = 0;
    } else if (mode === 'snapped') {
      if (!this.snapped) this.snap(this.loaded ? this.game.player : null);
      this.held = true;
    } else {
      this.held = false;
      if (this.snapped && this.uncoilT < 0) {
        this.uncoilT = 0; this.frayT = 0; this.frayAcc = 0; this.thf = this.wf = 0;
        this.game.events.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'restore', id: this.id });
      }
    }
  }

  /** Creak at each apex of a driven rope, or of a loaded physics rope swinging wider than 20° (presentation only). */
  creak(w, amp) {
    if (this.lastW && w && Math.sign(w) !== Math.sign(this.lastW) && amp > 20 * DEG && !this.dormant)
      this.game.events.emit(EV.LIANA, { x: this.x, y: this.y, phase: 'creak', id: this.id, amp: amp / DEG });
    this.lastW = w;
  }

  /** The rider let go (launch / drop / hurt / dismount): seed the residual free swing from her swing. */
  onRelease(th, w) {
    this.loaded = false;
    if (this.driven || this.snapped) return;
    this.thf = th - this.angleAt(this.game.t);
    this.wf = 0.6 * w;
  }

  /** Respawn (EV.RESPAWN via Game): fray and snap restored at once, the rope hangs still. */
  reset() {
    this.loaded = false; this.snapped = false; this.sinceSnap = 0; this.uncoilT = -1;
    this.frayT = 0; this.frayAcc = 0; this.thf = this.wf = 0; this.lastW = 0;
    this.th = this.pth = this.angleAt(this.game.t); this.om = this.angVelAt(this.game.t);
  }

  // ---------------------------------------------------------------- visual (render/liana.js)
  buildVisual() {
    this.vis = new LianaVisual(this);
    this.obj = this.vis.obj;
  }

  sync(alpha, t) { this.vis.sync(alpha, t ?? this.game.t); }

  remove() { this.dead = true; this.obj.parent?.remove(this.obj); }
}
