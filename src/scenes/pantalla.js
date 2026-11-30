/**
 * pantalla — between #tesela and #experiencia (docs/STORYBOARD.md). The image the
 * visitor was comparing breaks into tiles, the tiles regroup into the laptop
 * screen's rectangle and light up; the camera then pulls back from that screen
 * (workspace camera `screenCloseUp` → `desktop16x9`/`mobile9x16`): Mara's hands
 * typing, Mara at the desk in the workspace diorama. The laptop SCREEN uses the
 * same tile canvas as texture, so the tiles never change while the camera moves.
 * Reversible with scroll. An artistic effect, labelled as such in the page.
 */
import { between, ease, mix, siteUrl } from '../core/util.js';
import { loadImage } from '../core/loader.js';
import { loadLive } from './shared/live.js';
import { mountTesela } from './shared/comparator.js';
import { typeAtDesk, workspaceReady } from './shared/desk.js';
import { lightMara } from './shared/mara.js';
import { THREE, cameraFor, skyCss } from './shared/dioramas.js';
import { createTiles, drawTiles, paintScreen } from './shared/tiles.js';

const slot = () => document.querySelector('.pantalla-visual');
let surface = null;
let surfaceFor = null;
let texture = null;
let ws = null;
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .02, 120);
const corners = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]];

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
  const next = createTiles(await loadImage(url));
  paintScreen(next);
  surface = next;
  surfaceFor = id;
  if (texture) {
    texture.image = surface.texture;
    texture.needsUpdate = true;
  }
  return surface;
}

/** Camera at k ∈ [0, 1] between the screen close-up and the diorama framing. */
function placeCamera(aspect, k) {
  const start = cameraFor(ws.entry, 'screenCloseUp', aspect);
  const end = cameraFor(ws.entry, null, aspect);
  const u = ease(k);
  // Log-space dolly, so the pull-back starts slow and keeps the screen centred.
  const w = (Math.exp(u * 2.2) - 1) / (Math.exp(2.2) - 1);
  view.aspect = aspect;
  view.fov = mix(start.fov, end.fov, u);
  view.position.lerpVectors(start.position, end.position, w);
  const target = start.userData.target.clone().lerp(end.userData.target, w);
  view.lookAt(target);
  // Close to the screen, a deeper near plane cuts away her arm and shoulder.
  view.near = mix(.3, .05, w);
  view.updateProjectionMatrix();
  view.updateMatrixWorld();
}

/** Where the laptop SCREEN appears in the slot at the start of the pull-back. */
function screenRect(bounds) {
  placeCamera(bounds.width / bounds.height, 0);
  const { screen } = ws;
  screen.geometry.computeBoundingBox();
  const box = screen.geometry.boundingBox;
  const xs = [];
  const ys = [];
  for (const [a, b] of corners) {
    const local = new THREE.Vector3(mix(box.min.x, box.max.x, a + .5), mix(box.min.y, box.max.y, b + .5), (box.min.z + box.max.z) / 2);
    const p = screen.localToWorld(local).project(view);
    xs.push((p.x + 1) / 2 * bounds.width);
    ys.push((1 - p.y) / 2 * bounds.height);
  }
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

export default {
  id: 'pantalla',
  usesMara: true,
  async load(ctx) {
    await loadLive(ctx).catch(() => null); // configures the shared renderer (AgX, shadows)
    [ws] = await workspaceReady(ctx);
    await ensureSurface();
    texture = new THREE.CanvasTexture(surface.texture);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    slot().style.setProperty('--sky', skyCss(ws.background));
    // The laptop shows the same tiles from here on (pantalla, taller).
    if (ws.screen) ws.screen.material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  },
  enter(ctx) {
    ctx.director.claimCamera('pantalla');
    ctx.assets.live?.configure();
    ensureSurface().then(() => ctx.director.invalidate());
    typeAtDesk(ctx, ws);
  },
  update(ctx, dt, p) {
    const { stage } = ctx;
    const node = slot();
    const bounds = stage.prepare(node);
    const to = screenRect(bounds);
    const from = stage.fit(bounds, .86, surface.imageAspect);
    stage.canvas.dataset.scene = 'pantalla';
    // The sky of the workspace fades in behind the screen as it lights up.
    node.style.setProperty('--sky-opacity', ease(between(p, .42, .6)).toFixed(3));
    node.closest('.pantalla').toggleAttribute('data-night', p > .52);
    if (p < .5) {
      drawTiles(stage.ctx, surface, from, to, between(p, 0, .5));
      return Boolean(ctx.mara);
    }
    placeCamera(bounds.width / bounds.height, between(p, .5, .97));
    const width = stage.renderWidth(bounds.width);
    lightMara(ctx, view, ws.entry.light?.moon?.from);
    const frame = ctx.assets.live?.renderView(ws.scene, view, width, Math.round(width * bounds.height / bounds.width));
    if (frame) stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height });
    return true;
  },
  get state() { return 'pantalla'; },
  exit() {},
  dispose() {},
};
