/**
 * taller — #experiencia. Mara types at the laptop in the workspace diorama
 * (assets/models/diorama-workspace.glb), framed by its desktop/mobile camera in
 * the experience art slot. She arrives from `pantalla` and leaves in `cierre`.
 */
import { isMobile } from '../core/util.js';
import { deskMode, typeAtDesk, workspaceReady } from './shared/desk.js';
import { cameraFor, skyCss, configureRenderer, renderDiorama } from './shared/dioramas.js';
import { lightMara } from './shared/mara.js';

let ws = null;
let paintedAt = -Infinity;
const slot = () => document.querySelector('.experience-art');

export default {
  id: 'taller',
  usesMara: true,
  async load(ctx) {
    await ctx.getRenderer();
    [ws] = await workspaceReady(ctx);
    slot().style.setProperty('--sky', skyCss(ws.background));
  },
  enter(ctx) {
    ctx.director.claimCamera('taller');
    configureRenderer(ctx);
    paintedAt = -Infinity;
    if (deskMode() !== 'typing') typeAtDesk(ctx, ws);
  },
  update(ctx) {
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    if (!node.clientWidth) return false; // the live workshop is shown by pantalla; no repeated still here
    if (stage.slot === node && now - paintedAt < Math.max(29, ctx.quality.paintInterval(isMobile()))) return true;
    paintedAt = now;
    const bounds = stage.prepare(node);
    const aspect = bounds.width / bounds.height;
    const camera = cameraFor(ws.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
    const width = stage.renderWidth(bounds.width);
    lightMara(ctx, camera, ws.entry.light?.moon?.from);
    const frame = renderDiorama(ctx, ws.scene, camera, width, Math.round(width / aspect));
    if (!frame) return false;
    stage.canvas.dataset.scene = 'workspace';
    stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height });
    return true;
  },
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
