// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/levels/builder.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Tiny level-authoring DSL → ASCII map rows (see LEGEND in game/tilemap.js).
// Coordinates: x = tile column (0 = left), y = tile row from the BOTTOM (0 = lowest row).
// Besides the ASCII grid the builder collects non-tile data that the level def exports:
//   movers — moving stone platforms (anchored by an 'H' in the grid, see game/entities MovingPlatform)
//   props  — decorative Blender-kit instances placed by game/levelBuilder.js (never collide)
//   lianas — swingable ropes, anchored by an 'L' in the grid (see game/entities/liana.js, docs/LIANA_SPEC.md §6)
//   slabs  — crumbling slabs, the ':' tiles in the grid (see game/entities/slab.js, docs/LEVEL_1_3.md §3)
//   reaches, moorings — river reaches and moored rafts ('D' in the grid), exported as def.river / def.docks (docs/LEVEL_1_4.md §3.3)
//   boss   — the boss spawn ('W' in the grid) and its arena record, exported as def.boss (docs/BOSS_1.md §3.3)
//   seals  — Sun Seals ('@' in the grid) and the blocks they move ('+' = a gate's tiles), def.seals (docs/LEVEL_1_6.md §3.3)
export class LevelBuilder {
  constructor(w, h) {
    this.w = w; this.h = h;
    this.g = Array.from({ length: h }, () => Array(w).fill('.'));
    this.movers = [];
    this.props = [];
    this.lianas = [];
    this.slabs = [];
    this.reaches = [];
    this.moorings = [];
    this.boss = null;
    this.seals = [];
  }
  put(x, y, ch) { if (x >= 0 && x < this.w && y >= 0 && y < this.h) this.g[this.h - 1 - y][x] = ch; return this; }
  get(x, y) { return this.g[this.h - 1 - y]?.[x]; }
  /** solid ground from y=0 up to height (exclusive top = height) */
  ground(x0, x1, height, ch = '#') { for (let x = x0; x <= x1; x++) for (let y = 0; y < height; y++) this.put(x, y, ch); return this; }
  /** solid rectangle */
  rect(x0, y0, x1, y1, ch = '#') { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) this.put(x, y, ch); return this; }
  /** carve empty space */
  clear(x0, y0, x1, y1) { return this.rect(x0, y0, x1, y1, '.'); }
  plank(x0, x1, y) { for (let x = x0; x <= x1; x++) this.put(x, y, '='); return this; }
  coins(x0, x1, y) { for (let x = x0; x <= x1; x++) this.put(x, y, 'o'); return this; }
  /** vertical coin column (every `step` rows) */
  column(x, y0, y1, step = 1) { for (let y = y0; y <= y1; y += step) this.put(x, y, 'o'); return this; }
  /** parabolic coin arc between (x0,y0) and (x1,y0) peaking +h */
  arc(x0, x1, y0, h) { const n = x1 - x0; for (let i = 0; i <= n; i++) { const t = i / n; this.put(x0 + i, Math.round(y0 + Math.sin(t * Math.PI) * h), 'o'); } return this; }
  stairs(x0, y0, steps, dir = 1, ch = '%') { for (let i = 0; i < steps; i++) for (let j = 0; j <= i; j++) this.put(x0 + i * dir, y0 + j, ch); return this; }
  /**
   * Moving stone platform: `w` tiles wide, top surface at `y`, left edge at tile `x`; travels (dx, dy) tiles and
   * back with an eased ping-pong over `period` seconds (`phase` 0..1 offsets the cycle).
   */
  mover(x, y, w, { dx = 0, dy = 0, period = 4, phase = 0 } = {}) {
    this.put(x, y - 1, 'H');
    this.movers.push({ x, y, w, dx, dy, period, phase });
    return this;
  }
  /**
   * Swingable liana hanging from the anchor tile (x, y) (grid 'L'); the rope fills the `len` tiles below it.
   * sway: ° of ambient sway (still rope) · swing/period/phase: driven metronome (° / s / 0..1) · fray: s of load before it snaps
   * · pumpMax: ° a still rope's pumping stops adding at (LIANA.thetaMax when 0: a calm rope keeps every swing like the first)
   * · hint: the teaching bubble this rope carries ('climb' | 'low', src/ui/ui.js bindRopeHint).
   */
  liana(x, y, len, { sway = 3, swing = 0, period = 0, phase = 0, fray = 0, pumpMax = 0, hint = '' } = {}) {
    this.put(x, y, 'L');
    this.lianas.push({ x, y, len, sway, swing, period, phase, fray, ...(pumpMax ? { pumpMax } : null), ...(hint ? { hint } : null) });
    return this;
  }
  /**
   * Crumbling slab (grid ':'): `w` tiles wide (1-4) at row y from tile x. Opts override SLAB: delay (s to the fall),
   * reset (s from the fall to the reform), link (±1: its fall cracks the adjacent slab in that direction, the KETSU wave).
   */
  slab(x, y, w = 2, { delay = 0, reset = 0, link = 0 } = {}) {
    for (let i = 0; i < w; i++) this.put(x + i, y, ':');
    const r = { x, y, w };
    if (delay) r.delay = delay; if (reset) r.reset = reset; if (link) r.link = link;
    this.slabs.push(r);
    return this;
  }
  /** A run of 1-wide slabs x0..x1 on row y (each its own slab), e.g. a domino causeway: slabRun(251, 266, 13, { link: 1 }). */
  slabRun(x0, x1, y, o = {}) { for (let x = x0; x <= x1; x++) this.slab(x, y, 1, o); return this; }
  /**
   * A reach of river: columns x0..x1; `deck` = the row an empty raft's deck rests at (water surface = deck − 0.35);
   * current u (t/s, + = right). kind 'shallow' lays its bed one tile under the deck (she wades), 'deep' four under (the
   * current takes her). ashore: [x, y] = an eddy — a swept Mara is washed to that stone at no cost (teaching water).
   */
  river(x0, x1, deck, { u = 2.5, kind = 'deep', bed = true, ashore = null } = {}) {
    const r = { x0, x1, deck, u, kind };
    if (ashore) r.ashore = ashore;
    this.reaches.push(r);
    if (bed) this.rect(x0, 0, x1, kind === 'shallow' ? deck - 2 : deck - 5);
    return this;
  }
  /** A dock (grid 'D' in the hull row): a moored raft `w` tiles wide (3-6) with its left end at x, on the reach whose
   *  deck is `deck`. It casts off when something lands on it or a raft bumps it; it restocks (RAFT.restock*). */
  dock(x, deck, w = 4, { keep = false } = {}) {
    this.put(x, deck - 1, 'D');
    const d = { x, deck, w };
    if (keep) d.keep = true;          // never breaks up (a raft a beat depends on staying aground)
    this.moorings.push(d);
    return this;
  }
  /** Boss-owned masonry (grid '&' → T.BOSS): solid, drawn and removed / restored by the boss (docs/BOSS_1.md §3.3). */
  bossRect(x0, y0, x1, y1) { return this.rect(x0, y0, x1, y1, '&'); }
  /** The boss spawn (grid 'W', feet at (x + 0.5, y)) and its arena record, exported as def.boss (docs/BOSS_1.md §3.3). */
  warden(x, y, cfg) { this.put(x, y, 'W'); this.boss = { x, y, ...cfg }; return this; }
  /**
   * Sun Seal (grid '@' in the standing cell over its LEFT floor tile; the disc is set in tiles x, x+1 of row y − 1). A pound
   * (or a crumbling slab shattering on it) lights it for `time` s; its blocks answer. blocks: [{ x0, y0, x1, y1, lit,
   * from, delay }] — lit false = a GATE (stone at rest, grid '+', sinks while lit), lit true = a STEP (air at rest, rises
   * while lit); from = the side it slides in from ('down' default, 'up', 'left', 'right'); delay = s after the strike (and
   * after the end) before it moves. Call it after the masonry around the blocks is laid (it writes the '+' tiles).
   */
  seal(x, y, { time = 0, blocks = [] } = {}) {
    this.put(x, y, '@');
    const r = { x, y, blocks: blocks.map((k) => ({ ...k })) };
    if (time) r.time = time;
    for (const k of r.blocks) for (let tx = Math.min(k.x0, k.x1); tx <= Math.max(k.x0, k.x1); tx++) for (let ty = Math.min(k.y0, k.y1); ty <= Math.max(k.y0, k.y1); ty++) this.put(tx, ty, k.lit ? '.' : '+');
    this.seals.push(r);
    return this;
  }
  /** Decorative kit prop (see src/art/assets.js ASSET_NAMES). Keep z ≤ -3 (background) or z ≥ 3 (foreground frame). */
  prop(name, x, y, z, s = 1, ry = 0, extra = {}) { this.props.push({ name, x, y, z, s, ry, ...extra }); return this; }
  toRows() { return this.g.map((r) => r.join('')); }
}
