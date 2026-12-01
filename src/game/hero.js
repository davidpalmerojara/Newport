// The hero the level runs with: the site's ONE shared Mara (src/mara, docs/MARA.md) in game mode.
//
// The page hands its Mara in (ctx.mara); the standalone test page has none, so the level creates one with createMara.
// The level only drives her while it holds her: claim(scene) puts mara.object3d in the level's scene at scale 1
// (1 tile = 1 m: she is 1.76 tall, faces +Z at yaw 0 — the game's own units) and from then on every rendered frame
// hero.update(dt, s) passes the same state object the game gives HeroRig.update (vx, vy, grounded, runSpeed, liana,
// swingTh, pose 'victory'…) to mara.setLocomotion(s), with `facing` and `onLiana`; the level places object3d itself
// (root.position.set(x, y, 0)). release() hands her back: free mode (setLocomotion(null)) where she stands, visible,
// at the scale she had (the page's diorama uses 1.24); the next scene re-parents her.
import { createMara, updateSharedUniforms } from '../mara/index.js';

/**
 * @param {object} ctx the director context (ctx.mara when the page has one)
 * @param {{driveUpdate?:boolean, onClaim?:()=>void}} o driveUpdate: the level calls mara.update(dt) itself after
 *   posing her (default true; the page's director must then not update Mara while the level holds her).
 *   onClaim: told whenever the level takes her into its scene.
 */
export async function makeHero(ctx = {}, { driveUpdate = true, onClaim, url } = {}) {
  const mara = ctx.mara ?? await createMara(ctx, { castShadow: true, ...(url ? { url } : null) });
  const root = mara.object3d;
  let facing = 1, claimed = false, scale0 = 1;
  return {
    root,
    mara,
    get claimed() { return claimed; },
    get autoSquash() { return !!mara.rig?.autoSquash; },
    setFacing(d) { facing = d; },
    kick(a) { if (claimed) mara.rig?.kick?.(a); },
    resetSecondary() { mara.rig?.resetSecondary?.(); },
    /** Take her into the level's scene (idempotent). */
    claim(scene) {
      if (root.parent !== scene) scene.add(root);
      if (claimed) return;
      claimed = true;
      scale0 = root.scale.x;
      root.scale.setScalar(1);
      root.rotation.set(0, 0, 0);
      mara.stop?.();
      onClaim?.();
    },
    update(dt, s) {
      if (!claimed) return;
      s.facing = facing; s.onLiana = s.liana;
      mara.setLocomotion(s);
      if (driveUpdate) mara.update(dt);
    },
    /** Mara's own materials read their own shared uniforms (rim light, time). */
    updateUniforms(camera, sunDir, t) { if (claimed) updateSharedUniforms(camera, sunDir, t); },
    /** Hand her back to the page: free mode, standing where she is, visible, at her previous scale. */
    release() {
      if (!claimed) return;
      claimed = false;
      mara.setLocomotion(null);
      root.visible = true;
      root.scale.setScalar(scale0);
    },
  };
}
