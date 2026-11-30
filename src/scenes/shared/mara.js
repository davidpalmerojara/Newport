/**
 * The ONE Mara of the page (src/mara, docs/MARA.md), created once and shared by
 * every scene (hero, nivel through the level, photo, desk, closing). Each scene
 * that takes her (takeMara) puts her in its diorama, at the art scale (1.70 m)
 * and on its ground. ctx.mara points at her; the director calls
 * ctx.mara.update(dt) once per frame for scenes with `usesMara`.
 */
import { once } from '../../core/loader.js';
import { siteUrl } from '../../core/util.js';

export const loadMara = once(async ctx => {
  await ctx.getRenderer();
  const { createMara, updateSharedUniforms } = await import('../../mara/index.js');
  toonUniforms = updateSharedUniforms;
  const mara = await createMara(ctx, {
    url: siteUrl('assets/mara/hero.glb'),
    // One look for the whole site (ART_DIRECTION): the game's toon shading + ink outline.
    look: 'toon',
    outline: true,
    seed: 3,
    castShadow: true,
  });
  // A soft warm fill that travels with her: she reads in the night dioramas too.
  const fill = new ctx.three.PointLight('#ffe2c4', 1.4, 3.2, 2);
  fill.position.set(.35, 1.55, 1.1);
  mara.object3d.add(fill);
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

/** Rim/fill for night dioramas (src/mara setRim); null restores the defaults. */
export const NIGHT_RIM = { color: '#ffd28a', intensity: 1.4, dir: [-1, .6, -1], fill: .35, fillColor: '#c8d4ff' };
export function rimFor(mara, night) {
  if (!mara?.setRim) return;
  const Vector3 = mara.object3d.position.constructor;
  mara.setRim(night ? { ...NIGHT_RIM, dir: new Vector3(...NIGHT_RIM.dir).normalize() } : null);
}

/** Feed the toon rim light with the camera and the scene's key light (call before rendering her). */
let toonUniforms = null;
const sun = { x: -.55, y: .62, z: .62 };
export function lightMara(ctx, camera, from = [sun.x, sun.y, sun.z]) {
  if (!toonUniforms || !ctx.three || !camera) return;
  camera.updateMatrixWorld();
  toonUniforms(camera, new ctx.three.Vector3(...from).normalize(), performance.now() / 1000);
}

/**
 * Bake a scrubbed beat ahead of time (idle chunks), on the beat's own ground:
 * the bake's twin copies Mara's ground and scale when it is created.
 */
export function prebake(ctx, seq, opts, groundAt) {
  const mara = ctx.mara;
  if (!mara?.bake) return null;
  const previous = mara.groundAt;
  mara.setGround(groundAt);
  try {
    return mara.bake(seq, opts).catch(() => null);
  } finally {
    mara.setGround(previous);
  }
}
