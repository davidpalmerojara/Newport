/**
 * pantalla — between #tesela and #experiencia. The image the visitor was
 * comparing breaks into tiles, the tiles regroup into a rectangle that becomes
 * a screen, and the camera pulls back from that screen: it is Mara's laptop,
 * her hands are typing, and she sits in the workspace diorama. The laptop
 * SCREEN uses the same tile canvas as texture, so the tiles never change while
 * the camera moves. Reversible with scroll. An artistic effect, labelled so.
 */
import { between, ease, mix, siteUrl } from '../core/util.js';
import { loadImage } from '../core/loader.js';
import { loadLive } from './shared/live.js';
import { loadMara } from './shared/mara.js';
import { mountTesela } from './shared/comparator.js';
import { atDesk, deskSet, seat } from './shared/desk.js';
import { SCREEN_ASPECT, createTiles, drawTiles, paintScreen } from './shared/tiles.js';

const slot = () => document.querySelector('.pantalla-visual');
let surface = null;
let surfaceFor = null;
let texture = null;
let cameras = null;
let shown = false;

/** The image on the Tesela side of the comparator (pixel-identical WebP of the decode). */
async function comparatorImage() {
  const comparator = await mountTesela().catch(() => null);
  const manifest = comparator?.manifest;
  const id = comparator?.state.image ?? 'relieve';
  const entry = manifest?.images.find(image => image.id === id) ?? manifest?.images[0];
  const file = entry?.tesela.fallback?.file ?? 'relieve/tesela-q82.decoded.webp';
  return { id, url: siteUrl(`assets/tesela-compare/${file}`) };
}

async function ensureSurface() {
  const { id, url } = await comparatorImage();
  if (surfaceFor === id && surface) return surface;
  surface = createTiles(await loadImage(url));
  surfaceFor = id;
  paintScreen(surface);
  if (texture) {
    texture.image = surface.texture;
    texture.needsUpdate = true;
  }
  return surface;
}

function setupCameras(ctx) {
  const T = ctx.three;
  const set = deskSet(ctx);
  const { screen, camera: base } = set.ws;
  screen.updateMatrixWorld(true);
  base.updateMatrixWorld(true);
  const center = screen.getWorldPosition(new T.Vector3());
  const normal = screen.getWorldDirection(new T.Vector3());
  const screenQuat = screen.getWorldQuaternion(new T.Quaternion());
  // The diorama camera looks at (-.32, 1.14, .05) (production/mara-workspace.js).
  const look = new T.Vector3(-.32, 1.14, .05);
  const baseDir = base.position.clone().sub(look);
  const view = new T.OrthographicCamera(-1, 1, 1, -1, .01, 40);
  // Orientation at the start: looking straight at the screen, screen-up as up.
  const helper = new T.Object3D();
  helper.up.set(0, 1, 0).applyQuaternion(screenQuat);
  helper.position.copy(center).addScaledVector(normal, 1);
  helper.lookAt(center);
  const q0 = helper.quaternion.clone();
  return { center, normal, look, baseDir, q0, q1: base.quaternion.clone(), view, screenH: .374, baseH: (base.top - base.bottom) / 2 };
}

function render3D(ctx, bounds, rect, k) {
  const { center, look, baseDir, q0, view, screenH, baseH } = cameras;
  const live = ctx.assets.live;
  const set = deskSet(ctx);
  const aspect = bounds.width / bounds.height;
  const u = ease(k);
  // Keep the screen in frame: the look-at point slides from the screen to the
  // diorama's centre while the eye swings from the screen's front to the
  // diorama camera (directions interpolated on the sphere) and the frustum widens.
  const T = ctx.three;
  const target = center.clone().lerp(look, ease(between(k, .15, 1)));
  const d0 = new T.Vector3(0, 0, 1).applyQuaternion(q0);
  const d1 = baseDir.clone().normalize();
  const angle = d0.angleTo(d1);
  const axis = new T.Vector3().crossVectors(d0, d1).normalize();
  const dir = d0.clone().applyAxisAngle(axis, angle * u);
  const up0 = new T.Vector3(0, 1, 0).applyQuaternion(q0);
  view.up.copy(up0.lerp(new T.Vector3(0, 1, 0), u).normalize());
  view.position.copy(target).addScaledVector(dir, mix(.26, baseDir.length(), u));
  view.lookAt(target);
  const h0 = screenH / 2 * bounds.height / rect.h;
  const halfH = Math.exp(mix(Math.log(h0), Math.log(baseH), u));
  view.top = halfH;
  view.bottom = -halfH;
  view.right = halfH * aspect;
  view.left = -view.right;
  view.near = .01;
  view.updateProjectionMatrix();
  view.updateMatrixWorld();
  const { stage } = ctx;
  const width = stage.renderWidth(bounds.width);
  const height = Math.round(width / aspect);
  set.ws.screen.material.map = texture;
  const frame = live.renderView(set.ws.scene, view, width, height);
  if (frame) stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height });
  return Boolean(frame);
}

export default {
  id: 'pantalla',
  usesMara: true,
  async load(ctx) {
    await Promise.all([loadLive(ctx), ensureSurface()]);
    await loadMara(ctx).catch(() => null);
    const T = ctx.three;
    texture = new T.CanvasTexture(surface.texture);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
  },
  enter(ctx) {
    ctx.director.claimCamera('pantalla');
    ctx.assets.live.configure();
    ensureSurface().then(() => ctx.director.invalidate());
    if (ctx.mara && !atDesk()) seat(ctx, { instant: true });
    cameras ??= deskSet(ctx) && setupCameras(ctx);
    shown = true;
  },
  update(ctx, dt, p) {
    const { stage } = ctx;
    const node = slot();
    const bounds = stage.prepare(node);
    const from = stage.fit(bounds, .86, surface.imageAspect);
    const to = stage.fit(bounds, .62, SCREEN_ASPECT);
    stage.canvas.dataset.scene = 'pantalla';
    const flat = between(p, 0, .5);
    if (p < .5 || !cameras) {
      drawTiles(stage.ctx, surface, from, to, flat);
      return Boolean(ctx.mara);
    }
    // 3D: the same tiles are now the laptop screen; the camera pulls back.
    render3D(ctx, bounds, to, between(p, .5, .95));
    return true;
  },
  get state() { return 'pantalla'; },
  exit(ctx) {
    shown = false;
    const set = deskSet(ctx);
    if (set) set.ws.screen.material.map = set.ws.editorMap;
  },
  dispose() {},
};
