// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/tilemap.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Tile grid + ASCII level parser. World units: 1 tile = 1 unit, x right, y up, tile (tx,ty) spans
// [tx, tx+1] × [ty, ty+1]. Level rows are authored top→bottom; row index 0 is the TOP of the map.

export const T = {
  EMPTY: 0,
  SOLID: 1,     // '#' temple masonry (moss cap when exposed)
  ONEWAY: 2,    // '=' wooden plank / vine bridge (jump up through, land on top)
  BLOCK: 3,     // relic block (solid; entity handles bumps)
  SPIKE: 4,     // 'x' thorn bramble (hurts)
  STONE: 5,     // '%' carved stone block (solid, rendered as individual blocks)
  CRUMBLE: 6,   // ':' crumbling slab (solid while intact; the CrumbleSlab entity empties / restores its tiles)
  BOSS: 7,      // '&' boss masonry (solid; not meshed by the terrain: the boss draws, removes and restores it, docs/BOSS_1.md §3.3)
};

/** Legend for the ASCII level format (documented for level designers). */
export const LEGEND = {
  '.': 'empty', ' ': 'empty',
  '#': 'solid masonry', '%': 'carved stone block', '=': 'one-way plank', 'x': 'thorns (hazard)',
  'S': 'player start', 'G': 'goal idol (level end)', 'K': 'checkpoint totem',
  'o': 'gold coin', 'J': 'jade idol (3 per level)', 'B': 'relic block (coin)', 'P': 'relic block (power-up)', 'M': 'relic block (multi-coin)',
  'w': 'walker enemy (Thornback boar)', 'f': 'flyer enemy (Stingwing wasp)', 'c': 'charger enemy (Stone guardian)',
  '^': 'spring pad', 'v': 'hanging vine (deco)', 'r': 'ruin pillar (deco, background)', 'p': 'palm (deco)',
  'H': 'moving stone platform anchor (params in def.movers, see LevelBuilder.mover)',
  'L': 'liana anchor (params in def.lianas, see LevelBuilder.liana)',
  'A': 'glowing up-arrow glyph (sign)', '>': 'glowing right-arrow glyph (sign)',
  ':': 'crumbling slab (params in def.slabs, see LevelBuilder.slab)',
  'D': 'dock: moored raft (params in def.docks, see LevelBuilder.dock)',
  'V': 'glowing down-arrow glyph (sign: ground pound)',
  '&': 'boss masonry (collapses / restores with the boss, see def.boss)',
  'W': 'boss spawn: the Sun Warden (feet at x + 0.5, y; params in def.boss, see LevelBuilder.warden)',
  'Q': 'the Sun Disc at its first station (params in def.chase, see game/sunDisc.js; its cracked masonry is \'&\')',
  '@': 'Sun Seal: pound it (params in def.seals, see LevelBuilder.seal); the disc is set in the two floor tiles under it',
  '+': 'Sun Seal gate tile (stone at rest, sinks while its seal is lit; written T.STONE by the seal at load)',
  '*': 'the jade relic on its altar (the secret level\'s reward; its words in def.relic, see entities/jadeRelic.js)',
  'n': 'Bronzehorn beetle (armoured: only a ground pound beats it; params in def.enemyParams, docs/ENEMIES_W1.md)',
  'u': 'Firebelly frog (it jumps when you jump; params in def.enemyParams, docs/ENEMIES_W1.md)',
};

export class TileMap {
  constructor(w, h) {
    this.w = w; this.h = h;
    this.t = new Uint8Array(w * h);
  }
  inBounds(tx, ty) { return tx >= 0 && ty >= 0 && tx < this.w && ty < this.h; }
  get(tx, ty) {
    if (tx < 0 || tx >= this.w) return T.SOLID; // level sides are walls
    if (ty < 0 || ty >= this.h) return T.EMPTY; // open sky / bottomless pit
    return this.t[ty * this.w + tx];
  }
  // rev: bumped on every tile change (a cache key for the slab hold rule; a bot's snapshot restore writes t directly and
  // leaves rev alone, which only ever invalidates such a cache)
  set(tx, ty, v) { if (this.inBounds(tx, ty)) { const i = ty * this.w + tx; if (this.t[i] !== v) { this.t[i] = v; this.rev = (this.rev || 0) + 1; } } }
  isSolid(tx, ty) { const v = this.get(tx, ty); return v === T.SOLID || v === T.BLOCK || v === T.STONE || v === T.CRUMBLE || v === T.BOSS; }
  /** An intact crumbling slab tile (solid too: every collision path treats it as masonry). */
  isCrumble(tx, ty) { return this.get(tx, ty) === T.CRUMBLE; }
  isOneWay(tx, ty) { return this.get(tx, ty) === T.ONEWAY; }
  isHazard(tx, ty) { return this.get(tx, ty) === T.SPIKE; }
}

/**
 * @param {{id:string,name:string,map:string[],time?:number}} def
 * @returns {{map:TileMap, spawns:Array<{ch:string,x:number,y:number,tx:number,ty:number}>, start:{x:number,y:number}, width:number, height:number, def:object}}
 */
export function parseLevel(def) {
  const rows = def.map;
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const map = new TileMap(w, h);
  const spawns = [];
  let start = { x: 2.5, y: 2 };
  for (let r = 0; r < h; r++) {
    const row = rows[r];
    const ty = h - 1 - r;
    for (let tx = 0; tx < w; tx++) {
      const ch = row[tx] ?? '.';
      switch (ch) {
        case '#': map.set(tx, ty, T.SOLID); break;
        case '%': map.set(tx, ty, T.STONE); break;
        case '=': map.set(tx, ty, T.ONEWAY); break;
        case 'x': map.set(tx, ty, T.SPIKE); break;
        case '&': map.set(tx, ty, T.BOSS); break;
        case ':': map.set(tx, ty, T.CRUMBLE); spawns.push({ ch, x: tx + 0.5, y: ty, tx, ty }); break;
        case 'B': case 'P': case 'M':
          map.set(tx, ty, T.BLOCK);
          spawns.push({ ch, x: tx + 0.5, y: ty, tx, ty });
          break;
        case 'S': start = { x: tx + 0.5, y: ty }; break;
        case '.': case ' ': break;
        default: spawns.push({ ch, x: tx + 0.5, y: ty, tx, ty });
      }
    }
  }
  // Jade Idols are numbered left → right (HUD slots fill in the order the level presents them)
  const idolSlots = [];
  spawns.forEach((sp, i) => { if (sp.ch === 'J') idolSlots.push(i); });
  const idols = idolSlots.map((i) => spawns[i]).sort((a, b) => a.tx - b.tx || b.ty - a.ty);
  idolSlots.forEach((slot, k) => { spawns[slot] = idols[k]; });
  return { map, spawns, start, width: w, height: h, def };
}

/** Greedy rectangle decomposition of solid masonry for terrain meshing. */
export function solidRects(map, tile = T.SOLID) {
  const seen = new Uint8Array(map.w * map.h);
  const rects = [];
  const ok = (x, y) => map.inBounds(x, y) && map.t[y * map.w + x] === tile && !seen[y * map.w + x];
  for (let y = map.h - 1; y >= 0; y--) {
    for (let x = 0; x < map.w; x++) {
      if (!ok(x, y)) continue;
      let w = 1;
      while (ok(x + w, y)) w++;
      let h = 1;
      outer: while (y - h >= 0) {
        for (let i = 0; i < w; i++) if (!ok(x + i, y - h)) break outer;
        h++;
      }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) seen[(y - j) * map.w + x + i] = 1;
      // rect spans tiles x..x+w-1, rows y-h+1..y  → world [x, x+w] × [y-h+1, y+1]
      const topExposed = [...Array(w)].some((_, i) => !map.isSolid(x + i, y + 1));
      rects.push({ x0: x, x1: x + w, yBottom: y - h + 1, yTop: y + 1, topExposed });
    }
  }
  return rects;
}
