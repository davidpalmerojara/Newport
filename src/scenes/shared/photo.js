/**
 * The photograph (docs/STORYBOARD.md), on the art's Tesela platform
 * (assets/models/diorama-tesela.glb). One projection curve p ∈ [0, 1] shared by
 * tesela-foto [0, .40], visor [.40, .77] and mosaico [.77, 1]:
 *  - foto: Mara (scrubbed, reversible) takes out the camera (camera.glb), aims at
 *    PHOTO_target and shoots; the flash fires on the `shutter` event.
 *  - visor: the view travels to her eye — the diorama's `photo3x2` camera, the
 *    one assets/posters/tesela-photo.webp was rendered with — and ends framed
 *    exactly where the 2D photo takes over (the camera.glb SCREEN shows it too).
 *  - mosaico: the same photo splits into tiles (an illustration, not the codec).
 */
import { between, ease, mix, siteUrl } from '../../core/util.js';
import { loadImage } from '../../core/loader.js';
import { once } from '../../core/loader.js';
import { drawMosaic, sampleMosaic } from '../../../mara-mosaic.js';
import { loadLive } from './live.js';
import { lightMara, loadMara, maraHolder, takeMara } from './mara.js';
import { DIORAMA_MARA_SCALE, THREE, cameraFor, loadDiorama, loadProp, skyCss } from './dioramas.js';

const PHOTO_ASPECT = 1.5;
const visual = () => document.querySelector('.cinema-visual');
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .03, 120);
let set = null;
let mosaic = null;
let flashAt = -Infinity;
let shootDuration = 6;

export const loadPhoto = once(async ctx => {
  await loadLive(ctx).catch(() => null);
  const [d, prop, photo] = await Promise.all([
    loadDiorama(ctx, 'tesela'), loadProp('camera'), loadImage(siteUrl('assets/posters/tesela-photo.webp')),
    loadMara(ctx).catch(() => null),
  ]);
  prop.visible = false;
  d.scene.add(prop);
  let screen = null;
  prop.getObjectByName('SCREEN')?.traverse(object => { if (!screen && object.isMesh) screen = object; });
  const texture = new THREE.CanvasTexture(photo);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (screen) screen.material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const spot = d.anchor('MARA_photo');
  const target = d.anchor('PHOTO_target');
  set = {
    ...d, prop, screen, photo, spot, target,
    yaw: Math.atan2(target.x - spot.x, target.z - spot.z),
  };
  visual().style.setProperty('--sky', skyCss(d.background));
  return set;
});

const SHOOT = () => [
  ['takeOutCamera', { prop: set.prop }],
  ['aimCamera', { target: set.target }],
  ['shoot', {}],
  ['idle', { variants: [] }, .6],
];

const shootOptions = () => ({ from: { position: set.spot, yaw: set.yaw }, key: 'tesela-photo' });

/** Mara on the platform, posed at the photo beat's time t (seconds). Returns
 *  true while the beat is still being baked up to t (keep asking for frames). */
export function poseMara(ctx, t) {
  const mara = ctx.mara;
  if (!mara?.scrub || !set) return false;
  if (takeMara('photo')) {
    mara.reset();
    mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
    set.scene.add(mara.object3d);
    mara.setGround(set.groundAt);
    mara.bake?.(SHOOT(), shootOptions());
  }
  mara.object3d.visible = true;
  const result = mara.scrub(SHOOT(), t, shootOptions());
  if (result.duration) shootDuration = result.duration;
  if (result.events?.some(event => event.name === 'shutter')) flashAt = performance.now();
  return result.duration === null && (result.baked ?? 0) < t;
}

/** Render the platform with the general camera into a rect of the given size. */
export function renderPlatform(ctx, width, height, { hideMara = false } = {}) {
  const camera = cameraFor(set.entry, width / height < 1 ? 'mobile9x16' : 'desktop16x9', width / height);
  if (ctx.mara && maraHolder() === 'photo') ctx.mara.object3d.visible = !hideMara;
  lightMara(ctx, camera, set.entry.light?.key?.from);
  return ctx.assets.live?.renderView(set.scene, camera, width, height) ?? null;
}

/** Where Mara lands from the liana: MARA_photo projected with the general camera (0..1). */
export function landingFrame(aspect) {
  const camera = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  camera.updateMatrixWorld();
  const foot = set.spot.clone().project(camera);
  const head = set.spot.clone().add(new THREE.Vector3(0, 1.7, 0)).project(camera);
  const y = (1 - foot.y) / 2;
  return { x: (foot.x + 1) / 2, y, height: y - (1 - head.y) / 2 };
}

/**
 * The view moves from the general camera to Mara's eye: the diorama's `photo3x2`
 * camera, the one the photo (tesela-photo.webp) was rendered with. Its frame
 * ends exactly on the rect where the 2D photo then takes over.
 */
function placeViewfinder(bounds, artwork, k) {
  const aspect = bounds.width / bounds.height;
  const start = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  const eye = cameraFor(set.entry, 'photo3x2', PHOTO_ASPECT);
  const endFov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(eye.fov) / 2) * bounds.height / artwork.h));
  const u = ease(k);
  const w = (Math.exp(u * 2.4) - 1) / (Math.exp(2.4) - 1);
  view.aspect = aspect;
  view.fov = Math.exp(mix(Math.log(start.fov), Math.log(endFov), w));
  view.position.lerpVectors(start.position, eye.position, w);
  view.up.set(0, 1, 0);
  view.lookAt(start.userData.target.clone().lerp(eye.userData.target, w));
  view.updateProjectionMatrix();
  return w;
}

/** Draw the projection at p into the stage (display canvas in .cinema-visual). */
export function project(ctx, p) {
  if (!set) return false;
  const { stage } = ctx;
  const bounds = stage.prepare(visual());
  const artwork = stage.fit(bounds, .92, PHOTO_ASPECT);
  const canvas = stage.canvas;
  delete canvas.dataset.motion;
  const section = document.querySelector('.cinema');
  section.dataset.step = p < .17 ? 'arch' : p > .87 ? 'tesela' : 'between';
  section.dataset.progress = p.toFixed(3);
  // The platform's evening sky comes up behind the view as it reaches her eye.
  visual().style.setProperty('--sky-opacity', ease(between(p, .55, .76)).toFixed(3));
  const aim = between(p, 0, .40);
  const baking = poseMara(ctx, aim * shootDuration);
  if (p >= .77) {
    // The photo, then its tiles.
    mosaic ??= sampleMosaic(set.photo, PHOTO_ASPECT);
    const split = between(p, .81, .995);
    if (split > 0) drawMosaic(stage.ctx, mosaic, artwork, split);
    else stage.put(mosaic.frame, artwork);
    canvas.dataset.scene = split === 1 ? 'mosaic' : split > 0 ? 'tiles' : 'photo';
    return baking;
  }
  const aspect = bounds.width / bounds.height;
  const width = stage.renderWidth(bounds.width);
  const height = Math.round(width / aspect);
  let frame;
  if (p < .40) {
    frame = renderPlatform(ctx, width, height);
    canvas.dataset.scene = 'live';
  } else {
    const k = between(p, .40, .74);
    const w = placeViewfinder(bounds, artwork, k);
    // Her head is between the view and the camera's screen: she steps out of frame first.
    if (ctx.mara) ctx.mara.object3d.visible = w < .25;
    set.prop.visible = w < .25 && set.prop.visible;
    lightMara(ctx, view, set.entry.light?.key?.from);
    frame = ctx.assets.live?.renderView(set.scene, view, width, height);
    canvas.dataset.scene = 'camera';
  }
  if (!frame) return baking;
  stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height });
  // The 2D photo takes over exactly where the screen ends up.
  const handover = ease(between(p, .72, .77));
  if (handover > 0) stage.put(mosaic?.frame ?? set.photo, artwork, handover);
  const flash = Math.max(0, 1 - (performance.now() - flashAt) / 260);
  if (flash > 0 && p < .45) {
    set.prop.updateMatrixWorld(true);
    const lens = set.prop.getObjectByName('SOCKET_Lens')?.getWorldPosition(new THREE.Vector3());
    if (lens) {
      const camera = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
      const q = lens.project(camera);
      const x = (q.x + 1) / 2 * bounds.width;
      const y = (1 - q.y) / 2 * bounds.height;
      const glow = stage.ctx.createRadialGradient(x, y, 0, x, y, bounds.height * .22);
      glow.addColorStop(0, `rgb(255 243 216 / ${flash * .75})`);
      glow.addColorStop(1, 'transparent');
      stage.ctx.fillStyle = glow;
      stage.ctx.fillRect(0, 0, bounds.width, bounds.height);
    }
    return true;
  }
  return baking;
}

/** Scene factory: one projection sub-range [a, b] per scene. */
export function photoScene(id, [a, b]) {
  return {
    id,
    usesMara: true,
    async load(ctx) { await loadPhoto(ctx); },
    enter(ctx) {
      ctx.director.claimCamera(id);
      ctx.assets.live?.configure();
    },
    update(ctx, dt, progress) {
      return project(ctx, a + (b - a) * progress);
    },
    exit() {},
    dispose(ctx) { ctx.stage.attach(null); },
  };
}
