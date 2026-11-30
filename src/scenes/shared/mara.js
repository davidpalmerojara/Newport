/**
 * The ONE Mara of the page (src/mara, docs/MARA.md), created once and shared by
 * every scene that has migrated to it. She lives in the live diorama's scene
 * (same metres-ish units, scale 1.24 like the keyframed actor) and reuses the
 * character GLB the diorama already downloaded. ctx.mara points at her; the
 * director calls ctx.mara.update(dt) once per frame for scenes with `usesMara`.
 */
import { once } from '../../core/loader.js';
import { loadLive } from './live.js';

export const MARA_SCALE = 1.24;

export const loadMara = once(async ctx => {
  const live = await loadLive(ctx);
  const { createMara, updateSharedUniforms } = await import('../../mara/index.js');
  toonUniforms = updateSharedUniforms;
  const mara = await createMara(ctx, {
    gltf: live.characterGltf,
    // One look for the whole site (ART_DIRECTION): the game's toon shading + ink outline.
    look: 'toon',
    outline: true,
    groundAt: live.groundAt,
    seed: 3,
    castShadow: true,
  });
  mara.object3d.scale.setScalar(MARA_SCALE);
  live.adopt(mara.object3d);
  ctx.mara = mara;
  return mara;
});

/**
 * Which scene currently has Mara in its set. Returns true when she comes from
 * another scene (the caller must place her: teleport, re-parent, restart).
 */
let holder = null;
export function takeMara(id) {
  const moved = holder !== id;
  holder = id;
  return moved;
}

/**
 * Leave any held posture (seated, on the rope, holding the camera) and the running action at once
 * (src/mara `reset()`, docs/MARA.md). She stays standing where she is.
 */
export function resetPosture(mara) {
  mara.reset();
}

/** The scene id currently holding Mara (see takeMara). */
export const maraHolder = () => holder;

/** Feed the toon rim light with the camera and the scene's key light (call before rendering her). */
let toonUniforms = null;
const sun = { x: -.55, y: .62, z: .62 };
export function lightMara(ctx, camera, from = [sun.x, sun.y, sun.z]) {
  if (!toonUniforms || !ctx.three || !camera) return;
  camera.updateMatrixWorld();
  toonUniforms(camera, new ctx.three.Vector3(...from).normalize(), performance.now() / 1000);
}
