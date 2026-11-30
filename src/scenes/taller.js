/**
 * taller — #experiencia. Mara works at a laptop among the ruins. With the
 * shared Mara (src/mara) she sits down and alternates type / think / glance at
 * the desk (src/scenes/shared/desk.js); until she is ready, the keyframed actor
 * of live-scene.js types. She arrives here from `pantalla` and leaves in `cierre`.
 */
import { isMobile } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { loadMara } from './shared/mara.js';
import { atDesk, deskPhase, seat } from './shared/desk.js';

let seconds = 0;
let paintedAt = -Infinity;
const slot = () => document.querySelector('.experience-art');

function begin(ctx, jump) {
  if (!ctx.mara || !ctx.three || !ctx.assets.live || atDesk()) return;
  seat(ctx, { instant: jump });
}

export default {
  id: 'taller',
  usesMara: true,
  async load(ctx) {
    await loadLive(ctx);
    await loadMara(ctx).catch(() => null);
  },
  enter(ctx, { jump }) {
    ctx.director.claimCamera('taller');
    ctx.assets.live.configure();
    paintedAt = -Infinity;
    // Back from the closing space (or a jump): she is at the desk again, typing.
    if (atDesk() && deskPhase() !== 'typing') seat(ctx, { instant: true });
    else begin(ctx, jump);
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
    const actor = atDesk() ? 'external' : 'legacy';
    const model = ctx.assets.live.drawWorkspace({ width, seconds, actor });
    if (!model) return false;
    delete stage.canvas.dataset.motion;
    stage.canvas.dataset.scene = 'workspace';
    stage.put(model, rect);
    return true;
  },
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
