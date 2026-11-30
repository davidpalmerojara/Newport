// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/jungleEnvironment.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT — jungle environment entry point (everything that is not gameplay terrain/entities).
// Integration (one line in levelBuilder, when the lead swaps it in):
//   const env = await createJungleEnvironment({ scene, level, camera: game.camera.cam, tier, waterY: WATER_Y, renderer });
//   updaters.push(...env.updaters); game.sunDir = env.sunDir;   // env.sun is the shadow-casting DirectionalLight
// Builds: light rig (hemisphere + shadowed golden sun following the camera focus), the depth-layered backdrop
// (src/render/env/layers.js), waterfalls + cliffs, foreground framing — and delegates sky / water / fog / mist /
// god rays / motes / grade to artist B's src/render/env/atmosphere.js when it exists (guarded dynamic import).
// Without it, a fallback sky/water/fog from src/render keeps the scene complete.
import * as THREE from 'three';
import { PALETTE } from '../../art/palette.js';
import { createEnvLayers, LAYER_GRADES } from './layers.js';
import { envUniforms } from './envMaterials.js';
import { loadLeafAtlas } from './envAssets.js';
import { adoptBackgroundProps, adoptGameplayFlora, disposeGradedProps } from './propGrade.js';
import { disposeScene } from '../../engine/perf.js';
import { createKitLook } from './kitLook.js';
import { setMasonryLevel } from './masonryJungle.js';
import { createWaterfall } from '../waterfall.js';
import { createAtmosphere } from './atmosphere.js';
// (trimmed for davidpalmero.dev: only the world-1 jungle basin; the canopy / undercroft / gorge / causeway / dusk /
//  sanctum / summit / camp biomes and their modules are not vendored)

/** Where the camera looks: the game camera sits 2.2 above and 16.5 in front of its focus (z = 0). */
function focusOf(camera, out) {
  return out.set(camera.position.x, camera.position.y - 2.2, 0);
}

/**
 * @param {{scene:THREE.Scene, level:object, camera:THREE.PerspectiveCamera, tier?:'low'|'med'|'high', waterY?:number,
 *          renderer?:THREE.WebGLRenderer, focus?:()=>THREE.Vector3}} o
 * @returns {Promise<{updaters:Array<(t:number,dt:number)=>void>, dispose:()=>void, sunDir:THREE.Vector3,
 *          sun:THREE.DirectionalLight, hemi:THREE.HemisphereLight, visualSunDir:THREE.Vector3, stats:object}>}
 */
export async function createJungleEnvironment({ scene, level, camera, tier = 'high', waterY = -3.2, renderer, focus } = {}) {
  const updaters = [];
  const disposers = [];
  const owned = [];
  const add = (o) => { scene.add(o); owned.push(o); return o; };
  setMasonryLevel(level?.def?.id);   // (the ground masonry's per-level seed: reliefs / value jitter / stains)

  // ---------------------------------------------------------------- light rig
  // Lighting sun: golden key from the upper left, in front of the plane (lights the gameplay faces).
  // Visual sun: low behind the canopy (upper left) — sky glow, god rays, leaf translucency.
  const sunDir = new THREE.Vector3(-0.5, 0.75, 0.45).normalize();
  const visualSunDir = new THREE.Vector3(-0.55, 0.42, -0.72).normalize();
  const hemi = add(new THREE.HemisphereLight(PALETTE.hemiSky, PALETTE.hemiGround, 1.1));
  const sun = new THREE.DirectionalLight(PALETTE.sunLight, 2.6);
  sun.name = 'env-sun';
  sun.castShadow = true;
  const sm = tier === 'high' ? 2048 : tier === 'med' ? 1536 : 1024;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -10, near: 1, far: 70 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  add(sun); add(sun.target);
  const _f = new THREE.Vector3();
  updaters.push(() => {
    const f = focus ? focus() : focusOf(camera, _f);
    const snap = 32 / sm; // texel snapping: no shadow shimmer while scrolling
    const fx = Math.round(f.x / snap) * snap, fy = Math.round(f.y / snap) * snap;
    sun.target.position.set(fx, fy, 0);
    sun.position.set(fx + sunDir.x * 30, fy + sunDir.y * 30, sunDir.z * 30);
  });
  // back-sun direction in view space for foliage translucency
  updaters.push(() => {
    camera.updateMatrixWorld();
    envUniforms.uBackSunView.value.copy(visualSunDir).transformDirection(camera.matrixWorldInverse);
  });

  // ---------------------------------------------------------------- layers
  const canopy = false, gorge = false;
  const layers = await createEnvLayers({ scene, level, camera, tier, waterY, vault: null });
  disposers.push(() => layers.dispose());

  // ---------------------------------------------------------------- waterfalls (ribbon + foam + splash)
  const wfMod = { createWaterfall };
  if (wfMod) {
    layers.waterfalls.forEach((w, i) => {
      const wf = wfMod.createWaterfall({ width: w.w, height: w.h, position: new THREE.Vector3(w.x, w.y, w.z), seed: i + 1 });
      add(wf.group);
      updaters.push((t) => wf.update(t));
    });
  }

  // ---------------------------------------------------------------- atmosphere (artist B) or fallback
  const ctx = {
    scene, camera, tier, waterY, renderer, level, sunDir, visualSunDir, sun, hemi, layers: layers.group,
    waterfalls: layers.waterfalls.map((w) => ({ x: w.x, z: w.z, w: w.w })),
    gaps: layers.gaps,                 // canopy clearings; the first ones frame the temple landmarks
    landmarks: layers.landmarks,       // [{x, z, s}] temple silhouettes (keep mist/rays from washing them out)
    shadowFocus: focus,
    mistY: layers.mistY,
  };
  const makeAtm = createAtmosphere;
  const atm = makeAtm ? await makeAtm(ctx) : null;
  if (atm) {
    updaters.push(...(atm.updaters ?? []));
    if (atm.dispose) disposers.push(atm.dispose);
    // foam where the backdrop stands in the water
    for (const c of layers.shore.circles) atm.addShoreCircle?.(c.x, c.z, c.r, 0);
    for (const b of layers.shore.boxes) atm.addShoreBox?.(b.x0, b.z0, b.x1, b.z1);
  }
  // Pieces the atmosphere module declares it provides (default: all of its domain when it loads).
  const provides = new Set(atm ? (atm.provides ?? ['sky', 'water', 'fog']) : []);
  if (!provides.has('fog')) {
    scene.fog = new THREE.Fog(new THREE.Color(PALETTE.fog).lerp(new THREE.Color(PALETTE.skyHorizon), 0.3), 40, 230);
    scene.background = new THREE.Color(PALETTE.skyHorizon);
  }
  if (!provides.has('sky')) {
    const skyMod = null;   // (trimmed: the atmosphere provides the sky)
    if (skyMod) {
      const sky = skyMod.createSky({ sunDir: visualSunDir });
      add(sky.mesh);
      updaters.push((t) => { sky.mesh.position.x = camera.position.x; sky.mesh.updateMatrix(); sky.update(t); });
    }
  }
  if (!provides.has('water')) {
    const waterMod = null;   // (trimmed: the atmosphere provides the water)
    if (waterMod) {
      const W = level.width ?? level.map.w;
      const water = waterMod.createWater({ width: W + 320, depth: 260, center: [W / 2, -90], y: waterY, shores: [], sunDir: visualSunDir });
      add(water.mesh);
      updaters.push((t) => water.update(t));
    }
  }

  // ---------------------------------------------------------------- background kit props adopt the colour script
  // Level props at z ≤ -4 (pillars, temple_stepped, arches, palms…) get graded material clones so they sit in their
  // depth plane instead of reading as bright platforms. Props may be added after the environment (levelBuilder
  // order), so the pass re-runs for the first couple of seconds (idempotent, cheap).
  const ownedSet = new Set(owned);
  ownedSet.add(layers.group);
  const adopted = adoptBackgroundProps(scene, level, LAYER_GRADES, { owned: ownedSet });
  if (adopted) console.info(`[env] graded ${adopted} background kit props`);
  // gameplay-plane flora (ferns / broad leaves / grass tufts of the level builder): soft volume normals + env grade
  adoptGameplayFlora(scene, { owned: ownedSet });
  // the shared kit (rope bridges, glyph signs, platform runes, relic blocks, the goal totem): restyled in place
  // (kitLook.js; the bridges are built here, before the level builder adds its own, which the pass then hides)
  const kitLook = createKitLook({ scene, level });
  if (kitLook.group) ownedSet.add(kitLook.group);
  disposers.push(() => kitLook.dispose());
  kitLook.pass();
  // the entities spawn after the environment: restyle them at the first renders — the renderer's warm-up frame during
  // the level load (prewarm) is the first, so the new looks compile there and nothing pops in on the first frames
  const prevOBR = scene.onBeforeRender;
  let kitRenders = 0;
  scene.onBeforeRender = function (...a) { prevOBR?.apply(this, a); if (kitRenders < 3) { kitRenders++; kitLook.pass(); } };
  disposers.push(() => { scene.onBeforeRender = prevOBR; });
  let adoptFrames = 0;
  updaters.push(() => {
    if (adoptFrames > 150) return;
    if (adoptFrames++ % 30 === 0) { adoptBackgroundProps(scene, level, LAYER_GRADES, { owned: ownedSet }); adoptGameplayFlora(scene, { owned: ownedSet }); kitLook.pass(); }
  });
  disposers.push(disposeGradedProps);

  return {
    updaters,
    sunDir,
    visualSunDir,
    sun,
    hemi,
    stats: layers.stats,
    layers,
    atmosphere: atm,
    dispose() {
      for (const d of disposers) { try { d(); } catch (e) { console.warn('[env] dispose', e); } }
      // free what we own BEFORE taking it out of the scene: Game.dispose() frees the scene's GPU buffers after this
      // runs, so the sun's shadow map (colour + depth, 1024–2048²) and the owned meshes leaked on every level load
      for (const o of owned) { disposeScene(o); scene.remove(o); }
    },
  };
}
