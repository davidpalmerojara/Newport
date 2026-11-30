// The hero the level runs with: the site's ONE shared Mara (src/mara, docs/MARA.md) in game mode.
//
// The page hands its Mara in (ctx.mara); the standalone test page has none, so the level creates one with createMara.
// Every rendered frame the engine calls hero.update(dt, s) with the same state object the game passes to
// HeroRig.update (vx, vy, grounded, runSpeed, liana, swingTh, pose 'victory'…): it goes to mara.setLocomotion(s) with
// `facing` and `onLiana`, and the level places mara.object3d itself (root.position.set(x, y, 0): 1 tile = 1 m, she is
// 1.76 tall, faces +Z at yaw 0 — the game's own units, so no scale). release() stops all of that
// (setLocomotion(null): free mode, where she stands) so the narrative can play('grabLiana') at the level's end.
import { createMara, updateSharedUniforms } from '../mara/index.js';

/**
 * @param {object} ctx the director context (ctx.mara when the page has one)
 * @param {{driveUpdate?:boolean}} o driveUpdate: the level calls mara.update(dt) itself after posing her (default true;
 *   pass false when the director already updates Mara every frame AFTER the level's update)
 */
export async function makeHero(ctx = {}, { driveUpdate = true } = {}) {
  const own = !ctx.mara;
  const mara = ctx.mara ?? await createMara(ctx, { castShadow: true });
  const root = mara.object3d;
  let facing = 1, released = false;
  return {
    root,
    mara,
    own,
    get autoSquash() { return !!mara.rig?.autoSquash; },
    get released() { return released; },
    setFacing(d) { facing = d; },
    kick(a) { mara.rig?.kick?.(a); },
    resetSecondary() { mara.rig?.resetSecondary?.(); },
    update(dt, s) {
      if (released) return;
      s.facing = facing; s.onLiana = s.liana;
      mara.setLocomotion(s);
      if (driveUpdate) mara.update(dt);
    },
    /** Mara's own toon materials read their own shared uniforms (rim light, time). */
    updateUniforms(camera, sunDir, t) { if (!released) updateSharedUniforms(camera, sunDir, t); },
    /** Hand her back to the page: free mode, standing where she is. */
    release() { if (released) return; released = true; mara.setLocomotion(null); },
    /** Take her again (restart): game mode from the next frame. */
    reclaim() { released = false; },
  };
}
