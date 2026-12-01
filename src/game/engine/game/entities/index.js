// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/entities/index.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Trimmed: only Entity, Coin, Checkpoint, Goal, MovingPlatform, GlyphSign and the Liana spawn are kept (no enemies, blocks,
// slabs, rafts, seals, boss).
import * as THREE from 'three';
import { stoneEntityMaterial } from '../../render/env/propGrade.js';
import { PALETTE } from '../../art/palette.js';
import { toonMaterial, addOutlines } from '../../render/materials.js';
import { CoinBatch } from '../../actors/props.js';
import { createCheckpointTotem, createSunTotem, SUN_TOTEM } from '../../actors/totems.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { P as PP } from '../player.js';
import { Liana } from './liana.js';

const overlap = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

export class Entity {
  constructor(game, x, y) { this.game = game; this.x = x; this.y = y; this.px = x; this.py = y; this.dead = false; this.obj = new THREE.Group(); this.w = 0.8; this.h = 0.8; }
  get aabb() { return { x0: this.x - this.w / 2, x1: this.x + this.w / 2, y0: this.y, y1: this.y + this.h }; }
  step() {}
  sync(alpha) { this.obj.position.set(THREE.MathUtils.lerp(this.px, this.x, alpha), THREE.MathUtils.lerp(this.py, this.y, alpha), 0); }
  remove() { this.dead = true; this.obj.parent?.remove(this.obj); }
}

// ---------------- Collectibles ----------------
// Coins are drawn by ONE instanced CoinBatch per level (actors/props.js): the entity keeps an empty obj (so tools
// that snapshot scene membership keep working) and hands its pose to the batch every frame.
// (art pass r3, critic l5s-c2: "coins clutter the upper third, edge-on coins read as thin gold slivers"): on the causeway
// and in the vault the coins are drawn at 0.85 with a heavier ink hull, so they read edge-on (their pickup box is the
// entity's, unchanged)
const COIN_LOOK = { causeway: { scale: 0.85, ink: 0.022 }, sanctum: { scale: 0.85, ink: 0.022 } };
function coinBatch(game) {
  if (game.coinBatch) return game.coinBatch;
  const b = new CoinBatch({ shadows: game.R?.tierName !== 'low' });
  const look = COIN_LOOK[game.level?.def?.biome];
  if (look) { b.scale = look.scale; b.hull.material.uniforms.uThickness.value = look.ink; }
  game.coinBatch = b;
  game.scene.add(b.group);
  const upd = () => { const c = game.camera, x = c.cam.position.x, hw = (c.halfW || 9) + 2; b.update(x - hw, x + hw); };
  if (game.updaters) game.updaters.push(upd); else b.update();
  return b;
}
export class Coin extends Entity {
  constructor(game, s) {
    super(game, s.x, s.y + 0.2); this.w = 0.6; this.h = 0.7;
    this.popT = -1; this.t = 0;
    this.phase = (s.x * 0.37 + s.y * 0.61) % 6.283;   // deterministic bob/spin offset (stable screenshots)
    this.transient = !!s.transient;                   // block pop-coins leave the batch once gone
    coinBatch(game).add(this);
  }
  /** world pose for the batch (called after sync) */
  pose(o) {
    const t = this.t, p = this.obj.position;
    o.x = p.x; o.z = 0; o.s = 0.9;
    o.y = p.y + 0.35 + Math.sin(t * 2.5 + this.phase) * 0.054;
    o.rot = this.popT >= 0 ? t * 25 : t * 3.2 + this.phase;
    return o;
  }
  step(dt) {
    if (this.popT >= 0) { this.popT += dt; this.y += dt * 9 * (1 - this.popT * 2.5); if (this.popT > 0.38) this.remove(); return; }
    if (overlap(this.aabb, this.game.player.aabb)) this.collect();
  }
  collect() { this.game.collectCoin(this.x, this.y + 0.35); this.remove(); }
  pop() { this.popT = 0; }
  sync(alpha, t) { super.sync(alpha); this.t = t; }
}


// ---------------- Checkpoint totem ----------------
export class Checkpoint extends Entity {
  constructor(game, s) {
    super(game, s.x, s.y); this.w = 1; this.h = 2.4; this.active = false; this.actK = 0; this.actT = 0;
    // stone post + brazier (the CHECKPOINT fire FX lights at +2.45) + a banner flying above head height; it stands
    // just behind the gameplay plane so a respawning hero is drawn in front of it (actors/totems.js)
    this.totem = createCheckpointTotem();
    this.totem.group.position.z = -0.75;
    this.obj.add(this.totem.group);
  }
  step() {
    // passing the totem at any height counts (a running jump used to skip it)
    const pl = this.game.player;
    if (!this.active && !pl.dead && pl.x >= this.x - 0.3 && pl.y < this.y + 12) {
      this.active = true; this.actT = this.game.t;
      // a totem left behind (the help offer's skip carried her past it) lights up but never pulls the checkpoint back
      if (this.x >= this.game.checkpoint.x - 0.5) this.game.setCheckpoint(this.x, this.y);
    }
  }
  sync(alpha, t) {
    super.sync(alpha);
    const k = this.active ? Math.min(1, Math.max(0, (t - this.actT) / 0.7)) : 0;   // grey → jade/crimson + gold, 0.7 s
    if (k !== this.actK) { this.actK = k; this.totem.setActive(k * k * (3 - 2 * k)); }
    this.totem.update(t, k);
  }
}

// ---------------- Goal: Sun Totem (grab height = score) ----------------
// Limestone-and-gold pole with a glowing sun, light shaft and glyph ring (actors/totems.js). The grab zone is the pole
// (SUN_TOTEM.grab tiles): h01 = grab height / grab — a perfect run-up leap off the summit reaches ≈ 1.0.
export class Goal extends Entity {
  constructor(game, s) {
    super(game, s.x, s.y); this.w = 0.8; this.h = SUN_TOTEM.sunY + 0.9; this.taken = false;
    this.totem = createSunTotem({ biome: game.level?.def?.biome });
    this.banner = this.totem.banner;
    this.obj.add(this.totem.group);
  }
  step(dt) {
    if (this.taken) { this.banner.position.y = Math.max(1.9, this.banner.position.y - dt * 5); return; }
    const p = this.game.player;
    // the pole is a column: crossing it at ANY height is a grab (a leap over the sun used to be caught only once she
    // fell below the top, metres past the pole, and was then snapped back to it — QA P2-8). The grab keeps the height
    // she touched at; above the pole it scores the top.
    if (p.x + PP.width / 2 > this.x - 0.2 && p.y > this.y - 1) {
      this.taken = true;
      const h01 = THREE.MathUtils.clamp((p.y - this.y) / SUN_TOTEM.grab, 0, 1);
      this.game.reachGoal(this, h01);
    }
  }
  sync(alpha, t) { super.sync(alpha); this.totem.update(t, this.taken); this.banner.rotation.y = Math.sin(t * 1.3) * 0.12; }
}


// It runs after the player in the fixed step, so it carries a rider by its own displacement and lands a
// falling player on its top (calling Player.onLand so LAND juice and the jump buffer behave as on tiles).
// cfg: { x (left tile), y (top surface), w (tiles), dx, dy (travel in tiles), period (s), phase (0..1) }
let _platGeo = null;
function platformGeo() {
  if (_platGeo) return _platGeo;
  const stone = PALETTE.stoneLight, dark = PALETTE.stoneDark, moss = PALETTE.mossJade, lime = PALETTE.mossLime;
  const parts = [];
  // one carved block per tile, slightly irregular, with a moss lip on top
  for (let i = 0; i < 4; i++) {
    const x = i + 0.5;
    parts.push(part(new THREE.BoxGeometry(0.97, 0.52, 1.25), i % 2 ? stone : PALETTE.stoneCream, { p: [x, -0.3, 0], r: [0, 0, (i % 2 ? 1 : -1) * 0.012] }));
    parts.push(part(new THREE.BoxGeometry(0.99, 0.1, 1.3), moss, { p: [x, -0.03, 0.01] }));
    parts.push(part(new THREE.SphereGeometry(0.16, 6, 4), lime, { p: [x - 0.25, -0.02, 0.55], s: [1.4, 0.45, 1] }));
    parts.push(part(new THREE.BoxGeometry(0.62, 0.07, 0.05), dark, { p: [x, -0.33, 0.64] }));
    // underside: soft moss drips + a hanging root per tile (the old dark cone "keels" read as spikes: QA P2-2)
    parts.push(part(new THREE.SphereGeometry(0.2, 8, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), moss, { p: [x + (i % 2 ? 0.12 : -0.1), -0.55, 0.05], s: [1.5, 0.75, 1.9] }));
    parts.push(part(new THREE.SphereGeometry(0.1, 6, 4), i % 2 ? lime : moss, { p: [x + (i % 2 ? -0.22 : 0.26), -0.63, 0.42], s: [1, 1.5, 1] }));
    parts.push(part(new THREE.CylinderGeometry(0.014, 0.03, i % 2 ? 0.34 : 0.22, 5), 0x7a5234, { p: [x + (i % 2 ? 0.3 : -0.28), i % 2 ? -0.7 : -0.64, 0.3], r: [0, 0, (i % 2 ? 0.2 : -0.16)] }));
    parts.push(part(new THREE.SphereGeometry(0.12, 7, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), moss, { p: [x + (i % 2 ? -0.3 : 0.1), -0.56, -0.35], s: [1.6, 0.9, 1.3] }));
  }
  _platGeo = parts; // per-width merge happens in the constructor (widths vary)
  return parts;
}
const _platCache = new Map();
function platformMesh(w) {
  if (!_platCache.has(w)) {
    const per = platformGeo().length / 4;
    const parts = [];
    for (let i = 0; i < w; i++) for (let k = 0; k < per; k++) parts.push(platformGeo()[(i % 4) * per + k].clone().translate(Math.floor(i / 4) * 4, 0, 0));
    _platCache.set(w, bake(parts));
  }
  return _platCache.get(w);
}

export class MovingPlatform extends Entity {
  constructor(game, cfg) {
    super(game, cfg.x + cfg.w / 2, cfg.y);
    this.cfg = cfg; this.w = cfg.w; this.h = 0.6; this.isPlatform = true;
    this.x0 = this.x; this.y0 = this.y; this.riding = false;
    this.period = cfg.period ?? 4; this.phase = cfg.phase ?? 0;
    const mesh = new THREE.Mesh(platformMesh(cfg.w), bakedMat());
    mesh.material = stoneEntityMaterial(mesh.material);   // weathered carved stone (object-space; no 'gummy' slab)
    mesh.position.x = -cfg.w / 2; mesh.castShadow = true; mesh.receiveShadow = true;
    addOutlines(mesh, 0x1e140c, 0.018);
    // glowing glyph runes (the mechanism reads as "ancient and alive")
    const rune = new THREE.Mesh(runeGeo(cfg.w), glowMat());
    rune.position.x = -cfg.w / 2; rune.userData.noOutline = true;
    this.obj.add(mesh, rune);
    this.place(game.t);
    this.px = this.x; this.py = this.y;
  }
  /** eased ping-pong (slow at the ends so hops on/off are comfortable) */
  place(t) {
    const k = 0.5 - 0.5 * Math.cos(((t / this.period) + this.phase) * Math.PI * 2);
    this.x = this.x0 + (this.cfg.dx ?? 0) * k;
    this.y = this.y0 + (this.cfg.dy ?? 0) * k;
  }
  get aabb() { return { x0: this.x - this.w / 2, x1: this.x + this.w / 2, y0: this.y - this.h, y1: this.y }; }
  step() {
    const g = this.game, p = g.player;
    const ox = this.x, oy = this.y;
    this.px = ox; this.py = oy;
    this.place(g.t);
    const nx = this.x, ny = this.y;
    if (!p || p.dead || p.liana) { this.riding = false; return; }   // never carries or lands a hanging player
    const hw = PP.width / 2;
    const half = this.w / 2;
    const overX = p.x + hw > ox - half + 0.04 && p.x - hw < ox + half - 0.04;
    const tol = 0.08 + Math.abs(ny - oy);
    const on = overX && p.vy <= 0.01 && p.py >= oy - tol && p.y <= ny + tol && p.y >= ny - 0.7;
    if (!on) { this.riding = false; return; }
    const fallSpeed = -p.vy;
    const wasRiding = this.riding;
    if (wasRiding && nx !== ox) p.moveX(nx - ox, g.map);          // carried sideways (walls still block)
    const oyP = p.y;
    p.y = ny;
    if (!p.bodyFree()) { p.y = oyP; this.riding = false; return; } // never push the rider into a ceiling
    p.vy = 0;
    this.riding = true;
    if (!p.grounded) {
      p.grounded = true;
      if (!wasRiding) p.onLand(fallSpeed);
    }
  }
  sync(alpha) { super.sync(alpha); }
}

let _runeGeo = new Map();
function runeGeo(w) {
  if (_runeGeo.has(w)) return _runeGeo.get(w);
  const parts = [];
  for (let i = 0; i < w; i++) {
    const x = i + 0.5;
    parts.push(part(new THREE.BoxGeometry(0.34, 0.06, 0.02), 0xffffff, { p: [x, -0.24, 0.64] }));
    parts.push(part(new THREE.BoxGeometry(0.06, 0.22, 0.02), 0xffffff, { p: [x, -0.3, 0.64] }));
    parts.push(part(new THREE.CircleGeometry(0.05, 8), 0xffffff, { p: [x + 0.2, -0.38, 0.655] }));
    parts.push(part(new THREE.CircleGeometry(0.05, 8), 0xffffff, { p: [x - 0.2, -0.38, 0.655] }));
  }
  const g = bake(parts);
  _runeGeo.set(w, g);
  return g;
}

// ---------------- Carved glyph sign (arrow) ----------------

// ---------------- Carved glyph sign (arrow) ----------------
/** Background stone tablet with a glowing jade arrow ('A' = up, '>' = right, 'V' = down: ground pound). Pure presentation. */
export class GlyphSign extends Entity {
  constructor(game, s, dir = 'up') {
    super(game, s.x, s.y);
    const g = new THREE.Group();
    // art pass r3 (1-5 / 1-S, critic l5s-c2: "a flat cyan arrow on a grey slab: UI clip-art in a carved world"): on the
    // causeway and in the vault the arrow is CARVED — a chamfered lip catching the light, a dark cut, and the jade
    // inlaid in it glowing softly (never a flat sticker); the moss on its top the level's darker moss
    const biome = game.level?.def?.biome;
    this.carved = biome === 'causeway' || biome === 'sanctum';
    const rz = dir === 'right' ? -Math.PI / 2 : dir === 'down' ? Math.PI : 0;
    const arrowShape = () => {
      const sh = new THREE.Shape();
      sh.moveTo(0, 0.36); sh.lineTo(0.3, 0.02); sh.lineTo(0.11, 0.02); sh.lineTo(0.11, -0.34);
      sh.lineTo(-0.11, -0.34); sh.lineTo(-0.11, 0.02); sh.lineTo(-0.3, 0.02); sh.closePath();
      return new THREE.ShapeGeometry(sh);
    };
    const cut = this.carved ? [
      part(arrowShape(), 0x8f887a, { p: [0, 0.8, 0.143], r: [0, 0, rz], s: [1.36, 1.3, 1] }),   // the chamfer's lit lip
      part(arrowShape(), 0x120d0a, { p: [0, 0.8, 0.147], r: [0, 0, rz], s: [1.2, 1.16, 1] }),   // the cut
    ] : [];
    const slab = new THREE.Mesh(bake([
      part(new THREE.BoxGeometry(1.05, 1.3, 0.28), PALETTE.stoneLight, { p: [0, 0.8, 0], r: [0, 0, 0.03] }),
      part(new THREE.BoxGeometry(1.2, 0.18, 0.4), PALETTE.stoneDark, { p: [0, 0.09, 0] }),
      part(new THREE.BoxGeometry(1.12, 0.12, 0.34), this.carved ? 0x46603f : PALETTE.mossJade, { p: [0.02, 1.49, 0], r: [0, 0, 0.03] }),
      part(new THREE.SphereGeometry(0.2, 6, 4), this.carved ? 0x566b3a : PALETTE.mossLime, { p: [-0.35, 1.5, 0.08], s: [1.3, 0.5, 1] }),
      ...cut,
    ]), bakedMat());
    slab.material = stoneEntityMaterial(slab.material, 'tablet');   // dark carved tablet, not cream cardboard
    slab.castShadow = true; slab.receiveShadow = true;
    addOutlines(slab, 0x1e140c, 0.018);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.36); shape.lineTo(0.3, 0.02); shape.lineTo(0.11, 0.02); shape.lineTo(0.11, -0.34);
    shape.lineTo(-0.11, -0.34); shape.lineTo(-0.11, 0.02); shape.lineTo(-0.3, 0.02); shape.closePath();
    this.arrowMat = new THREE.MeshBasicMaterial({ color: PALETTE.glyphGlow });
    const arrow = new THREE.Mesh(new THREE.ShapeGeometry(shape), this.arrowMat);
    arrow.position.set(0, 0.8, this.carved ? 0.152 : 0.15);
    if (dir === 'right') arrow.rotation.z = -Math.PI / 2;
    else if (dir === 'down') arrow.rotation.z = Math.PI;
    arrow.userData.noOutline = true;
    this.arrow = arrow;
    g.add(slab, arrow);
    g.position.z = -1.0;
    g.rotation.y = 0.12;
    this.obj.add(g);
  }
  sync(alpha, t) {
    super.sync(alpha);
    const k = 0.5 + 0.5 * Math.sin(t * 4);
    // (carved: the inlay stays inside its cut and glows at about 0.4-0.6 — a jade inlay, not a lit sticker)
    this.arrow.scale.setScalar(this.carved ? 0.9 + k * 0.05 : 0.92 + k * 0.14);
    this.arrowMat.color.setHex(PALETTE.glyphGlow).multiplyScalar(this.carved ? 0.42 + k * 0.2 : 0.75 + k * 0.5);
  }
}


export function spawnExtra(game, sp) {
  switch (sp.ch) {
    case 'A': return new GlyphSign(game, sp, 'up');
    case '>': return new GlyphSign(game, sp, 'right');
    case 'V': return new GlyphSign(game, sp, 'down');
    case 'H': {
      const cfg = (game.level?.def?.movers || []).find((m) => m.x === sp.tx && m.y === sp.ty + 1);
      return cfg ? new MovingPlatform(game, cfg) : null;
    }
    case 'L': {
      const cfg = game.level?.def?.lianas?.find((l) => l.x === sp.tx && l.y === sp.ty);
      return cfg ? new Liana(game, cfg) : null;
    }
    default: return null;
  }
}

// ---------------- baked-geometry helpers ----------------
// Enemy / prop meshes are built from primitives and merged into ONE vertex-coloured geometry per animated part
// (cached per archetype), so an enemy costs 2–5 draw calls (+ outlines) instead of ~30.
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _eu = new THREE.Euler(), _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _col = new THREE.Color();
function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  g.deleteAttribute('uv');
  _m4.compose(_v1.set(p[0], p[1], p[2]), _q.setFromEuler(_eu.set(r[0], r[1], r[2])), _v2.set(s[0], s[1], s[2]));
  g.applyMatrix4(_m4);
  if (s[0] * s[1] * s[2] < 0) { // mirrored: flip winding
    const pos = g.attributes.position, nor = g.attributes.normal;
    for (let i = 0; i < pos.count; i += 3) for (const a of [pos, nor]) { for (let k = 0; k < 3; k++) { const t = a.getComponent(i + 1, k); a.setComponent(i + 1, k, a.getComponent(i + 2, k)); a.setComponent(i + 2, k, t); } }
  }
  const n = g.attributes.position.count, c = new Float32Array(n * 3);
  _col.set(color);
  for (let i = 0; i < n; i++) { c[i * 3] = _col.r; c[i * 3 + 1] = _col.g; c[i * 3 + 2] = _col.b; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}
function bake(parts) { const g = mergeGeometries(parts, false); for (const p of parts) p.dispose(); g.computeBoundingSphere(); return g; }
let _bakedMat = null, _glowMat = null;
function glowMat() { return (_glowMat ??= new THREE.MeshBasicMaterial({ color: PALETTE.glyphGlow })); }
function bakedMat(own = false) {
  if (own) return toonMaterial({ vertexColors: true, rim: 0.7, spec: 0.25 });
  return (_bakedMat ??= toonMaterial({ vertexColors: true, rim: 0.6, spec: 0.2 }));
}
