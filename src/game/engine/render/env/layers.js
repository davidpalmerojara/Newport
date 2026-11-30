// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/layers.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT backdrop composition: the jungle basin behind (and in front of) the gameplay plane, built from
// the env_* Blender kit as instanced, per-depth-plane graded layers.
//
//   z ≈ +4.8..+6.8  FG      dark, low-saturation framing silhouettes: a plant clump at a bottom corner every
//                           1-1.5 screens, now and then a branch with hanging leaves at a top corner (never over
//                           the line of play)
//   z = 0           gameplay plane (terrain/entities; not built here) — brightest, most saturated
//   z ≈ -3.6..-9    SHORE   mud banks with elephant ears / sedges / bromeliads, mossy rock clusters (pits only)
//   z ≈ -10..-14.5  NEAR    one colossal buttress trunk ≈ every screen, palm clusters, canopy ceiling
//   z ≈ -20..-40    MID     varied colonnade (giant trunks, strangler figs, dead snags, palms, leaning trunks),
//                           canopy ceiling with light gaps, LOW ISLANDS every 15-25 units so open water always ends
//                           against something, a sunken ruin wall
//   z ≈ -52..-72    BACK    rainforest walls (rain trees + kapok emergents + palms + liana drapes) with a sawtooth
//                           skyline and clearings, the three waterfall cliffs
//   z ≈ -100..-125  FAR     emergent-studded canopy ridge + the temple landmarks, seen through clearings
//
// Every repeat is an InstancedMesh (one draw call per asset per layer chunk; chunks along x are frustum-culled).
// Placement is seeded and art-directed: clusters and breathing gaps, scale/rotation/species variation,
// landmarks placed on purpose with sight lines kept clear.
import * as THREE from 'three';
import { solidRects, T } from '../../game/tilemap.js';
import { loadEnvAssets, loadLeafAtlas, envAsset, ENV_ASSET_NAMES } from './envAssets.js';
import { makeGrade, envSolidMaterial, envLeafMaterial } from './envMaterials.js';

export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const lerp = (a, b, t) => a + (b - a) * t;

/** Per-asset wind: leaves sway more with height; solids are rigid except lianas. */
const SWAY = {
  env_canopy_wall_a: { amp: 0.16, h: 22, flutter: 0.03 },
  env_canopy_wall_b: { amp: 0.16, h: 22, flutter: 0.03 },
  env_canopy_far: { amp: 0.1, h: 25, flutter: 0.0 },
  env_liana_curtain: { amp: 0.35, h: -14, flutter: 0.04, y0: 0 },
  env_liana_curtain_b: { amp: 0.35, h: -14, flutter: 0.04, y0: 0 },
  env_understory_trees: { amp: 0.1, h: 9, flutter: 0.03 },
  env_fern_cluster_bg: { amp: 0.08, h: 2.5, flutter: 0.03 },
  env_palm_cluster: { amp: 0.25, h: 11, flutter: 0.04 },
  env_fg_leaves: { amp: 0.1, h: 4, flutter: 0.02 },
  env_fg_leaves_b: { amp: 0.1, h: 4, flutter: 0.02 },
  env_fg_leaves_c: { amp: 0.1, h: 4, flutter: 0.02 },
  env_fg_hang: { amp: 0.12, h: -5, flutter: 0.02, y0: 0 },
  env_shore_plants: { amp: 0.07, h: 2.5, flutter: 0.02 },
  env_island_mid: { amp: 0.06, h: 5, flutter: 0.02 },
  env_giant_trunk: { amp: 0.05, h: 30, flutter: 0.02 },
  env_strangler_fig: { amp: 0.05, h: 30, flutter: 0.02 },
  env_snag: { amp: 0.03, h: 20, flutter: 0.02 },
  env_ruin_wall_mid: { amp: 0.04, h: 8, flutter: 0.02 },
  env_cliff_falls: { amp: 0.05, h: 26, flutter: 0.02 },
  env_temple_far: { amp: 0.0, h: 20, flutter: 0.0 },
};

/**
 * Colour script per depth plane (see docs/ENV_ART.md). Value order, front to back:
 * FG darkest + desaturated (≈0.25 value / 0.4 sat) → gameplay brightest → SHORE dark & saturated (no mist) →
 * NEAR → MID (slight haze) → BACK → FAR (B's fog supplies the aerial perspective on top).
 * LANDMARK: the temples are graded darker than the far canopy so their stepped profile reads against the sky glow.
 */
export const LAYER_GRADES = {
  // round 5: sat 0.25 / lift 0.06 read as flat grey paper cut-outs -> deep saturated green, backlit edges (mat below)
  fg: { sat: 0.62, mul: 0.6, lift: 0.012, mist: 0.0, kiss: 0.1, cool: 0.45 },
  shore: { sat: 0.95, mul: 0.78, lift: 0.0, mist: 0.1, mistY: [-3.4, -1.5], kiss: 0.25, cool: 0.4 },
  near: { sat: 0.72, mul: 0.5, lift: 0.0, mist: 0.12, mistY: [-3.4, -0.5], kiss: 0.35, cool: 0.4 },
  mid: { sat: 0.65, mul: 0.52, lift: 0.02, mist: 0.28, mistY: [-3.2, 2.5], kiss: 0.35, cool: 0.45 },
  back: { sat: 0.6, mul: 0.56, lift: 0.03, mist: 0.32, mistY: [-3.0, 5.0], kiss: 0.4, cool: 0.4 },
  far: { sat: 0.55, mul: 0.52, lift: 0.04, mist: 0.28, mistY: [-3.0, 7.0], kiss: 0.35, cool: 0.35 },
  landmark: { sat: 0.4, mul: 0.3, lift: 0.0, mist: 0.08, mistY: [-3.0, 4.0], kiss: 0.2, cool: 0.2 },
  // round 3: dark wet silhouettes with a lit top edge, never paler than the water behind them
  midlow: { sat: 0.9, mul: 0.36, lift: 0.0, mist: 0.0, mistY: [-3.2, -1.0], kiss: 0.4, cool: 0.5 },
  // the kit's temple_stepped (x≈210, z -58) is rebuilt as an env landmark in the back plane
  landmarkMid: { sat: 0.35, mul: 0.4, lift: 0.015, mist: 0.1, mistY: [-3.0, 3.0], kiss: 0.25, cool: 0.3 },
  cliff: { sat: 0.62, mul: 0.48, lift: 0.0, mist: 0.18, mistY: [-3.0, 3.0], kiss: 0.4, cool: 0.45 },
  // round 5 (critic r4 "palms saturation"): palm fronds are the most saturated, most sun-kissed cards in the kit;
  // in the near / midlow planes they get their own, calmer grade (same draw count: palms were their own meshes)
  palmNear: { sat: 0.5, mul: 0.44, lift: 0.0, mist: 0.12, mistY: [-3.4, -0.5], kiss: 0.22, cool: 0.45 },
  palmMidlow: { sat: 0.62, mul: 0.34, lift: 0.0, mist: 0.0, mistY: [-3.2, -1.0], kiss: 0.25, cool: 0.5 },
};

/** Hand-placed mid-plane trunks per level (composition fixes found in the live game). p3 A#4 (critic p2r5, x110
 * top-left: the sunlit clearing between the x100 wall top and the mid ruin, cut by thin far trunks, read as a bright
 * barred window grate): a strangler fig stands in that sight line, behind the near trunk at x 98. */
const HAND_TRUNKS = { '1-1': [{ asset: 'env_strangler_fig', x: 97.3, z: -22.5, s: 0.62, ry: 2.4 }] };

/** Instance tint of the hand-placed env ruins (the olive mid-plane stone reads as a black stump under the NEAR grade). */
const PROP_TINT = { env_ruin_gate: 1.55, env_ruin_arch: 1.6 };

/** Fraction of instances kept per tier (deterministic thinning of the deep, expensive planes). */
// Round 3: the planes that CLOSE the water off (back walls on their cheap LOD, midlow islands/banks) are never
// thinned, so the low tier never shows open water running to the horizon.
const KEEP = {
  low: { far: 0.5, back: 1, mid: 0.5, midlow: 1, palmMidlow: 0.7, near: 0.6, palmNear: 0.6, shore: 0.4, fg: 1 },
  med: { far: 0.85, back: 1, mid: 0.95, near: 1, shore: 1, fg: 1 },
  high: {},
};

/** Dense assets swap to their cheap clump-card LOD (low: everywhere, med: in the back plane). */
const LOD = {
  env_canopy_wall_a: { to: 'env_canopy_far', sx: 0.85, sy: 0.9 },
  env_canopy_wall_b: { to: 'env_canopy_far', sx: 0.85, sy: 0.95 },
  env_cliff_falls: { to: 'env_cliff_falls_lo', sx: 1, sy: 1, tiers: ['low'] },
};
const LOD_LAYERS = { low: new Set(['back', 'mid', 'near', 'cliff']), med: new Set(['back']), high: new Set() };

export class Layer {
  constructor(name, { grade, chunk = 0, atlas, tier, mat = {}, vault = null }) {
    this.name = name;
    this.vault = vault;   // (x, z) → true: the undercroft's vault hides / excludes this spot (render/env/undercroft.js)
    this.tier = tier;
    this.keep = KEEP[tier]?.[name] ?? 1;
    this.thin = rng(name.length * 977 + 31);
    this.grade = makeGrade(grade);
    this.chunk = chunk;
    this.atlas = atlas;
    this.matOpts = mat;
    this.items = new Map(); // asset -> [{m, c, x}]
    this.mats = new Map();
  }

  /** Queue an instance. o: {s, sx, sy, sz, rx, ry, rz, tint, hue, landmark} */
  place(asset, x, y, z, o = {}) {
    if (this.vault?.(x, z)) return false;
    if (LOD_LAYERS[this.tier]?.has(this.name) && LOD[asset] && (!LOD[asset].tiers || LOD[asset].tiers.includes(this.tier))
        && envAsset(LOD[asset].to).length) {
      const l = LOD[asset];
      o = { ...o, sx: (o.sx ?? o.s ?? 1) * l.sx, sy: (o.sy ?? o.s ?? 1) * l.sy, sz: o.sz ?? o.s ?? 1 };
      asset = l.to;
    }
    if (!envAsset(asset).length) return false;
    if (this.keep < 1 && !o.landmark && this.thin() > this.keep) return false;
    const s = o.s ?? 1;
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0, 'ZYX')),
      new THREE.Vector3(o.sx ?? s, o.sy ?? s, o.sz ?? s));
    const c = new THREE.Color().setScalar(o.tint ?? 1);
    if (o.hue) c.multiply(new THREE.Color(o.hue));
    if (!this.items.has(asset)) this.items.set(asset, []);
    this.items.get(asset).push({ m, c, x });
    return true;
  }

  material(asset, leaves) {
    const k = `${asset}|${leaves}`;
    if (!this.mats.has(k)) {
      const sway = SWAY[asset];
      const o = this.matOpts;
      const mat = leaves
        ? envLeafMaterial(this.grade, { map: this.atlas, sway, trans: o.trans ?? 0.4, rim: o.rim ?? 0.6 })
        : envSolidMaterial(this.grade, { sway: asset === 'env_liana_curtain' ? sway : null, rim: o.solidRim ?? 0.45 });
      this.mats.set(k, mat);
    }
    return this.mats.get(k);
  }

  build(group, stats) {
    for (const [asset, list] of this.items) {
      const parts = envAsset(asset);
      const buckets = new Map();
      for (const it of list) {
        // chunk boundaries sit half a chunk off x = 0: the level start (the densest composition, x ≈ 0..12) is never
        // split between two chunks of the same asset (round 5: x6 was over the ~60 env draw-call budget)
        const key = this.chunk ? Math.floor((it.x + this.chunk / 2) / this.chunk) : 0;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(it);
      }
      for (const part of parts) {
        if (part.leaves && !this.atlas) continue;
        for (const [, items] of buckets) {
          const im = new THREE.InstancedMesh(part.geometry, this.material(asset, part.leaves), items.length);
          items.forEach((it, i) => { im.setMatrixAt(i, it.m); im.setColorAt(i, it.c); });
          im.instanceMatrix.needsUpdate = true;
          if (im.instanceColor) im.instanceColor.needsUpdate = true;
          im.computeBoundingBox();
          im.computeBoundingSphere();
          im.castShadow = false;
          im.receiveShadow = false;
          im.name = `env:${this.name}:${asset}:${part.name}`;
          group.add(im);
          const tris = (part.geometry.index ? part.geometry.index.count : part.geometry.attributes.position.count) / 3 * items.length;
          stats.meshes++;
          stats.instances += items.length;
          stats.tris += tris;
          stats.perLayer[this.name] = (stats.perLayer[this.name] ?? 0) + tris;
          const ak = `${this.name}:${asset.replace('env_', '')}`;
          stats.perAsset[ak] = (stats.perAsset[ak] ?? 0) + tris;
        }
      }
    }
  }
}

/** Ground spans / pits of the gameplay map (world x ranges) — used to keep shore/fg dressing honest. */
function analyseLevel(level) {
  const W = level.width ?? level.map.w;
  const rects = solidRects(level.map, 1);
  const ground = rects.filter((r) => r.yBottom === 0).map((r) => ({ x0: r.x0, x1: r.x1, top: r.yTop })).sort((a, b) => a.x0 - b.x0);
  const pits = [];
  let x = -30;
  for (const g of ground) { if (g.x0 > x + 0.5) pits.push({ x0: x, x1: g.x0 }); x = Math.max(x, g.x1); }
  if (x < W + 30) pits.push({ x0: x, x1: W + 30 });
  const groundTop = (px) => { for (const g of ground) if (px >= g.x0 && px <= g.x1) return g.top; return null; };
  // highest walkable/solid surface per column (planks included): drives where the canopy ceiling may hang
  const colTop = new Float32Array(W);
  for (let tx = 0; tx < W; tx++) {
    for (let ty = level.map.h - 1; ty >= 0; ty--) { const v = level.map.get(tx, ty); if (v !== 0) { colTop[tx] = ty + 1; break; } }
  }
  // every walkable surface per column (tile tops with air above): the ruin wall sink rule keeps backdrop tops
  // away from them in screen space
  const floors = [];
  for (let tx = 0; tx < W; tx++) {
    const f = [];
    for (let ty = 0; ty < level.map.h; ty++) if (level.map.get(tx, ty) !== 0 && level.map.get(tx, ty + 1) === 0) f.push(ty + 1);
    floors.push(f);
  }
  const floorsNear = (px, rad) => {
    const out = new Set();
    for (let tx = Math.max(0, Math.floor(px - rad)); tx <= Math.min(W - 1, Math.ceil(px + rad)); tx++) for (const f of floors[tx]) out.add(f);
    return [...out];
  };
  const skyline = (px, rad = 9) => {
    let m = 3;
    for (let tx = Math.max(0, Math.floor(px - rad)); tx <= Math.min(W - 1, Math.ceil(px + rad)); tx++) m = Math.max(m, colTop[tx]);
    return m;
  };
  // vertical silhouette edges of the play strip (column / wall / stair-step ends, masonry and carved stone): a
  // backdrop trunk whose edge lands on one of them on screen makes a tangent (critic p2r1 #3, x180 stair)
  const edges = [];
  for (const rc of [...rects, ...solidRects(level.map, T.STONE)]) {
    const gl = Math.min(groundTop(rc.x0 - 0.5) ?? -9, groundTop(rc.x1 + 0.5) ?? -9);
    if (rc.yTop > gl + 0.5 || rc.yBottom > 0) edges.push(rc.x0, rc.x1);
  }
  return { W, rects, ground, pits, groundTop, skyline, floorsNear, edges };
}

/** Half width of the view frustum at depth z for the game camera (fov 33, distance 16.5, 16:9..21:9). */
export function halfWidthAt(z, camera) {
  const d = 16.5 - z;
  const aspect = Math.max(camera?.aspect ?? 1.78, 1.78);
  return Math.tan(THREE.MathUtils.degToRad((camera?.fov ?? 33) / 2)) * d * aspect;
}

/**
 * Seeded run of positions along [x0, x1] with clusters and gaps.
 * step: [min,max] spacing; gap: chance of a breathing gap (skips gapLen); cluster: chance of a tight follower.
 */
export function strew(r, x0, x1, { step = [8, 14], gap = 0.15, gapLen = [8, 16], cluster = 0.25, clusterStep = [2, 4] } = {}) {
  const xs = [];
  let x = x0 + r() * step[0];
  while (x < x1) {
    if (r() < gap) { x += lerp(gapLen[0], gapLen[1], r()); continue; }
    xs.push(x);
    if (r() < cluster) { x += lerp(clusterStep[0], clusterStep[1], r()); continue; }
    x += lerp(step[0], step[1], r());
  }
  return xs;
}

/** Course the merged solid (vertex alpha 0) stone of an env ruin: blocks ≈ 1.15 × 0.62 in world space, per-block value
 *  ±17 %, dark joints; the leaf cards merged into the same mesh are untouched. Idempotent. */
function courseRuinStone(mat, { bw = 1.15, bh = 0.62, wob = 0.0, tag = 'ruincourse' } = {}) {
  if (mat.userData.coursed) return;
  mat.userData.coursed = true;
  const f3 = (v) => v.toFixed(3);
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRuinW;')
      .replace('vEnvY = envWorld(transformed).y;', 'vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRuinW;')
      .replace('tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);', `tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  if (solidPart > 0.5) {
    vec3 fn = normalize(cross(dFdx(vRuinW), dFdy(vRuinW)));
    vec2 q = abs(fn.x) > 0.6 ? vRuinW.zy : (abs(fn.y) > 0.6 ? vRuinW.xz : vRuinW.xy);
    q.y += ${f3(wob)} * (sin(q.x * 0.31) + 0.5 * sin(q.x * 0.87 + 1.3));   // (strata: the beds undulate)
    float row = floor(q.y / ${f3(bh)});
    float u = q.x / (${f3(bw)} * (0.75 + 0.5 * fract(sin(row * 3.17) * 917.3))) + fract(sin(row * 12.9898) * 43758.5453) * 3.0;
    vec2 f = vec2(fract(u), fract(q.y / ${f3(bh)}));
    float bn = fract(sin((floor(u) + row * 17.0) * 78.233) * 43758.5453);
    float jd = min(min(f.x, 1.0 - f.x) * ${f3(bw)}, min(f.y, 1.0 - f.y) * ${f3(bh)});
    float jAA = fwidth(jd) + 0.01;
    float joint = 1.0 - smoothstep(0.015, 0.03 + jAA, jd);
    tx.r = (0.8 + 0.34 * bn) * (1.0 - 0.5 * joint) * (1.0 - 0.18 * smoothstep(0.5, 0.0, f.y));
  }`);
  };
  const key = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => `${key()}-${tag}`;
}

/** Gameplay-plane x where a backdrop point (x, z) appears for a camera at camX. */
const screenX = (x, z, camX) => camX + (x - camX) * 16.5 / (16.5 - z);
/** Gameplay-plane y where a backdrop point (y, z) appears for a camera at height camY. */
const screenY = (y, z, camY) => camY + (y - camY) * 16.5 / (16.5 - z);
/** Camera height over a floor at gt (camera.js: focus 2.9 above the floor, eye 2.2 above the focus). */
const CAM_UP = 2.9 + 2.2;

/**
 * Build all backdrop layers.
 * @returns {{group:THREE.Group, stats:object, layers:object, waterfalls:Array<{x:number,y:number,z:number,w:number,h:number}>,
 *            shore:{circles:Array, boxes:Array}, gaps:Array<{x:number,z:number,w:number}>, landmarks:Array, dispose:Function}}
 */
export async function createEnvLayers({ scene, level, camera, tier = 'high', waterY = -3.2, vault = null }) {
  const low = tier === 'low';
  // biome 'canopy' (1-2, docs/LEVEL_1_2.md §11): the play plane is ABOVE the treetops, so there is no ceiling to hang
  // from — and the jungle's ceiling curtains (env_liana_curtain*) would hang behind the gameplay ropes (§11 rule 1).
  // jungleEnvironment.js builds a canopy level with its own composer (canopyLayers.js); should one ever reach this
  // one, it stands in without the curtains (the same draws: every other placement is kept).
  const openAbove = level.def?.biome === 'canopy';
  // (portfolio) only the env models this level can place: one of the two cliff-fall LODs, and the hand-placed env_*
  // props it lists (the stock list loads every world-1 piece, 25 models)
  const handPlaced = new Set((level.def?.props ?? []).map((p) => p.name));
  const envNames = ENV_ASSET_NAMES.filter((n) => (n === 'env_cliff_falls' ? !low : n === 'env_cliff_falls_lo' ? low
    : n === 'env_ruin_gate' || n === 'env_ruin_arch' ? handPlaced.has(n) : true) && (n.includes('cliff_falls') ? level.def?.waterfalls?.length : true));
  const [atlas] = await Promise.all([loadLeafAtlas(tier), loadEnvAssets(envNames)]);
  const group = new THREE.Group();
  group.name = 'env-layers';
  const L = analyseLevel(level);
  const W = L.W;
  const seed = (level.def?.seed ?? 1771) * 7 + 13;
  const R = (k) => rng(seed + k * 1013);      // one stream per plane: tuning one plane never reshuffles another
  const layers = {};
  const shore = { circles: [], boxes: [] };   // footprints standing in the water (foam, owned by the atmosphere)
  const gaps = [];                            // canopy clearings (god rays)
  const mk = (name, grade, chunk = 0, mat = {}) => (layers[name] = new Layer(name, { grade: LAYER_GRADES[grade ?? name], chunk, atlas, tier, mat, vault }));
  const ext = (z) => { const h = halfWidthAt(z, camera) + 6; return [-h, W + h]; };
  const wy = waterY;
  const waterfalls = [];

  const falls = (level.def?.waterfalls ?? []).map((f) => ({ x: f.x, z: f.z ?? -55, h: f.h ?? 24, w: f.w ?? 4 }));
  const nearFall = (x, z, pad = 6) => falls.some((f) => {
    // screen-space overlap with the fall's cliff when the camera is centred on it
    const Df = 16.5 - f.z, Do = 16.5 - z;
    return Math.abs(x - f.x) / Do < (f.h * 0.45 + pad) / Df;
  });

  // ---------------------------------------------------------------- landmarks + sight lines
  // The Sun Temple the level walks toward and a ruined twin mid-level. Each is a hero silhouette for its stretch
  // of the level: fully visible against the sky glow through a clearing when the camera is near it.
  // Round 5 (critic r4 "the same temple at x72 and x165", and a third copy rebuilt from the kit's temple_stepped at
  // x≈210 stood next to it at the goal): ONE Sun Temple, placed where the level def's temple_stepped says the level
  // walks toward (the kit prop stays hidden by propGrade.js), and mid-level a different building: env_temple_ruin, a
  // low half-collapsed pyramid crowned by one colossal fig (a tree-topped mound, never a stepped spire).
  const kitTemple = (level.def?.props ?? []).find((p) => p.name === 'temple_stepped');
  const sunX = kitTemple ? Math.min(kitTemple.x - 12, W - 2) : W * 0.86;
  const temples = [
    { x: sunX, z: -104, s: 1.25, ry: -0.1, sun: true },
    { x: W * 0.33, z: -100, s: 1.35, ry: 0.18, sink: -2.2, twin: true, asset: 'env_temple_ruin' },   // on a rise: tiers clear the water mist
  ];
  // (early-b3, critic early-c1: "recycled vistas — the camp and the 1-3 exit reuse 1-1's exact backdrops") per-level
  // composition: the Rope Camp has no tree-on-plinth (its MID plane carries the camp's rope lines: campDressing.js);
  // 1-3's exit sees the Sun Temple smaller (0.7×) and off-centre left, framed by the collapsed vault (undercroft.js)
  const lid = level.def?.id;
  if (lid === 'camp') temples.splice(1, 1);
  const clearOf = temples.map((t) => ({ ...t }));   // (1-3: the sight-line clearances stay the stock ones: same placements)
  // (early-b3r3, critic early-c2: "the camp's lake vista became an even wall of tree-fern cards") in the Rope Camp's first
  // screens (x 8-44) every other palm / understory tree is dropped and the survivors stand 20 % deeper, into the haze:
  // the opening onto the water and the far ruin comes back at screen right (the random streams are consumed as before)
  let campThin = 0;
  const campVista = (x) => lid === 'camp' && x > 8 && x < 44;
  const campDrop = (x) => campVista(x) && (campThin++ % 3) !== 2;   // (early-b4: two in three dropped)
  if (lid === '1-3') { temples[0].gx = temples[0].x; temples[0].s *= 0.7; temples[0].x -= 50; temples[0].ry = 0.2; }   // (its clearing / god ray stays where it was: no new shaft inside the vault)
  for (const t of [...temples, ...clearOf]) t.T = 21 * t.s * Math.abs(t.sx ?? 1);     // half width of the silhouette that must stay clear
  /** true if something `w` wide at (x, z) would cover a temple when the camera is within ±8 of it. */
  const blocksTemple = (x, z, w) => clearOf.some((t) => [-8, 0, 8].some((dc) => {
    const xc = t.x + dc, Do = 16.5 - z, Dt = 16.5 - t.z;
    const a0 = (x - w / 2 - xc) / Do, a1 = (x + w / 2 - xc) / Do;
    const b0 = (t.x - t.T - xc) / Dt, b1 = (t.x + t.T - xc) / Dt;
    return a1 > b0 && a0 < b1;
  }));
  for (const t of temples) gaps.push({ x: (t.gx ?? t.x) + 2, z: -26, w: 6, landmark: true });

  // pendant bookkeeping (round 3): leafy rope ends hang at most one per ~6 gameplay-plane units on screen
  const pendants = [];
  const placed = [];   // landmark placements (logged in stats for the lab)
  const pendantFree = (x, z, gap = 6) => pendants.every((p) => {
    const cx = (x + p.x) / 2;
    return Math.abs(screenX(x, z, cx) - screenX(p.x, p.z, cx)) >= gap;
  });
  /** Base y for a backdrop piece `h` tall at (x, z) whose top must stay ≥ 1.5 (screen) from every floor. */
  const wallBase = (x, z, h, y0) => {
    const fl = L.floorsNear(x, 12);
    let best = null, bestD = -1;
    for (let y = y0; y >= y0 - 6; y -= 0.25) {
      let d = Infinity;
      for (const dc of [-8, 0, 8]) {
        const gt = L.groundTop(x + dc) ?? 3;
        const ys = screenY(y + h, z, gt + 2.9 + 2.2);
        for (const f of fl) d = Math.min(d, Math.abs(ys - f));
      }
      if (d >= 1.5) return y;
      if (d > bestD) { bestD = d; best = y; }
    }
    return bestD >= 0.9 ? best : null;
  };

  /**
   * Hero-lane tangent (critic r4: "env palm directly behind the hero"): true if a busy crown whose top is at world
   * y `top` (x, z) lands on screen inside the band the hero occupies over the floor in front of it
   * ([floor + 0.8, floor + 4.2]) for a camera centred on it or ±4 away. Pits are exempt (open water behind a jump).
   */
  const inHeroLane = (x, z, top) => [-4, 0, 4].some((dc) => {
    const gt = L.groundTop(x + dc);
    if (gt === null) return false;
    const ys = screenY(top, z, gt + CAM_UP);
    return ys > gt + 0.8 && ys < gt + 4.2;
  });

  /**
   * Elevated-floor lane (critic p2r2 #4: the x169 island palm — the most saturated lime on screen — sat on the x180
   * stair's lower steps right under the hero standing up there): for a camera parked over any floor ≥ 2 above the
   * ground (stairs, walls, the chimney tops), a crown whose top lands on screen within 6 of the hero and between
   * the ground and 3 above the hero's floor sits in the busy area under / beside the hero.
   */
  const inHighLane = (x, z, top) => {
    for (let cx = Math.floor(x - 14); cx <= x + 14; cx += 1) {
      const gt = L.groundTop(cx + 0.5) ?? 3;
      for (const f of L.floorsNear(cx + 0.5, 0.4)) {
        if (f < gt + 2) continue;
        const xs = screenX(x, z, cx + 0.5), ys = screenY(top, z, f + CAM_UP);
        if (Math.abs(xs - cx - 0.5) < 6 && ys > gt && ys < f + 3) return true;
      }
    }
    return false;
  };

  // ---------------------------------------------------------------- FAR (z ≈ -100..-125): canopy ridge + temples
  {
    const r = R(1);
    const Lt = mk('landmark', 'landmark', 0, { trans: 0.1, rim: 0.2, solidRim: 0.15 });
    for (const t of temples) {
      Lt.place(t.asset ?? 'env_temple_far', t.x, wy - 3.2 - (t.sink ?? 0), t.z, { s: t.s, sx: t.s * (t.sx ?? 1), sy: t.s * (t.sy ?? 1), ry: t.ry, landmark: true });
    }
    // the open water in front of a temple used to run to a ruler-straight horizon (critic r4, x165): a broken far
    // shoreline of low mounds and rocks (below the temple's base tiers) closes it
    const Lsh = mk('farShore', 'back', 120, { trans: 0.3, rim: 0.4, solidRim: 0.3 });   // chunked: drawn near a temple only
    const rs = R(8);
    for (const t of clearOf.filter((q) => q.sun)) {   // (the stock spot: same placements) the twin is sunk behind the far canopy band + B's sky shore line
      for (let dx = -t.T * 1.1; dx <= t.T * 1.1; dx += 5 + rs() * 5) {
        const zz = -78 - rs() * 12, ss = 1.6 + rs() * 1.4;
        Lsh.place('env_fern_cluster_bg', t.x + dx, wy - 0.5 - rs() * 0.4, zz, { s: ss, sx: ss * (1.3 + rs() * 0.8) * (rs() < 0.5 ? -1 : 1), sy: ss * (0.45 + rs() * 0.35), ry: (rs() - 0.5) * 0.6, landmark: true });
        if (rs() < 0.45) Lsh.place('env_rocks_shore', t.x + dx + 2 + rs() * 2, wy - 0.3, zz + 2, { s: 1.5 + rs() * 1.5, sy: 1 + rs() * 0.8, ry: rs() * 6.28, landmark: true });
      }
    }
    const Lf = mk('far', 'far', 140, { trans: 0.2, rim: 0.4 });
    const [a, b] = ext(-112);
    for (const x of strew(r, a, b, { step: [30, 44], gap: 0.12, gapLen: [10, 18], cluster: 0.2, clusterStep: [10, 14] })) {
      const sc = 0.95 + r() * 0.45;
      const z = -110 - r() * 16;
      if (blocksTemple(x, z, 40 * sc * 0.6)) {  // a low canopy band grounding the temple base
        Lf.place('env_canopy_far', x, wy - 1.5 - 9 * sc, -106 + r() * 3, { sx: sc, sy: sc * 0.85, sz: sc, ry: (r() - 0.5) * 0.4 });
        continue;
      }
      Lf.place('env_canopy_far', x, wy - 1.5 - r() * 3, z, { sx: sc * (0.8 + r() * 0.4), sy: sc * (0.7 + r() * 0.6), sz: sc, ry: (r() < 0.35 ? Math.PI : 0) + (r() - 0.5) * 0.4, tint: 0.92 + r() * 0.16 });
    }
  }
  // ---------------------------------------------------------------- BACK (z ≈ -52..-72): walls + waterfall cliffs
  {
    const r = R(2);
    const Lb = mk('back', 'back', 100, { trans: 0.35, rim: 0.55 });
    const Lc = mk('cliff', 'cliff', 100, { trans: 0.3, rim: 0.5, solidRim: 0.35 });
    for (const f of falls) {
      const s = f.h / 26;
      Lc.place('env_cliff_falls', f.x, wy - 0.5, f.z, { s, ry: (r() - 0.5) * 0.1, landmark: true });
      waterfalls.push({ x: f.x, y: wy - 0.5 + f.h, z: f.z + 1.6 * s, w: f.w, h: f.h - 0.5 });
      shore.boxes.push({ x0: f.x - 12 * s, z0: f.z - 5 * s, x1: f.x + 12 * s, z1: f.z + 4.5 * s });
    }
    const [a, b] = ext(-62);
    let flip = 0;
    for (const x of strew(r, a, b, { step: [16, 26], gap: 0.18, gapLen: [8, 16], cluster: 0.15, clusterStep: [7, 10] })) {
      let z = -58 - r() * 14;
      const sc = 0.66 + r() * 0.2;
      const fall = falls.find((f) => Math.abs(x - f.x) < f.h * 0.6);
      if (fall) z = Math.min(z, fall.z - 6);        // walls near a waterfall stand BEHIND its cliff
      const pick = (flip++ % 2) ? 'env_canopy_wall_a' : 'env_canopy_wall_b';
      // in front of a temple: a clearing of open water with low islands, so the temple's stepped silhouette rises
      // above the far canopy band against the sky glow (trees here would cut it in half; squashed trees read as
      // savanna acacias)
      if (blocksTemple(x, z, 36 * sc)) {
        Lb.place('env_fern_cluster_bg', x, wy - 0.3, z + 6, { s: 1.2 + r() * 0.4, sx: (1.2 + r() * 0.4) * (r() < 0.5 ? -1 : 1), ry: (r() - 0.5) * 0.6 });
        continue;
      }
      // skyline (critic r4 "even skyline"): bimodal heights — low saddles sunk into the water mist and tall stands
      const tall = r() < 0.4;
      const syk = tall ? 1.15 + r() * 0.35 : 0.6 + r() * 0.35;
      Lb.place(pick, x, wy - 0.8 - r() * 1.6 - (tall ? 0 : 2.5), z, { sx: sc * (0.8 + r() * 0.4), sy: sc * syk, sz: sc, ry: (r() < 0.4 ? Math.PI : 0) + (r() - 0.5) * 0.3, tint: 0.94 + r() * 0.12 });
    }
  }
  // ---------------------------------------------------------------- MID (z ≈ -20..-40): colonnade, ceiling, islands
  {
    const r = R(3);
    const Lm = mk('mid', 'mid', 60, { trans: 0.4, rim: 0.6 });
    const [a, b] = ext(-30);
    // colonnade (round 3): species / scale / lean / spacing all vary; never in front of a temple or a fall.
    // Scale is BIMODAL: ~40 % colossal trunks whose crowns are cropped by the top of the frame, the rest slimmer
    // trunks with crowns at mid height; low bushy understory trees fill between them (below), so the canopy is
    // never a row of equal-height umbrellas. Palm clusters move to MIDLOW (in front of the water mist band).
    const Li = mk('midlow', 'midlow', 60, { trans: 0.1, rim: 0.55 });
    // p2r2 #4: the island palms were graded with the saturated midlow rule (sat 0.9) — the most saturated lime on
    // screen; islands take the calmer palm grade (their own meshes already: same draw count)
    const Lii = mk('islandMidlow', 'palmMidlow', 60, { trans: 0.1, rim: 0.45 });
    const Lip = mk('palmMidlow', 'palmMidlow', 60, { trans: 0.1, rim: 0.45 });
    let k = 0;
    for (const x of strew(r, a, b, { step: [6, 22], gap: 0.33, gapLen: [8, 16], cluster: 0.15, clusterStep: [3, 6] })) {
      const z = -26 - r() * 12;
      const v = 0.6 + r() * 1.0;                 // 0.6 .. 1.6 relative scale
      const pickR = r();
      const kind = (k++ % 7 === 3) ? 'env_strangler_fig' : pickR < 0.14 ? 'env_snag' : pickR < 0.26 ? 'env_palm_cluster' : 'env_giant_trunk';
      const colossal = r() < 0.4;
      const width = { env_palm_cluster: 9, env_strangler_fig: 7, env_snag: 4, env_giant_trunk: colossal ? 7 : 5 }[kind] * v;
      if (blocksTemple(x, z, width) || nearFall(x, z, 1)) continue;
      const lean = r() < 0.3 ? (r() - 0.5) * 0.28 : 0;   // ±8°
      if (kind === 'env_giant_trunk') {
        // round 5: the slim ones were small whole trees (a round crown on a stick = lollipop, critic r4). Now they
        // are slender TALL trunks whose crowns sit at / above the top of the frame, like the colossal ones.
        const sc = colossal ? 0.55 + r() * 0.2 : 0.38 + r() * 0.1, thin = colossal ? 0.8 + r() * 0.25 : 0.5 + r() * 0.25;
        Lm.place(kind, x, wy - 0.4, z, { sx: sc * thin, sy: sc * (colossal ? 1.0 + r() * 0.3 : 1.3 + r() * 0.3), sz: sc * thin, ry: r() * 6.28, rz: colossal ? lean * 0.4 : lean });
        shore.circles.push({ x, z, r: 3.0 * sc * thin });
        pendants.push({ x: x + 2 * sc, z });
      } else if (kind === 'env_strangler_fig') {
        const sc = (r() < 0.5 ? 0.55 : 0.36) + r() * 0.12;
        Lm.place(kind, x, wy - 0.4, z, { s: sc, sy: sc * (1 + r() * 0.2), ry: (r() - 0.5) * 0.8, rz: lean * 0.5 });
        shore.circles.push({ x, z, r: 3.2 * sc });
        pendants.push({ x, z });
      } else if (kind === 'env_snag') {
        const sc = 0.5 * v;
        Lm.place(kind, x, wy - 0.3, z, { s: sc, ry: r() * 6.28, rz: lean });
        shore.circles.push({ x, z, r: 1.6 * sc });
      } else {
        let sc = 0.62 * v;
        const zl = -16 - r() * 4;
        // hero lane: a crown landing right behind the hero's head grows until it clears the lane, or is dropped
        if (inHeroLane(x, zl, wy - 0.2 + 12.8 * sc)) {
          sc = Math.max(sc, 1.0);
          if (inHeroLane(x, zl, wy - 0.2 + 12.8 * sc)) continue;
        }
        if (inHighLane(x, zl, wy - 0.2 + 12.8 * sc)) { r(); continue; }   // (same draws as a placed palm)
        const ryP = (r() - 0.5) * 1.2;
        if (campDrop(x)) continue;
        Lip.place(kind, x, wy - 0.2, campVista(x) ? zl * 1.2 : zl, { s: sc, ry: ryP });
        shore.circles.push({ x, z: campVista(x) ? zl * 1.2 : zl, r: 2.2 * sc });
      }
    }
    // low bushy understory trees between the trunks (their own stream: tuning them never reshuffles the colonnade)
    {
      const ru = R(7);
      for (const x of strew(ru, a, b, { step: [12, 24], gap: 0.25, gapLen: [8, 14], cluster: 0.1, clusterStep: [8, 10] })) {
        const z = -23 - ru() * 7, sc = 0.75 + ru() * 0.5;
        if (blocksTemple(x, z, 15 * sc) || nearFall(x, z, 2)) continue;
        const o = { s: sc, sx: sc * (ru() < 0.5 ? -1 : 1), sy: sc * (0.85 + ru() * 0.35), ry: (ru() - 0.5) * 0.5 };
        if (campDrop(x)) continue;
        Lm.place('env_understory_trees', x, wy - 0.2, campVista(x) ? z * 1.2 : z, o);
        const zu = campVista(x) ? z * 1.2 : z;
        shore.circles.push({ x: x - 3.8 * sc, z: zu, r: 2.4 * sc }, { x: x + 3.6 * sc, z: zu, r: 2.0 * sc });
      }
    }
    for (const h of HAND_TRUNKS[level.def?.id] ?? []) {   // (own placement, no random draws: the stream is kept)
      Lm.place(h.asset, h.x, wy - 0.4, h.z, { s: h.s, ry: h.ry, landmark: true });
      shore.circles.push({ x: h.x, z: h.z, r: 3.4 * h.s });
      pendants.push({ x: h.x, z: h.z });
    }
    // canopy ceiling: leafy undersides + lianas hanging into the top ~15% of the frame; gaps become god-ray gaps.
    // Variant B hangs bare ropes only; A (one leafy pendant) is used only where no other pendant hangs within
    // ~6 gameplay-plane units on screen.
    const cover = [];
    for (const x of strew(r, a, b, { step: [15, 24], gap: 0.3, gapLen: [8, 14], cluster: 0.1, clusterStep: [5, 7] })) {
      const sc = 0.8 + r() * 0.55;
      const z = -24 - r() * 12;
      if (low || blocksTemple(x, z, 12 * sc)) continue;   // low tier: the near ceiling frames the top alone
      const asset = pendantFree(x, z) ? 'env_liana_curtain' : 'env_liana_curtain_b';
      if (asset === 'env_liana_curtain') pendants.push({ x, z });
      const y = Math.max(14.8, L.skyline(x, 12) + 9.0) - 1.5 + r() * 5, o = { sx: sc * (0.8 + r() * 0.5) * (r() < 0.5 ? -1 : 1), sy: sc * (0.8 + r() * 0.5), sz: sc, ry: (r() - 0.5) * 0.7, rz: (r() - 0.5) * 0.12 };
      if (!openAbove) Lm.place(asset, x, y, z, o);
      cover.push([x - 7 * sc, x + 7 * sc]);
    }
    cover.sort((p, q) => p[0] - q[0]);
    for (let i = 0; i + 1 < cover.length; i++) {
      const g0 = cover[i][1], g1 = cover[i + 1][0];
      if (g1 - g0 > 2.5 && !gaps.some((g) => Math.abs(g.x - (g0 + g1) / 2) < 6)) gaps.push({ x: (g0 + g1) / 2, z: -26, w: Math.min(6, 1.5 + (g1 - g0) * 0.4) });
    }
    // low islands: the open water always terminates against something. Round 3: MIDLOW stands IN FRONT of the
    // atmosphere's z -21 water-mist band (z -15..-20) with a dark saturated grade, so islands and fern mounds read
    // as dark wet silhouettes with a lit top edge (they were milky ghosts inside the band). Never thinned.
    let x = a + r() * 10;
    while (x < b) {
      const z = -15.5 - r() * 4.5;
      if (!nearFall(x, z, -2)) {
        const s = 0.8 + r() * 0.5;
        // the island's palms would cut a temple silhouette (or stand right behind the hero's head, critic r4 x40):
        // a low fern island instead
        const crownTop = wy + 0.05 + 7.8 * s;
        const oldRule = blocksTemple(x, z, 4 * s) || inHeroLane(x + 1.5 * s, z, crownTop);
        if (oldRule || inHighLane(x + 1.5 * s, z, crownTop) || inHighLane(x - 1.5 * s, z, crownTop)) {
          if (!oldRule) r();   // (the island draws one more number: keep the stream of every later island)
          Li.place('env_fern_cluster_bg', x, wy - 0.1, z, { s: s * 1.15, sx: s * 1.5, ry: (r() - 0.5) * 0.5, landmark: true });
        } else Lii.place('env_island_mid', x, wy + 0.05, z, { s, sx: s * (r() < 0.5 ? -1 : 1), ry: (r() - 0.5) * 0.5, landmark: true });
        shore.circles.push({ x, z, r: 4.5 * s });
      }
      if (r() < 0.4) Li.place('env_fern_cluster_bg', x + 6 + r() * 5, wy - 0.1, -15 - r() * 4.5, { s: 0.8 + r() * 0.4, ry: (r() - 0.5) * 0.8 });
      x += 15 + r() * 10;
    }
    // sunken ruin wall landmark(s): grey-olive stone, drooping moss (no bright lips), and SUNK so that, seen from
    // the camera over that stretch, its broken top never lands within 1.5 units of a gameplay floor on screen
    for (const xr of strew(r, a + 30, b, { step: [70, 110], gap: 0.0, cluster: 0 })) {
      const z = -33 - r() * 4;
      if (low || nearFall(xr, z, 0) || blocksTemple(xr, z, 12)) continue;   // (6 k tris of masonry: high/med only)
      const sc = 0.9 + r() * 0.2;
      const y = wallBase(xr, z, 8 * sc, wy - 2.2);
      if (y === null) continue;
      Lm.place('env_ruin_wall_mid', xr, y, z, { s: sc, ry: (r() - 0.5) * 0.3 });
      placed.push(`wall@${xr.toFixed(0)},${y.toFixed(1)},${z.toFixed(0)}`);
      shore.boxes.push({ x0: xr - 7 * sc, z0: z - 1 * sc, x1: xr + 7 * sc, z1: z + 2 * sc });
    }
  }
  // ---------------------------------------------------------------- NEAR (z ≈ -10..-14.5): hero trunks, palms, ceiling
  // (kept in front of the atmosphere's first mist sheet at z -16 so trunk bases stay dark and wet)
  {
    const r = R(4);
    const Ln = mk('near', 'near', 50, { trans: 0.4, rim: 0.6 });
    const Lnp = mk('palmNear', 'palmNear', 50, { trans: 0.3, rim: 0.45 });
    const [a, b] = ext(-13);
    const trunks = [];
    // a trunk edge must not sit on a column / step edge on screen for a camera parked near it (critic p2r1 #3: the
    // x180 trunk grazed the stair's first step next to the hero): slide it up to ±3 until it clears
    const clearance = (x, z, hw) => {
      let m = Infinity;
      for (const dc of [-8, -4, 0, 4, 8]) {
        const cx = x + dc, e0 = screenX(x - hw, z, cx), e1 = screenX(x + hw, z, cx);
        for (const ex of L.edges) m = Math.min(m, Math.abs(e0 - ex), Math.abs(e1 - ex));
      }
      return m;
    };
    for (const x0 of strew(r, a + 4, b, { step: [28, 44], gap: 0.05, cluster: 0 })) {
      const z = -11.5 - r() * 3;
      if (blocksTemple(x0, z, 5)) continue;
      const fig = r() < 0.3;
      const sc = fig ? 0.55 + r() * 0.1 : 0.58 + r() * 0.14;
      let x = x0, best = -1;
      for (const d of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7]) {
        const c = clearance(x0 + d, z, 1.8 * sc);
        if (c >= 0.5) { x = x0 + d; break; }
        if (c > best) { best = c; x = x0 + d; }
      }
      const ry = r() * 6.28;
      // (early-b3, critic early-c1 "1-4 mooring posts: plain tall dark obelisks") in the gorge these water-level trunks
      // stand far under the high play strip: only a bare dark shaft of them showed, a monolith by the river. None there.
      if (level.def?.biome === 'gorge') continue;
      Ln.place(fig ? 'env_strangler_fig' : 'env_giant_trunk', x, wy - 0.3, z, { s: sc, ry });
      shore.circles.push({ x, z, r: (fig ? 3.4 : 3.6) * sc });
      trunks.push(x);
      pendants.push({ x, z });
    }
    // level start (round 3): the play strip begins at x = 0 — frame it with a colossal dark buttress trunk and a
    // mud / root bank closing the water on the left, instead of open water to the horizon
    if (!blocksTemple(-4.5, -8, 6) && level.def?.biome !== 'gorge') {
      Ln.place('env_giant_trunk', -4.2, wy - 0.3, -7.6, { s: 0.66, ry: 2.2, landmark: true });
      shore.circles.push({ x: -4.2, z: -7.6, r: 3.6 * 0.66 });
      pendants.push({ x: -4.2, z: -7.6 });
    }
    // env pieces the level def places by hand (props named env_*: the kit loader skips them, the environment builds
    // them in the plane their z falls in). Pass 2: the broken guardian's gate (env_ruin_gate) at x 146 replaces the
    // second, identical kit ruin_arch (critic p2r1 #2).
    for (const p of level.def?.props ?? []) {
      if (!p.name?.startsWith('env_') || !envAsset(p.name).length) continue;
      const Lp = p.z > -9 ? layers.shore ?? Ln : p.z > -18 ? Ln : p.z > -45 ? layers.mid : layers.back;
      // (tint: the olive mid-plane stone rule reads as a black stump under the NEAR grade; lift it a step)
      Lp.place(p.name, p.x, p.y, p.z, { s: p.s ?? 1, ry: p.ry ?? 0, landmark: true, tint: PROP_TINT[p.name] ?? 1 });
      placed.push(`${p.name}@${p.x}`);
      if (p.name === 'env_ruin_arch') {   // foam around the two piers, not under the opening
        const c = Math.cos(p.ry ?? 0) * 2.8 * (p.s ?? 1), sn = Math.sin(p.ry ?? 0) * 2.8 * (p.s ?? 1);
        for (const k of [-1, 1]) shore.circles.push({ x: p.x + k * c, z: p.z - k * sn, r: 1.1 * (p.s ?? 1) });
      } else shore.circles.push({ x: p.x, z: p.z, r: 3.2 * (p.s ?? 1) });
    }
    for (const x of strew(r, a, b, { step: [22, 36], gap: 0.25, gapLen: [10, 20], cluster: 0.2, clusterStep: [5, 8] })) {
      if (trunks.some((t) => Math.abs(t - x) < 6)) continue;
      let sc = 0.6 + r() * 0.25;
      const z = -10 - r() * 4;
      if (blocksTemple(x, z, 9 * sc)) continue;
      if (inHeroLane(x, z, wy - 0.2 + 12.8 * sc)) { sc = 1.05; if (inHeroLane(x, z, wy - 0.2 + 12.8 * sc)) continue; }
      if (inHighLane(x, z, wy - 0.2 + 12.8 * sc)) { r(); continue; }
      const ryN = (r() - 0.5) * 0.8;
      if (campDrop(x)) continue;
      Lnp.place('env_palm_cluster', x, wy - 0.2, campVista(x) ? z * 1.2 : z, { s: sc, ry: ryN });
      shore.circles.push({ x, z: campVista(x) ? z * 1.2 : z, r: 2.2 * sc });
    }
    for (const x of strew(r, a, b, { step: low ? [30, 44] : [20, 30], gap: 0.3, gapLen: [8, 14], cluster: 0.1, clusterStep: [6, 8] })) {
      const sc = 0.7 + r() * 0.35;
      // low tier (critic p2r2 #6): the mid colonnade is thinned there, so a leafy pendant end hangs alone against the
      // sky (a bare vine with two isolated leaf clusters at x40) — the low tier hangs the bare-rope variant only
      const asset = !low && pendantFree(x, -13) ? 'env_liana_curtain' : 'env_liana_curtain_b';
      if (asset === 'env_liana_curtain') pendants.push({ x, z: -13 });
      const y = Math.max(12.6, L.skyline(x, 10) + 7.2) - 0.5 + r() * 3, z = -12 - r() * 3, o = { sx: sc * (0.8 + r() * 0.5) * (r() < 0.5 ? -1 : 1), sy: sc * (0.8 + r() * 0.4), sz: sc, ry: (r() - 0.5) * 0.6, rz: (r() - 0.5) * 0.1 };
      if (!openAbove) Ln.place(asset, x, y, z, o);
    }
  }
  // ---------------------------------------------------------------- SHORE (z ≈ -3.6..-9): the water's edge
  {
    const r = R(5);
    const Ls = mk('shore', 'shore', 50, { trans: 0.25, rim: 0.5 });
    const [a, b] = ext(-6);
    // the shore is only ever seen through pits (the play strip hides everything this low behind it): dress the
    // water's edge where there is no ground in front, plus a margin for parallax and the clump's own width
    const seen = (x) => L.pits.some((p) => x > p.x0 - 4 && x < p.x1 + 4);
    for (const x of strew(r, a, b, { step: [7, 13], gap: 0.15, cluster: 0.35, clusterStep: [1.5, 3] })) {
      if (!seen(x)) continue;
      const sc = 0.6 + r() * 0.6, z = -4.5 - r() * 4;
      Ls.place('env_rocks_shore', x, wy - 0.2, z, { s: sc, ry: r() * 6.28, tint: 0.85 + r() * 0.15 });
      shore.circles.push({ x, z, r: 1.7 * sc });
    }
    // the level-start bank: mud, roots and ears around the foot of the framing trunk (always, all tiers)
    for (const [x, z, s] of [[-1.6, -4.4, 1.35], [-6.8, -5.2, 1.2], [-10.5, -6.5, 1.4]]) {
      Ls.place('env_shore_plants', x, wy + 0.05, z, { s, sx: s * (x < -5 ? -1 : 1), ry: (r() - 0.5) * 0.6, landmark: true });
      shore.circles.push({ x, z, r: 2.1 * s });
    }
    Ls.place('env_rocks_shore', -3.4, wy - 0.2, -5.0, { s: 1.1, ry: 1.3, landmark: true });
    for (const x of strew(r, a, b, { step: [5, 10], gap: 0.2, cluster: 0.3, clusterStep: [1.5, 3] })) {
      if (!seen(x)) continue;
      const s = 0.8 + r() * 0.5, z = -4.2 - r() * 4.5;
      Ls.place('env_shore_plants', x, wy + 0.05, z, { s, sx: s * (r() < 0.5 ? -1 : 1), ry: (r() - 0.5) * 1.0 });
      shore.circles.push({ x, z, r: 2.1 * s });
    }
  }
  // ---------------------------------------------------------------- FOREGROUND (z ≈ +4.8..+6.8): framing silhouettes
  // Bottom corners: a plant clump every 1-1.5 screens (a screen is ≈17 units of camera travel); leaf tips stay under
  // the floor line in screen space (frame bottom at z≈5.5 is y≈3.4 for a floor at 3). Top corners, occasionally:
  // a branch with hanging leaves, only where the level has no high platforms nearby.
  {
    const r = R(6);
    const Lg = mk('fg', 'fg', 24, { trans: 0.32, rim: 0.5, solidRim: 0.15 });   // 24-unit chunks: ≤ 2 of the 3 clumps drawn per frame
    // P2 (round 3): skip a clump whose on-screen footprint (≈ 6 units wide at z≈5.8, magnified ×1.5 on the
    // gameplay plane) covers a pit by more than 25 % for a camera centred on it or ±6 units away: the player must
    // always see where the drop is
    const pitCover = (x, z, s) => {
      let worst = 0;
      for (const dc of [-6, 0, 6]) {
        const cx = x + dc, x0 = screenX(x - 3 * s, z, cx), x1 = screenX(x + 3 * s, z, cx);
        let c = 0;
        for (const p of L.pits) c += Math.max(0, Math.min(x1, p.x1) - Math.max(x0, p.x0));
        worst = Math.max(worst, c / (x1 - x0));
      }
      return worst;
    };
    let x = -6 + r() * 6, side = 0;
    while (x < W + 12) {
      if (x > 1 && x < W - 1 && pitCover(x, 5.8, 1.1) > 0.25) { x += 1.5; continue; }
      const gt = L.groundTop(x);
      const base = gt === null ? 1.5 : Math.min(1.0, gt - 2.0);
      const z = 4.8 + r() * 2;
      const s = 0.95 + r() * 0.3;
      // pass 2 (critic p2r1 #4: the same monstera silhouette at x40 / x127 / x150): three clumps in rotation, each
      // mirrored at random, turned and tilted, so no two corners show the same silhouette
      const fgKind = ['env_fg_leaves', 'env_fg_leaves_b', 'env_fg_leaves_c'][side++ % 3];
      Lg.place(fgKind, x, base, z, { s, sx: s * (r() < 0.5 ? -1 : 1), sy: s * (0.9 + r() * 0.25), ry: (r() - 0.5) * 0.9, rz: (r() - 0.5) * 0.22 });
      x += r() < 0.25 ? 4 + r() * 3 : 16 + r() * 10;
    }
    // LIANA_SPEC §7.5: a rope's swing and release arcs climb to its pivot, into the band a hang covers (the hero
    // vanished behind one at the top of the camp's first release): no hang within a rope's reach. No lianas: unchanged.
    const ropes = level.def?.lianas || [];
    const nearRope = (xh) => ropes.some((l) => Math.abs(xh - (l.x + 0.5)) < l.len + 10);
    for (const xh of strew(r, 8, W - 8, { step: [40, 70], gap: 0.1, cluster: 0 })) {
      if (L.skyline(xh, 10) > 8 || nearRope(xh)) continue;
      placed.push(`hang@${xh.toFixed(0)}`);
      Lg.place('env_fg_hang', xh, 11.4, 5.4 + r() * 1.2, { s: 0.62 + r() * 0.12, sx: (0.62 + r() * 0.12) * (r() < 0.5 ? -1 : 1), ry: (r() - 0.5) * 0.4 });
    }
  }

  const stats = { meshes: 0, instances: 0, tris: 0, perLayer: {}, perAsset: {}, placed, pendants: pendants.length };
  for (const k of Object.keys(layers)) layers[k].build(group, stats);
  // (early-b1, critic early-c0 #20: "mid-plane ruin masses — untextured grey box stacks floating in haze") the sunken
  // ruin wall's stone is coursed: world-space blocks with dark joints and a per-block value, like the play masonry
  // …and the waterfall cliffs' stacked strata ("grey box stacks floating in haze"): undulating beds, joints, per-block value
  for (const l of Object.values(layers)) {
    for (const [k, m] of l.mats) {
      if (k.startsWith('env_ruin_wall_mid|')) courseRuinStone(m);
      else if (k.startsWith('env_cliff_falls')) courseRuinStone(m, { bw: 3.4, bh: 1.35, wob: 0.35, tag: 'cliffcourse' });
    }
  }
  scene.add(group);
  stats.tris = Math.round(stats.tris);
  for (const k in stats.perLayer) stats.perLayer[k] = Math.round(stats.perLayer[k] / 100) / 10;   // ktris
  for (const k in stats.perAsset) stats.perAsset[k] = Math.round(stats.perAsset[k] / 100) / 10;
  return {
    group,
    stats,
    layers,
    waterfalls,
    shore,
    gaps,
    landmarks: temples.map((t) => ({ x: t.x, z: t.z, s: t.s })),
    dispose() {
      scene.remove(group);
      group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
      for (const l of Object.values(layers)) for (const m of l.mats.values()) m.dispose();
    },
  };
}
