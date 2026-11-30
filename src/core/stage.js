/**
 * The visible surfaces. There is one 2D "display" canvas that the director
 * re-parents into the slot of the active scene (hero art, Tesela visual,
 * workspace art) and one fixed "overlay" canvas for moments that cross section
 * boundaries (the fall into the level, the liana). Both receive frames copied
 * from the shared WebGL renderer, so the page keeps a single GL context.
 */
import { isMobile } from './util.js';

export function createStage(quality) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  canvas.className = 'cinema-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let slot = null;
  let density = 1;

  const overlayCanvas = document.createElement('canvas');
  const overlayCtx = overlayCanvas.getContext('2d');
  overlayCanvas.className = 'mara-entry';
  overlayCanvas.setAttribute('aria-hidden', 'true');

  const stage = {
    canvas,
    ctx,
    get slot() { return slot; },
    get density() { return density; },
    /** Move the display into `node` (or remove it with null). */
    attach(node) {
      if (node === slot) return;
      slot?.removeAttribute('data-rendering');
      slot = node;
      if (!node) {
        canvas.remove();
        return;
      }
      node.appendChild(canvas);
      node.dataset.rendering = '';
    },
    /** Attach, size for the current quality tier and clear. Returns CSS bounds. */
    prepare(node) {
      stage.attach(node);
      density = quality.surface(node.clientWidth, isMobile()).density;
      const width = Math.round(node.clientWidth * density);
      const height = Math.round(node.clientHeight * density);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, node.clientWidth, node.clientHeight);
      return { width: node.clientWidth, height: node.clientHeight };
    },
    /** Pixel width to ask the renderer for, for a rect of CSS width `w`. */
    renderWidth(w) {
      const { maxWidth } = quality.surface(w, isMobile());
      return Math.max(1, Math.round(Math.min(w * density, maxWidth)));
    },
    /** Largest rect with `aspect` centred in bounds, scaled. */
    fit(bounds, scale = 1, aspect = 6 / 5) {
      const w = Math.min(bounds.width, bounds.height * aspect) * scale;
      const h = w / aspect;
      return { x: (bounds.width - w) / 2, y: (bounds.height - h) / 2, w, h };
    },
    put(image, { x, y, w, h }, opacity = 1, target = ctx) {
      target.globalAlpha = opacity;
      target.drawImage(image, x, y, w, h);
      target.globalAlpha = 1;
    },
    overlay: {
      canvas: overlayCanvas,
      ctx: overlayCtx,
      show() {
        if (!overlayCanvas.isConnected) document.body.append(overlayCanvas);
      },
      hide() { overlayCanvas.remove(); },
      /** Size the overlay to width×height CSS px at `cap` density; returns density. */
      prepare(width, height, cap) {
        const d = Math.min(devicePixelRatio || 1, cap, quality.surface(width, isMobile()).density);
        const pw = Math.round(width * d);
        const ph = Math.round(height * d);
        let resized = false;
        if (overlayCanvas.width !== pw || overlayCanvas.height !== ph) {
          overlayCanvas.width = pw;
          overlayCanvas.height = ph;
          resized = true;
        }
        overlayCtx.setTransform(d, 0, 0, d, 0, 0);
        overlayCtx.clearRect(0, 0, width, height);
        return resized;
      },
    },
    reset() {
      stage.attach(null);
      stage.overlay.hide();
    },
  };
  return stage;
}
