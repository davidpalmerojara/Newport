/**
 * hero — #inicio. The diorama from Mara Vey: Mara jumps off the stairs
 * (hero.intro), then explores the terrace (hero.explore). The poster in the HTML
 * is visible from the first paint; the live scene cross-fades over it when ready.
 */
import { loadLive } from './shared/live.js';
import { hero, paintHero } from './shared/hero-frame.js';

export default {
  id: 'hero',
  async load(ctx) {
    // Not awaited: the scene is "ready" immediately and paints once the 3D lands.
    loadLive(ctx).then(() => ctx.director.invalidate(), () => {});
  },
  enter(ctx) {
    ctx.director.claimCamera('hero');
    ctx.assets.live?.configure();
  },
  update(ctx, dt) {
    if (!ctx.assets.live) return false;
    return paintHero(ctx, dt);
  },
  get state() {
    return hero.seconds < 2.42 ? 'hero.intro' : 'hero.explore';
  },
  pause() {},
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
