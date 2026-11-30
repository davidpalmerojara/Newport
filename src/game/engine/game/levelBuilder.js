// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/levelBuilder.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Builds the 3D presentation of a parsed level: masonry chunks with moss caps, flora dressing,
// jungle backdrop, water pool, sky, light shafts and the sun/shadow rig that follows the camera.
//
// Draw-call / triangle budget (see docs in engine/perf.js; targets < 180 calls, < 400k tris, <= 25 programs):
//   • static terrain is MERGED per x-segment and material (rock + moss cap) instead of 2 meshes per solid rect
//   • instanced dressing (tufts, flowers, ferns, broad leaves, vines, rope planks) is split into x-segments so the
//     camera AND the shadow camera frustum-cull what is off screen (a full-level InstancedMesh is never culled)
//   • the shadow frustum is fitted to the camera view (receivers only) and texel-snapped in LIGHT space
//   • deep-background kit props do not cast shadows (their shadow can only land on other background props,
//     the water and the backdrop, none of which receive); the low tier also drops flora shadows
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../art/palette.js';
import { buildGroundChunk, groundChunkGeometries, terrainMaterials } from '../render/terrain.js';
import { createGrassTufts, createFlowers, createPollen } from '../render/foliage.js';
import { createFerns, createBroadLeaves, createVines, createGodRays, createButterflies } from '../render/jungleFlora.js';
import { createJungleEnvironment } from '../render/env/jungleEnvironment.js';
import { createGroundMaterials, applyGroundLook } from '../render/env/groundLook.js';
import { solidRects, T } from './tilemap.js';
import * as assetsMod from '../art/assets.js';
// (trimmed for davidpalmero.dev: no canopy boughs, thorns or beasts; world-1 jungle basin only)


export const Z_FRONT = 1.4, Z_BACK = -2.3;
export const WATER_Y = -3.2;

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const SEG = 24;          // x-segment width (world units) for instanced dressing (~1 screen)
const TERRAIN_SEG = 24;  // x-segment width for merged terrain

/** Split `spots` into x-segments and build one mesh per segment with `create(list)`; all share one material. */
function chunked(spots, create, seg = SEG, pad = 0.6) {
  const buckets = new Map();
  for (const sp of spots) {
    const k = Math.floor(sp.x / seg);
    let b = buckets.get(k);
    if (!b) buckets.set(k, (b = []));
    b.push(sp);
  }
  const grp = new THREE.Group();
  let mat = null;
  for (const list of buckets.values()) {
    const m = create(list);
    if (mat) m.material = mat; else mat = m.material;
    if (m.isInstancedMesh) { m.computeBoundingSphere(); m.boundingSphere.radius += pad; }   // wind sway margin
    m.matrixAutoUpdate = false;
    grp.add(m);
  }
  return grp;
}

/** Shadow-map rig: the sun's orthographic frustum is fitted to what the camera sees (receivers between zNear and
 *  zFar), sized once per camera distance/aspect, and moved in whole shadow texels in light space (no shimmer). */
function shadowFitter(sun, sunDir, game, mapSize, { zNear = -6.5, zFar = 3.8, margin = 0.9 } = {}) {
  const lz = sunDir.clone().normalize();
  const lx = new THREE.Vector3(0, 1, 0).cross(lz).normalize();
  const ly = lz.clone().cross(lx);
  const sc = sun.shadow.camera;
  const _p = new THREE.Vector3(), _d = new THREE.Vector3(), _t = new THREE.Vector3();
  let key = '', cx = 0, cy = 0, texX = 0.02, texY = 0.02;
  function fit() {
    const cam = game.camera.cam, f = game.camera.focus;
    // camera pose relative to its focus is translation-invariant (camera.js): sample it at the current focus
    cam.updateMatrixWorld();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 4; i++) {
      _d.set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, 0.5).unproject(cam).sub(cam.position).normalize();
      for (const z of [zNear, zFar]) {
        const t = (z - cam.position.z) / _d.z;
        _p.copy(cam.position).addScaledVector(_d, t).sub(f);
        const a = _p.dot(lx), b = _p.dot(ly);
        x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b);
      }
    }
    const hx = (x1 - x0) / 2 + margin, hy = (y1 - y0) / 2 + margin;
    cx = (x0 + x1) / 2; cy = (y0 + y1) / 2;
    Object.assign(sc, { left: -hx, right: hx, top: hy, bottom: -hy, near: 1, far: 75 });
    sc.updateProjectionMatrix();
    texX = (2 * hx) / mapSize; texY = (2 * hy) / mapSize;
  }
  return () => {
    const gc = game.camera, f = gc.focus;
    const k = `${gc.dist.toFixed(2)}|${gc.cam.aspect.toFixed(3)}`;
    if (k !== key) { key = k; fit(); }
    const a = Math.round((f.dot(lx) + cx) / texX) * texX;
    const b = Math.round((f.dot(ly) + cy) / texY) * texY;
    _t.copy(lx).multiplyScalar(a).addScaledVector(ly, b).addScaledVector(lz, f.dot(lz));
    sun.target.position.copy(_t);
    sun.position.copy(_t).addScaledVector(lz, 32);
    sun.target.updateMatrixWorld();
  };
}

/** Water foam ellipses around the kit props that stand in the pool (pillars, rocks, arch legs, trees, heads). */
const WADERS = new Set(['rock_mossy_a', 'rock_mossy_b', 'ruin_pillar_a', 'ruin_pillar_b', 'ruin_arch', 'jungle_tree_giant', 'ruin_head']);
function propShores(def, assets, A) {
  const out = [];
  for (const p of def.props || []) {
    if (!WADERS.has(p.name) || p.y > WATER_Y + 0.2 || p.z < -24) continue;
    const s = p.s ?? 1;
    const bb = assets?.has(p.name) ? A?.assetBounds?.(p.name) : null;
    const sx = bb ? bb.max.x - bb.min.x : 1.4, sz = bb ? bb.max.z - bb.min.z : 1.4;
    if (p.name === 'ruin_arch') {
      const half = sx / 2, leg = sz / 2, c = Math.cos(p.ry ?? 0);
      for (const sg of [-1, 1]) out.push({ x: p.x + sg * (half - leg) * s * c, z: p.z, rx: leg * s * 1.1, rz: leg * s * 1.1 });
      continue;
    }
    // the giant tree's bounds are its canopy: its foam ring hugs the root flare instead
    const r = p.name === 'jungle_tree_giant' ? 1.1 * s : Math.min(sx, sz) * 0.4 * s;
    out.push({ x: p.x, z: p.z, rx: r, rz: r });
  }
  return out;
}

export async function buildLevelScene(game, level, { tier }) {
  const scene = game.scene;
  const map = level.map;
  const r = rng(level.def.seed ?? 1234);
  const updaters = [];
  const low = tier === 'low';

  // deco suppression (LIANA_SPEC §7.5): no hanging deco vine within 1.5 of a liana column whose span overlaps the rope's
  // rows — on screen only one kind of hanging line is interactive. (No lianas: undefined, every stream unchanged.)
  const ropes = (level.def.lianas || []).map((l) => ({ x: l.x + 0.5, y0: l.y - l.len - 0.5, y1: l.y + 1 }));
  const nearLiana = ropes.length ? (x, y0, y1) => ropes.some((c) => Math.abs(x - c.x) < 1.5 && y0 < c.y1 && y1 > c.y0) : undefined;

  // ---- terrain ----
  // One rock mesh + one moss-cap mesh per TERRAIN_SEG-wide x-segment (the masonry is evaluated per pixel in world
  // space, so merging changes nothing visually). Stone ('%') columns share the rock material and merge too.
  const rects = solidRects(map, T.SOLID);
  const terrain = new THREE.Group();
  terrain.name = 'terrain';
  const segs = new Map();
  const segFor = (x0, x1) => { const k = Math.floor((x0 + x1) / 2 / TERRAIN_SEG); let b = segs.get(k); if (!b) segs.set(k, (b = { rock: [], grass: [], bark: [] })); return b; };
  rects.forEach((rc, i) => {
    const yBottom = rc.yBottom === 0 ? WATER_Y - 1.5 : rc.yBottom;
    const g = groundChunkGeometries({ x0: rc.x0, x1: rc.x1, yTop: rc.yTop, yBottom, z0: Z_BACK, z1: Z_FRONT, seed: i * 3 + 1, ends: true, cap: rc.topExposed, noVine: nearLiana });
    const b = segFor(rc.x0, rc.x1);
    b.rock.push(g.rock);
    if (g.grass) b.grass.push(g.grass);
  });
  // carved stone blocks ('%'): capless masonry columns
  solidRects(map, T.STONE).forEach((rc, i) => {
    const g = groundChunkGeometries({ x0: rc.x0 + 0.02, x1: rc.x1 - 0.02, yTop: rc.yTop, yBottom: rc.yBottom, z0: -0.55, z1: 0.55, seed: 90 + i, cap: false });
    segFor(rc.x0, rc.x1).rock.push(g.rock);
  });
  const tm = terrainMaterials();
  for (const b of segs.values()) {
    for (const [list, mat] of [[b.rock, tm.rock], [b.grass, tm.grass]]) {
      if (!list.length) continue;
      const geo = list.length === 1 ? list[0] : mergeGeometries(list, false);
      if (list.length > 1) for (const g of list) g.dispose();
      geo.computeBoundingSphere();
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false;
      terrain.add(m);
    }
  }
  scene.add(terrain);
  // jungle ground look (mottled moss cap + wet, darker rock toward the water) from the environment pass
  applyGroundLook(terrain, createGroundMaterials({ waterY: WATER_Y, tier }));
  // ---- dressing on exposed tops ----
  const tuftsAll = [], flowersAll = [], fernsAll = [], broadAll = [], vinesAll = [];
  const surf = [];
  for (let tx = 0; tx < map.w; tx++) for (let ty = 0; ty < map.h; ty++) {
    if (map.get(tx, ty) === T.SOLID && !map.isSolid(tx, ty + 1) && map.get(tx, ty + 1) !== T.ONEWAY) surf.push({ tx, ty: ty + 1 });
  }
  const sink = { push() {} };   // hazard cells get no dressing (the bramble must be the only thing drawn there);
  const beastFloor = new Set();
  for (const s of surf) {        // the rng is still consumed so the dressing elsewhere keeps its layout
    const x = s.tx + 0.5, y = s.ty;
    const haz = map.get(s.tx, s.ty) === T.SPIKE, bf = beastFloor.has(`${s.tx},${s.ty}`);
    const near = haz || bf || map.get(s.tx - 1, s.ty) === T.SPIKE || map.get(s.tx + 1, s.ty) === T.SPIKE;
    // thorn cell: nothing; its neighbours: low grass only (tall ferns/flowers would blur the bramble's silhouette); a
    // beast's floor: nothing either (a tuft in front of a frog hides it on a phone)
    const tufts = haz || bf ? sink : tuftsAll, vines = haz ? sink : vinesAll;
    const flowers = near ? sink : flowersAll, ferns = near ? sink : fernsAll, broad = near ? sink : broadAll;
    if (r() < 0.9) tufts.push({ x: x + (r() - 0.5) * 0.8, y, z: Z_FRONT - 0.15 - r() * 0.3, s: 0.8 + r() * 0.6 });
    if (r() < 0.5) tufts.push({ x: x + (r() - 0.5) * 0.8, y, z: Z_BACK + 0.4 + r() * 1.2, s: 0.9 + r() * 0.6 });
    if (r() < 0.22) flowers.push({ x: x + (r() - 0.5) * 0.8, y, z: Z_BACK + 0.4 + r() * 1.4, s: 0.9 + r() * 0.5 });
    if (r() < 0.35) ferns.push({ x: x + (r() - 0.5) * 0.6, y, z: Z_BACK + 0.35 + r() * 0.5, s: 1 + r() * 0.8 });
    if (r() < 0.12) broad.push({ x: x + (r() - 0.5) * 0.6, y, z: Z_BACK + 0.25 + r() * 0.3, s: 1.1 + r() * 0.9 });
    // hang vines from ledge fronts where there is a drop below
    if (r() < 0.14 && !map.isSolid(s.tx, s.ty - 2)) {
      const v = { x: x + (r() - 0.5) * 0.5, y: s.ty - 0.15, z: Z_FRONT + 0.12, len: 1.2 + r() * 2.2 };
      (nearLiana?.(v.x, v.y - v.len, v.y) ? sink : vines).push(v);   // (not beside a liana: §7.5)
    }
  }
  // segmented so the frustum (and the shadow camera) cull what is off screen; the low tier drops flora shadows
  const floraShadow = (grp) => { if (low) grp.traverse((o) => { o.castShadow = false; }); return grp; };
  const flowerCols = [PALETTE.flowerMagenta, PALETTE.flowerRed, PALETTE.flowerOrange, PALETTE.flowerWhite, PALETTE.flowerViolet];
  if (tuftsAll.length) scene.add(chunked(tuftsAll, createGrassTufts));
  if (flowersAll.length) scene.add(floraShadow(chunked(flowersAll, (l) => createFlowers(l, flowerCols))));
  if (fernsAll.length) scene.add(floraShadow(chunked(fernsAll, createFerns)));
  if (broadAll.length) scene.add(floraShadow(chunked(broadAll, createBroadLeaves)));
  if (vinesAll.length) scene.add(floraShadow(chunked(vinesAll, createVines, SEG, 0.2)));

  // ---- environment: sky, depth layers, water, waterfalls + cliffs, mist, god rays, light rig (src/render/env) ----
  const W = map.w;
  const env = await createJungleEnvironment({ scene, level, camera: game.camera.cam, tier, waterY: WATER_Y, renderer: game.renderer, focus: () => game.camera.focus });
  updaters.push(...env.updaters);
  game.sunDir = env.sunDir;
  game.env = env;
  const sun = env.sun;
  // keep the gameplay-tuned shadow fit (camera-view frustum, light-space texel snapping) on the env sun;
  // it runs after the env's own follow so it has the final word on the shadow camera
  const sm = sun.shadow.mapSize.x;
  const fitShadow = shadowFitter(sun, env.sunDir, game, sm);
  fitShadow();
  updaters.push(fitShadow);
  if (!low) {
    const pollen = createPollen({ count: 70, area: { x0: -16, x1: 16, y0: 0, y1: 10, z0: -4, z1: 4 } });
    pollen.setPixelRatio(game.renderer.getPixelRatio());
    // pollen follows the camera (it is a local ambient effect)
    updaters.push(() => { pollen.points.position.x = game.camera.focus.x; pollen.points.position.y = game.camera.focus.y - 4; });
    scene.add(pollen.points);
    const flies = createButterflies(4, { x0: 4, x1: W - 4, y0: 2, y1: 7, z0: -1.5, z1: 1.5 });
    scene.add(flies.group);
    updaters.push((t) => flies.update(t));
  }

  // foam / shallows where the gameplay terrain and pool props meet the water
  const atm = env.atmosphere;
  if (atm) {
    for (const rc of rects) if (rc.yBottom === 0) atm.addShoreBox?.(rc.x0 - 0.3, Z_BACK - 0.3, rc.x1 + 0.3, Z_FRONT + 0.3);
    for (const sh of propShores(level.def, game.assets, assetsMod)) atm.addShoreCircle?.(sh.x, sh.z, Math.max(sh.rx, sh.rz), 0);
  }
  // ---- one-way planks ('='): kit rope-bridge segments, instanced (one draw call per sub-mesh) ----
  // The kit's front hand-rope (z ≈ +0.55, ≈0.9 above the deck) crossed the hero's hips and the coins on every bridge
  // (QA P2-7): the front rope and posts are squashed to knee height (≈0.4); the back rail keeps the bridge's silhouette.
  function lowFrontRail(g, mw) {
    const out = g.clone(), pos = out.attributes.position, inv = mw.clone().invert(), v = new THREE.Vector3();
    out.userData = {};   // (clone() shares the kit template's userData: its `persistent` flag kept every level's copy alive)
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      if (v.z > 0.25 && v.y > 0.12) { v.y = 0.12 + (v.y - 0.12) * 0.42; v.applyMatrix4(inv); pos.setXYZ(i, v.x, v.y, v.z); }
    }
    pos.needsUpdate = true; out.computeBoundingSphere();
    return out;
  }
  if (game.assets?.has('rope_bridge_segment')) {
    const tiles = [];
    for (let ty = 0; ty < map.h; ty++) for (let tx = 0; tx < map.w; tx++) if (map.get(tx, ty) === T.ONEWAY) tiles.push(tx, ty);
    const src = game.assets.clone('rope_bridge_segment'); src.updateMatrixWorld(true);
    const M = new THREE.Matrix4();
    const bySeg = new Map();   // x-segments: culled like the rest of the dressing
    for (let i = 0; i < tiles.length; i += 2) {
      const k = Math.floor(tiles[i] / SEG);
      let b = bySeg.get(k); if (!b) bySeg.set(k, (b = []));
      b.push(tiles[i], tiles[i + 1]);
    }
    src.traverse((m) => {
      if (!m.isMesh || !tiles.length) return;
      const geo = lowFrontRail(m.geometry, m.matrixWorld);
      for (const list of bySeg.values()) {
        const im = new THREE.InstancedMesh(geo, m.material, list.length / 2);
        for (let i = 0; i < list.length; i += 2) im.setMatrixAt(i / 2, M.makeTranslation(list[i] + 0.5, list[i + 1] + 0.93, 0).multiply(m.matrixWorld));
        if (m.customDepthMaterial) im.customDepthMaterial = m.customDepthMaterial;
        im.castShadow = true; im.receiveShadow = true;
        im.computeBoundingSphere();
        im.matrixAutoUpdate = false;
        scene.add(im);
      }
    });
  }
  // ---- set dressing: Blender-kit props listed in the level def ({name, x, y, z, s, ry}); purely visual ----
  if (game.assets && level.def.props) {
    for (const pr of level.def.props) {
      if (!game.assets.has(pr.name) || (low && pr.hi)) continue;
      const o = game.assets.clone(pr.name);
      o.position.set(pr.x, pr.y, pr.z); o.scale.setScalar(pr.s ?? 1); o.rotation.y = pr.ry ?? 0;
      // light travels toward -z: a prop behind the play strip can only shadow things even further back (other
      // props — the water and backdrop do not receive), so deep ones skip the shadow pass (low tier: all bg props)
      if (pr.z <= (low ? Z_BACK - 1 : -8)) o.traverse((m) => { if (m.isMesh) m.castShadow = false; });
      scene.add(o);
    }
  }
  return { updaters, sun };
}
