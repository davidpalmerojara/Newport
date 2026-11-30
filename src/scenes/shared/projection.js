/**
 * From the arch to the mosaic (#proyeccion). One projection curve p ∈ [0, 1]
 * shared by three scenes: tesela-foto [0, .40] (Mara photographs the arch while
 * it turns peach and lilac), visor [.40, .77] (the camera's screen fills the
 * frame), mosaico [.77, 1] (the photo splits into tiles). Ported from plates.js.
 */
import { between, ease, mix } from '../../core/util.js';
import { drawMosaic, sampleMosaic } from '../../../mara-mosaic.js';
import { drawLive, loadLive, loadSequence } from './live.js';

const chapter = () => document.querySelector('.cinema');
const visual = () => document.querySelector('.cinema-visual');
let sequence = null;
let mosaic = null;
let fallbackMosaic = null;
let rehearsal = null;
let bound = false;

export async function loadProjection(ctx) {
  if (!bound) {
    bound = true;
    const play = document.querySelector('.cinema-play');
    play?.addEventListener('click', () => {
      rehearsal = performance.now();
      ctx.director.invalidate();
    });
  }
  const [images] = await Promise.all([loadSequence(), loadLive(ctx).catch(() => null)]);
  sequence = images;
  const play = document.querySelector('.cinema-play');
  if (play) play.hidden = false;
}

function screenFrame(rect, corners) {
  const [start, right, , bottom] = corners.map(({ x, y }) => ({ x: rect.x + x * rect.w, y: rect.y + y * rect.h }));
  const width = Math.hypot(right.x - start.x, right.y - start.y);
  const height = Math.hypot(bottom.x - start.x, bottom.y - start.y);
  return { start, right, bottom, width, height };
}

function drawCameraScreen(stage, screen, exposure, opacity) {
  const { ctx } = stage;
  const { start, right, bottom, width, height } = screen;
  if (width < 1 || height < 1) return;
  ctx.save();
  // Project the same photograph to the four corners of the LCD.
  ctx.transform((right.x - start.x) / width, (right.y - start.y) / width,
    (bottom.x - start.x) / height, (bottom.y - start.y) / height, start.x, start.y);
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.clip();
  stage.put(mosaic.frame, { x: 0, y: 0, w: width, h: height }, opacity);
  if (exposure > 0) {
    ctx.fillStyle = `rgb(255 245 227 / ${exposure * opacity})`;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}

function emergeFromScreen(stage, screen, artwork, progress) {
  const { start, width, height } = screen;
  stage.put(mosaic.frame, {
    x: mix(start.x, artwork.x, progress),
    y: mix(start.y, artwork.y, progress),
    w: mix(width, artwork.w, progress),
    h: mix(height, artwork.h, progress),
  });
}

/** Draw the projection at p. Returns true while a rehearsal needs frames. */
export function project(ctx, scrollP) {
  if (!sequence) return false;
  let p = scrollP;
  if (rehearsal !== null) {
    p = Math.min(1, (performance.now() - rehearsal) / 6000);
    if (p >= 1) rehearsal = null;
  }
  const { stage } = ctx;
  const live = ctx.assets.live;
  const [night, glaze] = sequence;
  const bounds = stage.prepare(visual());
  const canvas = stage.canvas;
  delete canvas.dataset.motion;
  const aim = between(p, .035, .57);
  const orbit = mix(.12, 1, ease(between(p, .01, .56)));
  const color = mix(.20, 1, ease(between(p, .02, .40)));
  const transfer = ease(between(p, .40, .52));
  const zoom = ease(between(p, .52, .67));
  const emerge = ease(between(p, .67, .77));
  const split = between(p, .81, .995);
  const cameraOpacity = 1 - ease(between(emerge, 0, .84));
  const rect = stage.fit(bounds);
  const aspect = live?.photoAspect ?? 8 / 5;
  const artwork = stage.fit(bounds, .92, aspect);
  const section = chapter();
  section.dataset.step = p < .17 ? 'arch' : p > .87 ? 'tesela' : 'between';
  section.dataset.progress = p.toFixed(3);

  if (transfer > 0) {
    mosaic = live?.captureMosaic();
    if (!mosaic) mosaic = fallbackMosaic ??= sampleMosaic(glaze, aspect);
  }

  if (emerge === 1) {
    if (split > 0) drawMosaic(stage.ctx, mosaic, artwork, split);
    else stage.put(mosaic.frame, artwork);
    canvas.dataset.scene = split === 1 ? 'mosaic' : split > 0 ? 'tiles' : 'photo';
    return rehearsal !== null;
  }

  const model = drawLive(ctx, rect, { orbit, enamel: color, photo: aim, photoZoom: zoom });
  if (zoom) canvas.dataset.scene = 'camera';
  else if (transfer) canvas.dataset.scene = 'capture';
  else canvas.dataset.scene = model ? 'live' : 'plate';
  if (!model) {
    if (zoom > 0) stage.put(mosaic.frame, artwork);
    else {
      stage.put(night, rect);
      stage.put(glaze, rect, color);
    }
    return rehearsal !== null;
  }
  stage.put(model, rect, cameraOpacity);

  const shutter = aim > .645 && aim < .82 ? Math.sin(Math.PI * between(aim, .645, .82)) : 0;
  if (transfer > 0) {
    const lcd = live.photoScreen();
    const bottom = .21 + .46 * rect.w / (aspect * rect.h);
    const capture = [[.27, .21], [.73, .21], [.73, bottom], [.27, bottom]];
    const corners = transfer === 1 ? lcd : lcd.map(({ x, y }, i) => ({
      x: mix(capture[i][0], x, transfer),
      y: mix(capture[i][1], y, transfer),
    }));
    const screen = screenFrame(rect, corners);
    if (emerge > 0) emergeFromScreen(stage, screen, artwork, emerge);
    else drawCameraScreen(stage, screen, shutter * .28, ease(between(p, .40, .425)));
  }
  if (shutter > 0) {
    const point = live.flashPosition();
    const x = rect.x + point.x * rect.w;
    const y = rect.y + point.y * rect.h;
    const glow = stage.ctx.createRadialGradient(x, y, 0, x, y, rect.h * .19);
    glow.addColorStop(0, `rgb(255 243 216 / ${shutter * .7})`);
    glow.addColorStop(1, 'transparent');
    stage.ctx.fillStyle = glow;
    stage.ctx.fillRect(0, 0, bounds.width, bounds.height);
  }
  return rehearsal !== null;
}

/** Scene factory: one projection sub-range [a, b] per scene. */
export function projectionScene(id, [a, b]) {
  return {
    id,
    async load(ctx) { await loadProjection(ctx); },
    enter(ctx) {
      ctx.director.claimCamera(id);
      ctx.assets.live?.configure();
    },
    update(ctx, dt, progress) {
      return project(ctx, a + (b - a) * progress);
    },
    exit() { rehearsal = null; },
    dispose(ctx) { ctx.stage.attach(null); },
  };
}
