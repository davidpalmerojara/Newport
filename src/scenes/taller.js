/**
 * taller — #experiencia. Mara works at a laptop among the ruins (looping
 * diorama from production/mara-workspace.js). Phase 2 adds the arrival from the
 * mosaic (pantalla) and taller.cerrar (closing the laptop).
 */
import { isMobile } from '../core/util.js';
import { loadLive } from './shared/live.js';

let seconds = 0;
let paintedAt = -Infinity;
const slot = () => document.querySelector('.experience-art');

export default {
  id: 'taller',
  async load(ctx) {
    await loadLive(ctx);
  },
  enter(ctx) {
    ctx.director.claimCamera('taller');
    ctx.assets.live.configure();
    paintedAt = -Infinity;
  },
  update(ctx, dt) {
    seconds += dt;
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    const interval = isMobile() ? 40 : 29;
    if (stage.slot === node && now - paintedAt < Math.max(interval, ctx.quality.paintInterval(isMobile()))) return true;
    paintedAt = now;
    const rect = stage.fit(stage.prepare(node));
    const width = Math.round(Math.min(rect.w * stage.density, isMobile() ? 520 : 900));
    const model = ctx.assets.live.drawWorkspace({ width, seconds });
    if (!model) return false;
    delete stage.canvas.dataset.motion;
    stage.canvas.dataset.scene = 'workspace';
    stage.put(model, rect);
    return true;
  },
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
