// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/raft.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// RAFT — the raft on the current (docs/LEVEL_1_4.md §3): the pure part (constants, the river model, the rider test and
// the level contract). No THREE, no entity imports, so Node tools (levelcheck, bots, the mechanics suite's maps) use the
// very numbers the game runs on. The entities are entities/raft.js (Raft, Dock), what is drawn is render/raft.js +
// render/river.js (one batch each for the level).
//
// A river is a row of reaches (def.river, LevelBuilder.river): columns x0..x1, a deck row (an empty raft's deck rests
// there; the water surface is fb under it) and a current u (t/s, + = right). A reach followed at x1 + 1 by a lower one
// ends in a lip (a falls). Water is not a tile: the swept test (Player) and the rafts read this model.
import { P } from './player.js';

export const RAFT = Object.freeze({
  fb: 0.35,             // freeboard: water surface = deck row − fb
  hull: 0.7,            // deck → keel: the hull's collision rows (row deck − 1 at rest)
  K: 49, C: 4.2,        // buoyancy spring on the deck offset z (ω 7, ζ 0.3): one visible overshoot after a dip
  drag: 3.0,            // /s: vx relaxes to the reach's u
  landK: 0.05, landHeavy: 3.0,   // landing dip impulse = landK·min(fallSpeed, 23) + landHeavy·impact
  gpDunk: 9.0,          // t/s: a ground-pound landing's dip impulse (the deck goes ≈ 0.84 under its rest)
  washZ: -0.55,         // a deck lower than this washes the beasts aboard off (only a pound reaches it)
  swept: 1.0,           // Mara's feet this far under the surface of the reach under her: swept
  enemySwept: 0.3,      // an enemy's feet this far under a surface: washed away
  tipTime: 0.5,         // s: TIP, the nose-down tell (still a platform); never scaled
  gAir: 80, maxFall: 23,          // a raft over a lip falls exactly like Mara (P.gravityDown, P.maxFall)
  plungePush: 3,        // t/s: at the lower surface the falling water drives the raft under
  Kplunge: 100, Cplunge: 2.8,     // the dive's spring (stiffer) and extra damping
  surfaceZ: -0.4,       // PLUNGE ends (→ FLOAT) once the deck rises above rest − 0.4 (while rising)
  popWindow: 0.4,       // s: a Jump this long after a pound landing on a raft is the POP (× diff.bufferMul)
  popVel: 22,           // t/s: the POP (non-cuttable, apex hang while held, like Player.spring)
  restockDelay: 1.0, restockDist: 2.5, slideIn: 0.6,   // dock restock: 1 s after its raft moved 2.5 tiles / went over a lip
  strandAfter: 2.0, strandClear: 12,                   // an empty raft aground with Mara ≥ 12 away breaks up after 2 s
  maxRafts: 10,         // cap on DRIFTING rafts (moored ones never count); at the cap a restock breaks up the farthest empty one
  wMin: 3, wMax: 6,
  riderIn: 0.04,        // the rider's AABB must overlap the deck by this much at each end
  riderTol: 0.08,       // rider test tolerance (+ |Δdeck| of this step)
  enemyUp: 0.5, enemyDown: 0.05,  // a beast's feet within [deck − 0.5, deck + 0.05] stands on the deck
});

/** The river of a level: reaches sorted by x0, their lips, and the lookups the sim and the tools use. */
export class River {
  /** reaches = def.river: [{ x0, x1, deck, u, kind: 'shallow'|'deep', ashore?: [x, y] }] */
  constructor(reaches) {
    this.reaches = (reaches || []).map((r, i) => ({ ...r, i })).sort((a, b) => a.x0 - b.x0);
    this.reaches.forEach((r, i) => { r.i = i; });
    this.lips = [];
    for (let i = 0; i + 1 < this.reaches.length; i++) {
      const a = this.reaches[i], b = this.reaches[i + 1];
      if (b.x0 === a.x1 + 1 && b.deck < a.deck) {
        const lip = { x: a.x1 + 1, upper: a, lower: b, drop: a.deck - b.deck };
        a.lip = lip;
        this.lips.push(lip);
      }
    }
  }
  /** The reach with x0 ≤ x < x1 + 1, or null (banks, rock). */
  reachAt(x) {
    for (const r of this.reaches) if (x >= r.x0 && x < r.x1 + 1) return r;
    return null;
  }
  /** Water surface under x (deck − fb), or null. */
  surfaceAt(x) { const r = this.reachAt(x); return r ? r.deck - RAFT.fb : null; }
  /** The next lip at or ahead of x in the current's direction on reach r (null when r has none). */
  lipAhead(r) { return r?.lip ?? null; }
}

/**
 * Mara's swept test (§3.5): the reach under her, when her feet are more than RAFT.swept under its surface; null
 * otherwise. A wading Mara (shallow bed, feet 0.65 under) is never swept.
 */
export function sweptReach(river, p) {
  if (!river || p.liana) return null;
  const r = river.reachAt(p.x);
  if (!r || r.kind === 'shallow') return null;
  return p.y < r.deck - RAFT.fb - RAFT.swept ? r : null;
}

/**
 * The rider test (§3.6, the MovingPlatform test): Mara over the deck (AABB overlap, riderIn in from each end), not
 * rising, her previous feet at or above the old deck − tol and her feet within [deck − 0.7, deck + tol]
 * (tol = riderTol + |Δdeck|). `ox`, `oy` = the raft's left end and deck before this step; raft.x / raft.y after it.
 */
export function riderOn(p, raft, ox, oy) {
  if (!p || p.dead || p.liana) return false;
  const hw = P.width / 2;
  if (!(p.x + hw > ox + RAFT.riderIn && p.x - hw < ox + raft.w - RAFT.riderIn)) return false;
  const tol = RAFT.riderTol + Math.abs(raft.y - oy);
  return p.vy <= 0.01 && p.py >= oy - tol && p.y <= raft.y + tol && p.y >= raft.y - 0.7;
}

/** The landing dip impulse (t/s, downward) for a landing at fallSpeed with Player.onLand's impact (0..1). */
export function landDip(fallSpeed, impact) {
  return RAFT.landK * Math.min(Math.max(0, fallSpeed), RAFT.maxFall) + RAFT.landHeavy * impact;
}

/**
 * The raft level contract (docs/LEVEL_1_4.md §3.3, test R17). `lvl` = parseLevel(def). Returns a list of problems
 * (empty = OK): reaches sorted and disjoint; in every reach column the hull row and the deck row are empty and the bed
 * top is exactly deck − 1 (shallow) or ≤ deck − 4 (deep); a lip drops 3-6 with its first three columns clear of masonry
 * from the lower deck to the upper deck + 2; every dock lies inside one reach at that reach's deck, 3-6 wide, owns its
 * 'D' cell and overlaps no other dock; a Thornback starts on stone or aboard a dock's raft; no coin under deep water;
 * no checkpoint, goal, start or section respawn over a reach.
 */
export function raftContract(lvl) {
  const def = lvl.def, map = lvl.map, out = [];
  const reaches = def.river || [], docks = def.docks || [];
  const solid = (x, y) => map.isSolid(x, y);
  for (let i = 0; i < reaches.length; i++) {
    const r = reaches[i];
    if (!(r.x1 >= r.x0)) out.push(`reach ${r.x0}-${r.x1}: empty`);
    if (i > 0 && r.x0 <= reaches[i - 1].x1) out.push(`reach ${r.x0}-${r.x1}: not sorted / overlaps ${reaches[i - 1].x0}-${reaches[i - 1].x1}`);
    if (r.kind !== 'shallow' && r.kind !== 'deep') out.push(`reach ${r.x0}-${r.x1}: kind '${r.kind}'`);
    if (r.ashore && (r.kind !== 'deep' || !Array.isArray(r.ashore))) out.push(`reach ${r.x0}-${r.x1}: ashore needs a deep reach and [x, y]`);
    for (let x = r.x0; x <= r.x1; x++) {
      if (solid(x, r.deck) || solid(x, r.deck - 1)) { out.push(`reach ${r.x0}-${r.x1}: column ${x} deck / hull row not clear`); break; }
      let top = -1;
      for (let y = r.deck - 2; y >= 0; y--) if (solid(x, y)) { top = y + 1; break; }
      if (r.kind === 'shallow' ? top !== r.deck - 1 : top > r.deck - 4) { out.push(`reach ${r.x0}-${r.x1}: column ${x} bed top ${top} (deck ${r.deck}, ${r.kind})`); break; }
    }
    const n = reaches[i + 1];
    if (n && n.x0 === r.x1 + 1 && n.deck < r.deck) {
      const drop = r.deck - n.deck;
      if (drop < 3 || drop > 6) out.push(`lip at ${n.x0}: drop ${drop} not in 3-6`);
      for (let x = n.x0; x < n.x0 + 3; x++) for (let y = n.deck; y <= r.deck + 2; y++) if (solid(x, y)) { out.push(`lip at ${n.x0}: fall blocked at ${x},${y}`); x = 1e9; break; }
    }
  }
  const inReach = (x, y) => reaches.find((r) => x >= r.x0 && x < r.x1 + 1 && Math.abs(y - r.deck) < 1.5);
  const dockCells = new Set();
  for (const d of docks) {
    if (!(d.w >= RAFT.wMin && d.w <= RAFT.wMax)) out.push(`dock ${d.x},${d.deck}: width ${d.w} not in ${RAFT.wMin}-${RAFT.wMax}`);
    const r = reaches.find((q) => d.x >= q.x0 && d.x + d.w - 1 <= q.x1);
    if (!r) out.push(`dock ${d.x},${d.deck}: not inside one reach`);
    else if (r.deck !== d.deck) out.push(`dock ${d.x},${d.deck}: deck ≠ its reach's deck ${r.deck}`);
    if (!lvl.spawns.some((s) => s.ch === 'D' && s.tx === d.x && s.ty === d.deck - 1)) out.push(`dock ${d.x},${d.deck}: no 'D' at ${d.x},${d.deck - 1}`);
    for (const o of docks) if (o !== d && o.deck === d.deck && o.x < d.x + d.w && d.x < o.x + o.w && docks.indexOf(o) > docks.indexOf(d)) out.push(`dock ${d.x},${d.deck} overlaps dock ${o.x},${o.deck}`);
    dockCells.add(`${d.x},${d.deck - 1}`);
  }
  const onDeck = (sp) => docks.some((d) => sp.ty === d.deck && sp.tx >= d.x && sp.tx < d.x + d.w);
  for (const sp of lvl.spawns) {
    if (sp.ch === 'D' && !dockCells.has(`${sp.tx},${sp.ty}`)) out.push(`'D' at ${sp.tx},${sp.ty} has no def.docks record`);
    if (sp.ch === 'w' && !solid(sp.tx, sp.ty - 1) && !map.isOneWay(sp.tx, sp.ty - 1) && !onDeck(sp)) out.push(`Thornback at ${sp.tx},${sp.ty} starts neither on stone nor aboard a dock's raft`);
    if ((sp.ch === 'n' || sp.ch === 'u') && !solid(sp.tx, sp.ty - 1) && !map.isOneWay(sp.tx, sp.ty - 1) && !onDeck(sp)) out.push(`${sp.ch === 'n' ? 'Bronzehorn' : 'Firebelly'} at ${sp.tx},${sp.ty} starts neither on stone nor aboard a dock's raft`);
    if (sp.ch === 'o') {
      const r = reaches.find((q) => sp.tx >= q.x0 && sp.tx <= q.x1 && q.kind === 'deep');
      if (r && sp.ty < r.deck) out.push(`coin at ${sp.tx},${sp.ty} is under deep water`);
    }
    if ((sp.ch === 'K' || sp.ch === 'G') && inReach(sp.x, sp.y)) out.push(`'${sp.ch}' at ${sp.tx},${sp.ty} stands over a reach`);
  }
  if (inReach(lvl.start.x, lvl.start.y)) out.push(`start ${lvl.start.x},${lvl.start.y} is over a reach`);
  for (const s of def.sections || []) if (s.respawn && inReach(s.respawn.x, s.respawn.y)) out.push(`section ${s.id} respawn ${s.respawn.x},${s.respawn.y} is over a reach`);
  return out;
}
