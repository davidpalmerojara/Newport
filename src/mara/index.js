// Mara for davidpalmero.dev — public entry (contract in docs/AVENTURA.md, details in docs/MARA.md).
//
//   const mara = await createMara(ctx, { url, groundAt, look, seed })
//   ctx.scene.add(mara.object3d)
//   mara.update(dt)                      // once per frame (the director)
//   mara.play('walkTo', { point })       // → Promise
//   mara.setLocomotion({ vx, vy, grounded, facing, ... })   // game mode (same inputs as the game's HeroRig)
import { loadHero, DEFAULT_HERO_URL } from './vendor/heroRig.js';
import { Mara, GEOM, GRIP, MASK, blendPose } from './mara.js';
import { updateSharedUniforms, sharedUniforms, setShaderQuality } from './vendor/materials.js';
import * as core from './actions/core.js';
import * as cam from './actions/camera.js';
import * as rope from './actions/rope.js';
import * as desk from './actions/desk.js';
import { installScrub } from './scrub.js';

export const ACTIONS = {
  idle: core.idle,
  walkTo: core.walkTo,
  turnTo: core.turnTo,
  lookAround: core.lookAround,
  glance: core.glance,
  wave: core.wave,
  jumpDown: core.jumpDown,
  fall: core.fall,
  dive: core.fall,
  land: core.land,
  takeOutCamera: cam.takeOutCamera,
  aimCamera: cam.aimCamera,
  shoot: cam.shoot,
  putAwayCamera: cam.putAwayCamera,
  grabLiana: rope.grabLiana,
  descendLiana: rope.descendLiana,
  letGoLand: rope.letGoLand,
  hang: rope.hang,
  sitDown: desk.sitDown,
  type: desk.type,
  think: desk.think,
  closeLaptop: desk.closeLaptop,
  standUp: desk.standUp,
};
Mara.prototype.actions = ACTIONS;
installScrub(Mara.prototype);

/** Default timings of every action (each action also takes overrides in its opts). */
export const TIMINGS = { ...core.T_CORE, ...cam.T_CAMERA, ...rope.T_ROPE, ...desk.T_DESK };

/**
 * Load the hero once and build Mara.
 * @param {object} ctx director context (only ctx.groundAt / ctx.quality.tier / ctx.assets.maraUrl are read, if present)
 * @param {object} [opts]
 * @param {string} [opts.url]           hero.glb URL (default /assets/mara/hero.glb)
 * @param {object} [opts.gltf]          an already-loaded GLTF (skips the fetch)
 * @param {'toon'|'standard'} [opts.look] toon = game shading + rim (default); standard = the GLB's PBR vertex colours
 * @param {boolean} [opts.outline]      inverted-hull ink outline (default true)
 * @param {(x:number, z:number) => number} [opts.groundAt] ground height under a point (world); default y = 0
 * @param {number} [opts.seed]          deterministic idle / variation choices
 * @param {boolean} [opts.autoIdle]     run the idle behaviour whenever no action plays (default true)
 */
export async function createMara(ctx = {}, opts = {}) {
  const tier = typeof ctx.quality === 'string' ? ctx.quality : ctx.quality?.tier;
  if (tier === 'low') setShaderQuality('low');
  const rig = await loadHero({ url: opts.url ?? ctx.assets?.maraUrl ?? DEFAULT_HERO_URL, gltf: opts.gltf, look: opts.look, outline: opts.outline, receiveShadow: opts.receiveShadow });
  const mara = new Mara(rig, { groundAt: opts.groundAt ?? ctx.groundAt, ...opts });
  for (const m of rig.meshes) m.castShadow = opts.castShadow ?? m.castShadow;
  return mara;
}

export { Mara, GEOM, GRIP, MASK, blendPose, updateSharedUniforms, sharedUniforms };
export { createCameraProp } from './props/camera.js';
export { createLaptopProp } from './props/laptop.js';
export { createRope } from './props/rope.js';
export { createSeat } from './props/seat.js';
