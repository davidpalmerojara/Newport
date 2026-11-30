/**
 * The tile surface of the `pantalla` beat: an image breaks into tiles, the tiles
 * regroup into the laptop screen's rectangle and light up as a screen. The same
 * canvas is the texture of the laptop SCREEN in 3D, so the visitor keeps looking
 * at exactly the same tiles while the camera pulls back. Artistic effect only:
 * it does not depict how Tesela encodes (the comparator shows the real codec).
 */
import { between, ease, mix } from '../../core/util.js';

export const SCREEN_ASPECT = .664 / .374;

export function createTiles(image, { cols = 40, rows = 22, width = 1024 } = {}) {
  const sample = document.createElement('canvas');
  sample.width = cols;
  sample.height = rows;
  const s = sample.getContext('2d', { willReadFrequently: true });
  s.imageSmoothingQuality = 'high';
  s.drawImage(image, 0, 0, cols, rows);
  const data = s.getImageData(0, 0, cols, rows).data;
  // Adaptive blocks, as in the mosaic: a calm 2×2 area becomes one big tile.
  const tiles = [];
  const at = (x, y) => { const i = (y * cols + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  const stagger = (x, y, size) => {
    const dx = (x + size / 2) / cols - .5;
    const dy = (y + size / 2) / rows - .5;
    const noise = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1;
    return Math.min(1, Math.hypot(dx, dy) * 1.1 + Math.abs(noise) * .18);
  };
  for (let y = 0; y < rows; y += 2) {
    for (let x = 0; x < cols; x += 2) {
      const group = [at(x, y), at(x + 1, y), at(x, y + 1), at(x + 1, y + 1)];
      const contrast = Math.max(...group.flatMap(c => c.map((v, k) => Math.abs(v - group[0][k]))));
      if (contrast < 22) {
        const rgb = [0, 1, 2].map(k => Math.round(group.reduce((sum, c) => sum + c[k], 0) / 4));
        tiles.push({ x, y, size: 2, rgb, delay: stagger(x, y, 2) });
      } else {
        group.forEach((rgb, i) => {
          const tx = x + i % 2;
          const ty = y + (i >> 1);
          tiles.push({ x: tx, y: ty, size: 1, rgb, delay: stagger(tx, ty, 1) });
        });
      }
    }
  }
  const texture = document.createElement('canvas');
  texture.width = width;
  texture.height = Math.round(width / SCREEN_ASPECT);
  const imageAspect = (image.naturalWidth || image.width) / (image.naturalHeight || image.height);
  return { image, cols, rows, tiles, texture, imageAspect };
}

/**
 * Draw the effect at progress p ∈ [0, 1] into ctx (CSS px):
 * [0, .45] the photo splits into tiles; [.45, .8] tiles regroup from `from` (image
 * rect) into `to` (screen rect); [.8, 1] they light up as a screen (bezel, glow).
 */
export function drawTiles(ctx, surface, from, to, p) {
  const { image, cols, rows, tiles } = surface;
  const split = between(p, 0, .45);
  const regroup = between(p, .45, .8);
  const screen = ease(between(p, .8, 1));
  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  if (screen > 0) {
    // The bezel and the dark glass appear around the regrouped tiles.
    const pad = to.w * .035 * screen;
    ctx.fillStyle = `rgb(24 26 30 / ${screen})`;
    ctx.beginPath();
    ctx.roundRect(to.x - pad, to.y - pad, to.w + 2 * pad, to.h + 2 * pad, pad * .6);
    ctx.fill();
  }
  for (const tile of tiles) {
    const t = ease(between(split, tile.delay * .55, tile.delay * .55 + .45));
    const m = ease(between(regroup, tile.delay * .35, tile.delay * .35 + .65));
    const n = tile.size;
    const a = { x: from.x + tile.x * from.w / cols, y: from.y + tile.y * from.h / rows, w: n * from.w / cols, h: n * from.h / rows };
    const b = { x: to.x + tile.x * to.w / cols, y: to.y + tile.y * to.h / rows, w: n * to.w / cols, h: n * to.h / rows };
    const lift = Math.sin(Math.PI * m) * Math.min(a.h, b.h) * 1.4 * (tile.delay - .5);
    const x = mix(a.x, b.x, m);
    const y = mix(a.y, b.y, m) - lift;
    const w = mix(a.w, b.w, m);
    const h = mix(a.h, b.h, m);
    const gap = Math.min(w, h) / n * .09 * t;
    if (t < 1) ctx.drawImage(image, tile.x * iw / cols, tile.y * ih / rows, n * iw / cols, n * ih / rows, x, y, w, h);
    if (t > 0) {
      const [r, g, bl] = tile.rgb;
      const glow = 1 + .18 * screen;
      ctx.globalAlpha = t;
      ctx.fillStyle = `rgb(${Math.min(255, r * glow)} ${Math.min(255, g * glow)} ${Math.min(255, bl * glow)})`;
      ctx.fillRect(x + gap / 2, y + gap / 2, w - gap, h - gap);
      ctx.fillStyle = `rgb(255 240 225 / ${.10 + .12 * screen})`;
      ctx.fillRect(x + gap / 2, y + gap / 2, w - gap, Math.max(.5, gap * .7));
      ctx.globalAlpha = 1;
    }
  }
  if (screen > 0) {
    // Faint scanlines: it is a screen now.
    ctx.fillStyle = `rgb(0 0 0 / ${.06 * screen})`;
    for (let y = to.y; y < to.y + to.h; y += 3) ctx.fillRect(to.x, y, to.w, 1);
  }
}

/** The final look of the tiles, filling the laptop screen texture. */
export function paintScreen(surface) {
  const { texture } = surface;
  const ctx = texture.getContext('2d');
  ctx.fillStyle = '#181a1e';
  ctx.fillRect(0, 0, texture.width, texture.height);
  drawTiles(ctx, surface, { x: 0, y: 0, w: texture.width, h: texture.height }, { x: 0, y: 0, w: texture.width, h: texture.height }, 1);
  return texture;
}
