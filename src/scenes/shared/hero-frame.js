/**
 * The hero diorama (assets/models/diorama-hero.glb), shared by the `hero` scene
 * and the `caida` scene (Mara runs off LEDGE_front while the page scrolls).
 * Rendered with the diorama's own camera into .hero-art, whose poster
 * (assets/posters/hero-16x9*.webp) was rendered with that same camera: the
 * live scene cross-fades over it without a jump.
 */
import { between, ease, isMobile, whenIdle } from '../../core/util.js';
import { once } from '../../core/loader.js';
import { lightMara, rimFor, takeMara } from './mara.js';
import { DIORAMA_MARA_SCALE, cameraFor, configureRenderer, loadDiorama, renderDiorama, skyCss } from './dioramas.js';

export const heroSlot = () => document.querySelector('.hero-art');
export const hero = { paintedAt: -Infinity, revealedAt: null, camera: null, set: null };

export const loadHero = once(async ctx => {
  // The poster and the HTML paint first; three.js and the diorama come after load + idle.
  await whenIdle();
  await ctx.getRenderer();
  const set = await loadDiorama(ctx, 'hero');
  hero.set = set;
  heroSlot().style.setProperty('--sky', skyCss(set.background));
  heroSlot().style.setProperty('--glow', set.background.glow ?? '#6b4a2a');
  return set;
});

/** Put Mara in the hero diorama if another scene had her. Returns true if she moved. */
export function holdMara(ctx) {
  const mara = ctx.mara;
  if (!mara || !hero.set || !takeMara('hero')) return false;
  mara.reset();
  mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
  hero.set.scene.add(mara.object3d);
  mara.object3d.visible = true;
  mara.setGround(hero.set.groundAt);
  rimFor(mara, false);
  return true;
}

/** Paint the diorama (throttled by the quality tier unless forced). */
export function paintHero(ctx, { force = false } = {}) {
  const set = hero.set;
  if (!set) return false;
  const now = performance.now();
  const { stage } = ctx;
  const slot = heroSlot();
  if (!force && stage.slot === slot && now - hero.paintedAt < ctx.quality.paintInterval(isMobile())) return true;
  hero.paintedAt = now;
  const bounds = stage.prepare(slot);
  const aspect = bounds.width / bounds.height;
  const camera = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  hero.camera = camera;
  configureRenderer(ctx);
  lightMara(ctx, camera, set.entry.light?.key?.from);
  const width = stage.renderWidth(bounds.width);
  const frame = renderDiorama(ctx, set.scene, camera, width, Math.round(width / aspect));
  if (!frame) return false;
  stage.canvas.dataset.scene = 'live';
  // Cross-fade from the poster (same camera) over .6 s of live frames.
  hero.revealedAt ??= now;
  const reveal = ease(between((now - hero.revealedAt) / 1000, 0, .6));
  const rect = { x: 0, y: 0, w: bounds.width, h: bounds.height };
  const poster = slot.querySelector('img');
  if (reveal < 1 && poster?.complete && poster.naturalWidth) stage.put(poster, rect, 1 - reveal);
  stage.put(frame, rect, reveal);
  return true;
}
