/**
 * TEMPORARY ADAPTER — the live diorama (production/live-scene.js: ruins, Mara,
 * camera prop, workspace) drawn with the shared renderer. It is replaced piece by
 * piece when src/mara (createMara) and the art agent's scenes land; the scenes
 * only use the small surface below.
 */
import { once } from '../../core/loader.js';
import { siteUrl, whenIdle } from '../../core/util.js';

export const loadLive = once(async ctx => {
  // The poster and the HTML paint first; the 3D starts after load + idle.
  await whenIdle();
  const renderer = await ctx.getRenderer();
  if (!renderer) throw new Error('WebGL unavailable');
  const { openScene } = await import('../../../production/live-scene.js');
  const { shadows, shadowMapSize } = ctx.quality.settings;
  const live = await openScene({ renderer, assetBase: siteUrl('assets/plates/'), quality: { shadows, shadowMapSize } });
  ctx.assets.live = live;
  return live;
});

/** Stills used by the projection before/without the live scene. */
export const loadSequence = once(async () => {
  const { loadImage } = await import('../../core/loader.js');
  const width = matchMedia('(max-width: 760px)').matches ? 720 : 1440;
  return Promise.all(['mara-night', 'mara-tesela'].map(name => loadImage(siteUrl(`assets/plates/${name}-${width}.webp`))));
});

/** Draw the live diorama at the pixel width the stage asks for. */
export function drawLive(ctx, rect, settings) {
  const live = ctx.assets.live;
  if (!live) return null;
  return live.draw({ width: ctx.stage.renderWidth(rect.w), ...settings });
}
