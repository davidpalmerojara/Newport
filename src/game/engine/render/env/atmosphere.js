// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/atmosphere.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Atmosphere & light for the jungle basin (artist B). Called by jungleEnvironment.js (artist A) with
//   ctx = { scene, camera, tier, waterY, renderer, level, sunDir }
// and returns { updaters, dispose, sun, hemi, sunDir, water, rays, mist, addShore*, stats }.
//
// Builds: lighting rig (hemisphere + shadowed, camera-following, texel-snapped sun), jungle height fog with
// golden in-scatter (patched fog chunks), sky dome, layered mist sheets, god rays + motes, jungle water
// (+ lily pads, lotus, drifting leaves, reeds) with foam at every shore it knows about.
// Draw calls: sky 1 + water 1 + water dressing 3–4 + mist 3–7 + rays 1 + motes 0–1 (+ 2 per visible waterfall).
import * as THREE from 'three';
import { T, solidRects } from '../../game/tilemap.js';
import { hasAsset, assetBounds } from '../../art/assets.js';
import { ENV, VISUAL_SUN, DEFAULT_SUN_DIR, cameraFocus, rng } from './envCommon.js';
import { installJungleFog, uninstallJungleFog } from './fogJungle.js';
import { createJungleSky } from './sky.js';
import { createJungleWater } from './waterJungle.js';
import { createWaterDressing } from './waterDressing.js';
import { createMist } from './mist.js';
import { createGodRays } from './rays.js';
import { createJungleWaterfall } from './waterfallJungle.js';

const Z_FRONT = 1.4, Z_BACK = -2.3;
// footprint radius at the waterline, per unit scale, when the kit isn't loaded yet
const FALLBACK_R = { rock_mossy_a: 0.7, rock_mossy_b: 0.6, ruin_pillar_a: 0.45, ruin_pillar_b: 0.6, jungle_tree_giant: 1.4, ruin_head: 1.1, palm_tree: 0.2, temple_stepped: 4 };

/**
 * Waterline footprints of the level's kit props — ONLY for props actually present in the scene (a clone named
 * after the asset standing at the def's x/z). The lab and the env hide 'jungle_tree_giant' (superseded by the
 * env trunks); registering its footprint anyway left a big, empty, breathing foam ring in front of the hero at
 * x≈74 (critic r2 #5). Props added to the scene after the atmosphere are picked up by resolveProps() later.
 */
function propFootprint(p) {
  const s = p.s ?? 1;
  const bb = hasAsset(p.name) ? assetBounds(p.name) : null;
  if (p.name === 'ruin_arch') {
    const half = bb ? (bb.max.x - bb.min.x) / 2 : 2.2;
    const leg = bb ? (bb.max.z - bb.min.z) / 2 : 0.6;
    const c = Math.cos(p.ry ?? 0);
    return [{ x: p.x - (half - leg) * s * c, z: p.z, r: leg * s * 1.05 }, { x: p.x + (half - leg) * s * c, z: p.z, r: leg * s * 1.05 }];
  }
  if (p.name === 'palm_tree') return [];
  // bounds are the whole silhouette (crowns, overhangs); the waterline footprint is much smaller
  const r = bb ? Math.min(Math.min(bb.max.x - bb.min.x, bb.max.z - bb.min.z) * 0.3, (FALLBACK_R[p.name] ?? 1) * 1.3) : FALLBACK_R[p.name];
  return r == null ? [] : [{ x: p.x, z: p.z, r: r * s }];
}
function propInScene(scene, p) {
  for (const o of scene.children) {
    if (o.name === p.name && o.visible && Math.abs(o.position.x - p.x) < 0.05 && Math.abs(o.position.z - p.z) < 0.05) return true;
  }
  return false;
}

/**
 * @param {{scene:THREE.Scene, camera:THREE.PerspectiveCamera, tier?:'low'|'med'|'high', waterY?:number,
 *          renderer?:THREE.WebGLRenderer, level?:object, sunDir?:THREE.Vector3,
 *          gaps?:Array<{x:number,z:number,w?:number}>, rayTopY?:number, shadowFocus?:()=>THREE.Vector3}} ctx
 */
/** Organic stand-in for a rectangular footprint: 3-5 overlapping jittered circles (seeded, deterministic). */
export function boxToCircles(x0, z0, x1, z1, seed = 1) {
  const r = rng(seed * 7919 + 13);
  const ex = (x1 - x0) / 2, ez = (z1 - z0) / 2, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const alongX = ex >= ez;
  const long = alongX ? ex : ez, short = Math.max(0.4, alongX ? ez : ex);
  const n = Math.max(1, Math.min(5, Math.round(long / short) + 1));
  if (n === 1) return [{ x: cx, z: cz, r: Math.max(ex, ez) * 0.95 }];
  const out = [];
  for (let i = 0; i < n; i++) {
    const f = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;              // -1..1 along the long axis
    const a = f * (long - short * 0.75) + (r() - 0.5) * short * 0.35;
    const b = (r() - 0.5) * short * 0.35;
    // ends a little smaller than the middle so the chain reads as one rounded mass
    const rad = short * (0.85 + r() * 0.3) * (1 - Math.abs(f) * 0.18);
    out.push(alongX ? { x: cx + a, z: cz + b, r: rad } : { x: cx + b, z: cz + a, r: rad });
  }
  return out;
}
let extBoxSeed = 0;

export function createAtmosphere(ctx) {
  const { scene, camera } = ctx;
  const tier = ctx.tier ?? 'high';
  const waterY = ctx.waterY ?? -3.2;
  const level = ctx.level;
  const map = level?.map;
  const W = map?.w ?? 200;
  const sunDir = (ctx.sunDir ?? DEFAULT_SUN_DIR).clone().normalize();
  const updaters = [];
  const disposers = [];
  const added = [];
  const add = (o) => { scene.add(o); added.push(o); return o; };

  // ---------------------------------------------------------------- fog (must exist before materials compile)
  installJungleFog({ waterY, sun: VISUAL_SUN, top: 0.42 });
  disposers.push(uninstallJungleFog);
  const prevFog = scene.fog, prevBg = scene.background;
  scene.fog = new THREE.Fog(ENV.fogCool, 24, 290);
  scene.background = new THREE.Color(ENV.fogCool);

  // ---------------------------------------------------------------- light rig
  // If the caller already built a rig (artist A's jungleEnvironment passes ctx.sun / ctx.hemi) we adopt it and
  // grade it to the atmosphere's colour script; otherwise we build and drive our own.
  let hemi = ctx.hemi, sun = ctx.sun;
  const ownRig = !sun;
  if (!hemi) { hemi = add(new THREE.HemisphereLight(ENV.hemiSky, ENV.hemiGround, 1.05)); hemi.name = 'env-hemi'; }
  hemi.color.set(ENV.hemiSky); hemi.groundColor.set(ENV.hemiGround); hemi.intensity = 1.05;
  const sm = tier === 'high' ? 2048 : tier === 'med' ? 1536 : 1024;
  if (ownRig) {
    sun = new THREE.DirectionalLight(ENV.sunLight, 2.75);
    sun.name = 'env-sun';
    sun.castShadow = true;
    sun.shadow.mapSize.set(sm, sm);
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -10, near: 1, far: 70 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    add(sun); add(sun.target);
    const focus = new THREE.Vector3();
    const followSun = () => {
      if (ctx.shadowFocus) focus.copy(ctx.shadowFocus()); else cameraFocus(camera, focus);
      const snap = 32 / sm;                                 // texel-snapped (no shimmering while scrolling)
      const fx = Math.round(focus.x / snap) * snap, fy = Math.round(focus.y / snap) * snap;
      sun.target.position.set(fx, fy, 0);
      sun.position.set(fx + sunDir.x * 30, fy + sunDir.y * 30, sunDir.z * 30);
    };
    followSun();
    updaters.push(followSun);
  }
  sun.color.set(ENV.sunLight); sun.intensity = 2.75;
  // critic p3r1 B#3 (x150: texel-sized dark squares in the moss curtain under the lip = the cap fringe's shadow
  // aliasing): widen the PCF Vogel disk from 1 to 2 texels (same 5 taps) so thin casters give a soft, not blocky, shade
  sun.shadow.radius = 2;
  // one visual sun for everyone: the caller's visualSunDir (leaf translucency etc.) is aligned in place
  if (ctx.visualSunDir?.isVector3) ctx.visualSunDir.copy(VISUAL_SUN);

  // ---------------------------------------------------------------- layer mist colour (colour script, critic r3 #5/#8)
  // The layer artist's per-plane height mist (envMaterials makeGrade → uMistColor, default PALETTE.fog, a pale
  // mint) is the in-scatter of B's atmosphere, so B tints it by depth: DEEP TEAL for the near/shore/midlow planes
  // (trunk feet standing in the water stay darker than the water behind them — no pale skirts) → mid teal →
  // the pale far haze. Runtime uniform values only (A's files are untouched); opt out with ctx.gradeLayerMist=false.
  if (ctx.layers && ctx.gradeLayerMist !== false) {
    const seen = new Set();
    const cNear = new THREE.Color(ENV.mistNear), cMid = new THREE.Color(ENV.mistMid), cFar = new THREE.Color(ENV.mistFar);
    const wp = new THREE.Vector3();
    ctx.layers.traverse((o) => {
      const g = o.material?.userData?.grade;
      if (!g?.uMistColor || seen.has(g)) return;
      seen.add(g);
      o.getWorldPosition(wp);
      let bs = null;
      if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); bs = o.boundingSphere; }
      else { if (o.geometry && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); bs = o.geometry?.boundingSphere; }
      const z = bs ? wp.z + bs.center.z : wp.z;
      const k1 = THREE.MathUtils.smoothstep(-z, 14, 40), k2 = THREE.MathUtils.smoothstep(-z, 45, 110);
      g.uMistColor.value.copy(cNear).lerp(cMid, k1).lerp(cFar, k2);
    });
  }

  // ---------------------------------------------------------------- sky
  const sky = createJungleSky({ sun: VISUAL_SUN, clouds: tier === 'low' ? 0 : 1 });
  add(sky.mesh); disposers.push(sky.dispose);

  // ---------------------------------------------------------------- water + shores
  const water = createJungleWater({ waterY, tier });
  add(water.mesh); disposers.push(water.dispose);
  const boxes = [], circles = [];
  if (map) {
    for (const rc of solidRects(map, T.SOLID)) if (rc.yBottom === 0) boxes.push({ x0: rc.x0 - 0.12, z0: Z_BACK - 0.12, x1: rc.x1 + 0.12, z1: Z_FRONT + 0.12 });
    for (const rc of solidRects(map, T.STONE)) if (rc.yBottom === 0) boxes.push({ x0: rc.x0, z0: -0.55, x1: rc.x1, z1: 0.55 });
  }
  // waterfall bases: the caller's actual placements (ctx.waterfalls: [{x, z, w}]) or the level def's
  for (const wf of ctx.waterfalls ?? level?.def?.waterfalls ?? []) {
    const w = wf.w ?? 3, z = wf.z ?? -30;
    circles.push({ x: wf.x, z: z + (ctx.layers ? 1.8 : 0.9), r: w * 0.55, kind: 1 });
    if (!ctx.waterfalls && !ctx.layers) circles.push(...boxToCircles(wf.x - w / 2 - 5, z - 7, wf.x + w / 2 + 5, z - 0.15, 99 + circles.length));
  }
  // kit props standing in the water: registered only once they are really in the scene
  const pendingProps = (level?.def?.props ?? []).filter((p) => p.y <= waterY + 1.05);
  const resolveProps = () => {
    for (let i = pendingProps.length - 1; i >= 0; i--) {
      const p = pendingProps[i];
      if (!propInScene(scene, p)) continue;
      pendingProps.splice(i, 1);
      for (const c of propFootprint(p)) { circles.push(c); water.addShoreCircle(c.x, c.z, c.r, 0); }
    }
  };
  for (const b of boxes) water.addShoreBox(b.x0, b.z0, b.x1, b.z1, 0.35);
  for (const c of circles) water.addShoreCircle(c.x, c.z, c.r, c.kind ?? 0);
  resolveProps();
  let propFrames = 0;
  updaters.push(() => { if (pendingProps.length && propFrames++ < 600 && propFrames % 20 === 1) resolveProps(); });
  // when the layer artist's shore layer exists (ctx.layers) it owns reeds; we keep pads, lotus and drifting leaves
  const dressing = createWaterDressing({ boxes, circles, xMin: -30, xMax: W + 30, waterY, tier, reeds: ctx.waterDressing?.reeds ?? !ctx.layers });
  add(dressing.group); disposers.push(dressing.dispose);

  // ---------------------------------------------------------------- mist
  const mist = createMist({ waterY, tier, camZ: camera.position.z, aspect: camera.aspect });
  add(mist.group); disposers.push(mist.dispose);

  // ---------------------------------------------------------------- god rays + motes
  // landmarks a broad far shaft should light: the caller's, or the layer artist's two temple silhouettes
  const landmarks = ctx.landmarks ?? [{ x: W * 0.88, z: -126, w: 12, y: waterY + 16 }, { x: W * 0.34, z: -126, w: 9, y: waterY + 12 }];
  const rays = createGodRays({ xMin: -20, xMax: W + 20, waterY, topY: ctx.rayTopY ?? (map ? map.h + 6 : 24), tier, gaps: ctx.gaps, landmarks, avoid: (ctx.waterfalls ?? level?.def?.waterfalls ?? []).map((f) => ({ x0: f.x - 15, x1: f.x + 15 })), pixelRatio: ctx.renderer?.getPixelRatio?.() ?? 1 });
  add(rays.group); disposers.push(rays.dispose);
  // hero shafts land on lit pools of water. Low tier: no pools at all (critic r3 #4 — the low-tier shafts are too
  // faint to justify a lit patch, and a pool without its shaft reads as a sand bank)
  water.setPools(tier === 'low' ? [] : rays.pools);

  // ---------------------------------------------------------------- waterfalls (graded jungle ribbons)
  // The legacy src/render/waterfall.js ribbon is flat cyan/white with alpha holes (critic r2 #1). If the caller
  // already placed legacy falls (objects named 'waterfall'), they are hidden and rebuilt with
  // waterfallJungle.js; a caller that builds createJungleWaterfall() itself (name 'env-waterfall') is left alone.
  const falls = [], hiddenFalls = [];
  scene.children.filter((o) => o.name === 'waterfall' && o.visible).forEach((o, i) => {
    const size = o.getObjectByName('waterfallRibbon')?.material?.uniforms?.uSize?.value;
    if (!size) return;
    o.visible = false; hiddenFalls.push(o);
    const f = createJungleWaterfall({ width: size.x, height: size.y, position: o.position, seed: i + 1, tier });
    add(f.group); falls.push(f);
  });
  if (!falls.length && ctx.buildWaterfalls) {
    for (const [i, w] of (ctx.waterfalls ?? []).entries()) {
      if (w.h == null || w.y == null) continue;
      const f = createJungleWaterfall({ width: w.w, height: w.h, position: new THREE.Vector3(w.x, w.y, w.z), seed: i + 1, tier });
      add(f.group); falls.push(f);
    }
  }
  disposers.push(() => { for (const f of falls) f.dispose(); for (const o of hiddenFalls) o.visible = true; });

  let poolsSeen = null;
  const tick = () => {
    const cx = camera.position.x;
    water.update(cx);
    mist.update(cx);
    if (water.visiblePools !== poolsSeen) { poolsSeen = water.visiblePools; mist.setPools(poolsSeen); }
  };
  updaters.push(tick);
  tick();

  return {
    updaters,
    sun, hemi, sunDir, visualSunDir: VISUAL_SUN.clone(),
    water, mist, rays, sky, dressing, waterfalls: falls,
    /**
     * Let other layers register things standing in the water so they get foam. External boxes (cliff feet, ruin
     * walls) are NOT drawn as boxes (critic r3 #2: a crisp white rectangle with a right-angle corner): they become
     * a chain of 3-5 overlapping, jittered circles along their long axis — an organic, lumpy footprint.
     */
    addShoreBox: (x0, z0, x1, z1) => { for (const c of boxToCircles(x0, z0, x1, z1, ++extBoxSeed)) water.addShoreCircle(c.x, c.z, c.r * 0.85, 0); },
    // churning (kind 1) rings are reserved for the waterfall impacts registered above: external footprints are
    // always a plain contact line + broken offshore foam
    // (their radii are generous bounds: shrunk to 0.8 so the contact foam hugs the silhouette — critic r3 #3)
    addShoreCircle: (x, z, r) => water.addShoreCircle(x, z, r * 0.8, 0),
    provides: ['sky', 'water', 'fog', 'mist', 'rays', 'motes', 'light-grade', 'waterfalls'],
    stats: () => ({ mistSheets: mist.sheets.length, shafts: rays.shafts.length, heroShafts: rays.shafts.filter((q) => q.hero).length, pools: rays.pools.length, waterfalls: falls.length, motes: rays.motes ? rays.motes.geometry.attributes.position.count : 0, ...dressing.counts, shoreBoxes: boxes.length, shoreCircles: circles.length }),
    dispose() {
      for (const o of added) scene.remove(o);
      for (const d of disposers) d();
      if (ownRig) sun.shadow.map?.dispose();
      scene.fog = prevFog; scene.background = prevBg;
    },
  };
}
