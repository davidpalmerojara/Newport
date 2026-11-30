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
  const { createMara } = await import('../../mara/index.js');
  const mara = await createMara(ctx, {
    gltf: live.characterGltf,
    look: 'standard', // the GLB's own materials: the current look of the page
    outline: false,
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
 * Leave a held posture (seated) at once. TEMPORARY: reaches into src/mara
 * internals until the rig exposes it (requested: teleport() or reset() should
 * clear postures).
 */
export function resetPosture(mara) {
  mara.stop?.();
  if (!mara._seat) return;
  const layer = mara.getLayer?.('seat');
  if (layer) {
    layer.keep = false;
    layer.off(0);
  }
  mara._seat.restoreScarf?.();
  mara._seat = null;
  mara._hold = null;
}

/** The scene id currently holding Mara (see takeMara). */
export const maraHolder = () => holder;
