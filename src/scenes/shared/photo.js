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
import { lightMara, loadMara, maraHolder, prebake, rimFor, takeMara } from './mara.js';
import { PROJECTION } from '../../core/beats.js';
import { DIORAMA_MARA_SCALE, THREE, cameraFor, configureRenderer, loadDiorama, loadProp, renderDiorama, skyCss } from './dioramas.js';

const PHOTO_ASPECT = 1.5;
const visual = () => document.querySelector('.cinema-visual');
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .03, 120);
let set = null;
let mosaic = null;
let flashAt = -Infinity;
let shootDuration = 6;

export const loadPhoto = once(async ctx => {
  await ctx.getRenderer();
  const [d, prop, photo] = await Promise.all([
    loadDiorama(ctx, 'tesela'), loadProp('camera'), loadImage(siteUrl('assets/posters/tesela-photo.webp')),
    loadMara(ctx).catch(() => null),
  ]);
  prop.visible = false;
  d.scene.add(prop);
  // The viewfinder frame and HUD of storyboard 10 (window 3:2 at 200–1400 × 140–940 of 1600×1000).
  // (literal paths, so the build's reference check sees them)
  const [frameSvg, hudSvg] = await Promise.all([
    'assets/posters/viewfinder/viewfinder-frame.svg',
    'assets/posters/viewfinder/viewfinder-hud.svg',
  ].map(file => loadImage(siteUrl(file)).catch(() => null)));
  let screen = null;
  prop.getObjectByName('SCREEN')?.traverse(object => { if (!screen && object.isMesh) screen = object; });
  const texture = new THREE.CanvasTexture(photo);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (screen) screen.material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const spot = d.anchor('MARA_photo');
  const target = d.anchor('PHOTO_target');
  set = {
    ...d, prop, screen, photo, spot, target, frameSvg, hudSvg,
    yaw: Math.atan2(target.x - spot.x, target.z - spot.z),
  };
  visual().style.setProperty('--sky', skyCss(d.background));
  prebake(ctx, SHOOT(), shootOptions(), d.groundAt)?.then(result => { if (result?.duration) shootDuration = result.duration; });
  return set;
});

const SHOOT = () => [
  ['takeOutCamera', { prop: set.prop }],
  ['aimCamera', { target: set.target }],
  ['shoot', { review: true }],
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
    rimFor(mara, false);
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
  return renderDiorama(ctx, set.scene, camera, width, height) ?? null;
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

const [FOTO_END, VISOR_END] = [PROJECTION.foto[1], PROJECTION.visor[1]];

/**
 * Storyboard 09: during the photo the view dollies from the general shot to
 * over Mara's right shoulder (35 mm), so the camera in her hands reads and the
 * flash is visible. Storyboard 10 (visor): the view stays over her shoulder,
 * Mara stays visible, and the photo appears exactly on the camera's SCREEN
 * (projected corners), then grows out of the camera body to the photo frame.
 */
function shoulderCamera(aspect) {
  const T = THREE;
  const spot = set.spot;
  const yaw = set.yaw;
  const back = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new T.Vector3(-Math.cos(yaw), 0, Math.sin(yaw));
  const camera = new T.PerspectiveCamera(37.8, aspect, .05, 120);
  // High and wide of her right shoulder, so the camera in her hands clears her head.
  camera.position.copy(spot).addScaledVector(back, 1.5).addScaledVector(right, 1.0).add(new T.Vector3(0, 2.05, 0));
  const target = set.target.clone().lerp(spot.clone().add(new T.Vector3(0, 1.5, 0)), .45);
  camera.userData.target = target;
  return camera;
}

function placeDolly(aspect, k) {
  const start = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  const end = shoulderCamera(aspect);
  const u = ease(k);
  view.aspect = aspect;
  view.fov = Math.exp(mix(Math.log(start.fov), Math.log(end.fov), u));
  view.position.lerpVectors(start.position, end.position, u);
  view.up.set(0, 1, 0);
  view.lookAt(start.userData.target.clone().lerp(end.userData.target, u));
  view.updateProjectionMatrix();
  view.updateMatrixWorld();
}

/** The camera SCREEN's projected rect in the slot (CSS px), or null. */
function screenRect(bounds) {
  const { screen } = set;
  if (!screen || !set.prop.visible) return null;
  set.prop.updateMatrixWorld(true);
  screen.geometry.computeBoundingBox();
  const box = screen.geometry.boundingBox;
  const xs = [];
  const ys = [];
  for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
    const local = new THREE.Vector3(i ? box.max.x : box.min.x, j ? box.max.y : box.min.y, (box.min.z + box.max.z) / 2);
    const q = screen.localToWorld(local).project(view);
    xs.push((q.x + 1) / 2 * bounds.width);
    ys.push((1 - q.y) / 2 * bounds.height);
  }
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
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
  const baking = poseMara(ctx, between(p, 0, FOTO_END * .92) * shootDuration);
  if (p >= VISOR_END) {
    // The photo, then its tiles (adaptive blocks; an illustration, not the codec).
    visual().style.setProperty('--vf-alpha', '0');
    mosaic ??= sampleMosaic(set.photo, PHOTO_ASPECT);
    // Tiles split, hold, then settle back into the photo: the same image the
    // comparator shows right below (the chapter fades to its paper in CSS).
    const split = between(p, VISOR_END + .03, .9);
    const settle = ease(between(p, .93, 1));
    if (split > 0) drawMosaic(stage.ctx, mosaic, artwork, split);
    else stage.put(mosaic.frame, artwork);
    if (settle > 0) stage.put(mosaic.frame, artwork, settle);
    canvas.dataset.scene = settle > 0 ? 'settle' : split === 1 ? 'mosaic' : split > 0 ? 'tiles' : 'photo';
    return baking;
  }
  const aspect = bounds.width / bounds.height;
  const width = stage.renderWidth(bounds.width);
  const height = Math.round(width / aspect);
  placeDolly(aspect, between(p, .02, FOTO_END));
  if (ctx.mara && maraHolder() === 'photo') ctx.mara.object3d.visible = true;
  lightMara(ctx, view, set.entry.light?.key?.from);
  const frame = renderDiorama(ctx, set.scene, view, width, height);
  if (!frame) return baking;
  const rect = { x: 0, y: 0, w: bounds.width, h: bounds.height };
  canvas.dataset.scene = p < FOTO_END ? 'live' : 'camera';
  if (p < FOTO_END) {
    visual().style.setProperty('--vf-alpha', '0');
    stage.put(frame, rect);
  } else {
    // Visor: the scene dims, the photo sits exactly on the camera's screen, then
    // grows out of the camera body (a dark frame) to the photo frame.
    const k = between(p, FOTO_END, VISOR_END - .02);
    stage.put(frame, rect, 1 - .65 * ease(between(k, .2, .9)));
    const lcd = screenRect(bounds);
    const grow = ease(between(k, .15, 1));
    const from = lcd ?? stage.fit(bounds, .2, PHOTO_ASPECT);
    const r = { x: mix(from.x, artwork.x, grow), y: mix(from.y, artwork.y, grow), w: mix(from.w, artwork.w, grow), h: mix(from.h, artwork.h, grow) };
    const frameAlpha = 1 - ease(between(k, .78, 1));
    const around = { x: r.x - r.w * 200 / 1200, y: r.y - r.h * 140 / 800, w: r.w * 1600 / 1200, h: r.h * 1000 / 800 };
    if (!set.frameSvg) {
      const pad = Math.max(6, r.w * .06) * frameAlpha;
      if (pad > .5) {
        stage.ctx.fillStyle = '#1c1a1f';
        stage.ctx.beginPath();
        stage.ctx.roundRect(r.x - pad, r.y - pad, r.w + 2 * pad, r.h + 2 * pad, pad * .8);
        stage.ctx.fill();
      }
    }
    stage.put(set.photo, r, ease(between(k, 0, .12)));
    // The camera body around the photo (art SVGs), fading as the photo takes the frame.
    if (set.frameSvg && frameAlpha > 0) stage.put(set.frameSvg, around, frameAlpha);
    const hud = frameAlpha * ease(between(k, .2, .45));
    if (set.hudSvg && hud > 0) stage.put(set.hudSvg, around, hud);
    const style = visual().style;
    style.setProperty('--vf-x', `${(r.x + 10).toFixed(1)}px`);
    style.setProperty('--vf-y', `${(r.y + r.h - 30).toFixed(1)}px`);
    style.setProperty('--vf-alpha', hud.toFixed(3));
  }
  const flash = Math.max(0, 1 - (performance.now() - flashAt) / 250);
  if (flash > 0 && p < FOTO_END + .05) {
    // A real flash: the frame goes white for an instant, brightest at the lens.
    stage.ctx.fillStyle = `rgb(255 250 240 / ${flash * .55})`;
    stage.ctx.fillRect(0, 0, bounds.width, bounds.height);
    const lens = set.prop.getObjectByName('SOCKET_Lens')?.getWorldPosition(new THREE.Vector3());
    if (lens) {
      const q = lens.project(view);
      const x = (q.x + 1) / 2 * bounds.width;
      const y = (1 - q.y) / 2 * bounds.height;
      const glow = stage.ctx.createRadialGradient(x, y, 0, x, y, bounds.height * .3);
      glow.addColorStop(0, `rgb(255 255 255 / ${flash})`);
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
      configureRenderer(ctx);
    },
    update(ctx, dt, progress) {
      return project(ctx, a + (b - a) * progress);
    },
    exit() {},
    dispose(ctx) { ctx.stage.attach(null); },
  };
}
