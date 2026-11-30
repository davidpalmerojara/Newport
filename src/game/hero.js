// The hero the level runs with.
//
// The portfolio shares ONE Mara between every scene (docs/AVENTURA.md, src/mara/index.js): when the page hands its Mara in
// (ctx.mara), the level drives it through mara.setLocomotion() — the same state object HeroRig.update() takes (vx, vy,
// grounded, runSpeed, liana, swingTh, pose 'victory'…). Until src/mara lands, or on the standalone test page, the level
// loads its own vendored copy of the game's HeroRig (engine/actors/heroRig.js).
//
// To switch the fallback to the shared module, replace the next import with
//   import { createMara as loadVendoredHero } from '../mara/index.js';
// and call it as loadVendoredHero(ctx) in makeHero() below (one line each).
import { loadHero as loadVendoredHero } from './engine/actors/heroRig.js';

/**
 * Wrap the page's shared Mara in the small interface the engine uses (root / setFacing / kick / update).
 * The director calls mara.update(dt) once per frame; on a page without a director the level calls it itself.
 */
function fromMara(mara, { driveUpdate }) {
  const root = mara.object3d;
  let facing = 1;
  return {
    root,
    shared: true,
    autoSquash: true,
    setFacing(d) { facing = d; },
    kick(a) { mara.kick?.(a); },
    update(dt, s) {
      mara.setLocomotion({ ...s, facing });
      if (driveUpdate) mara.update(dt);
    },
  };
}

/** @returns {Promise<{root:import('three').Object3D, setFacing:Function, kick:Function, update:Function, shared?:boolean}>} */
export async function makeHero(ctx = {}) {
  if (ctx.mara?.object3d && ctx.mara.setLocomotion) return fromMara(ctx.mara, { driveUpdate: !ctx.director });
  return loadVendoredHero();
}
