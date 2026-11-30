/**
 * cierre — #contacto (taller.cerrar → cierre, docs/STORYBOARD.md). Scroll-driven
 * and reversible (mara.scrub): in the workspace Mara closes the laptop (the lid
 * follows her hand), stands up and walks out towards WALK_exit while the camera
 * follows; then, in the closing diorama, she walks from MARA_arrive to stand
 * under the arch by the lantern. The contact links are plain HTML beside it and
 * usable at any moment.
 */
import { between, ease, isMobile, mix } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { bakeLeave, leaveDesk, workspaceReady } from './shared/desk.js';
import { DIORAMA_MARA_SCALE, THREE, cameraFor, loadDiorama, skyCss } from './shared/dioramas.js';
import { lightMara, takeMara } from './shared/mara.js';

const slot = () => document.querySelector('.cierre-visual');
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .05, 120);
let ws = null;
let closing = null;
let paintedAt = -Infinity;
let leaveDuration = 9; // until the bake reports the real one
let arriveDuration = 5;
const CUT = .5; // progress where the closing diorama takes over

function closingBeat(ctx, t) {
  const mara = ctx.mara;
  if (takeMara('closing')) {
    mara.reset();
    mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
    closing.scene.add(mara.object3d);
    mara.setGround(closing.groundAt);
  }
  const from = closing.anchor('MARA_arrive');
  const under = closing.anchor('MARA_under_arch');
  const result = mara.scrub([['walkTo', { point: under, speed: .7 }], ['idle', { variants: [] }, 2]], t, { from: { position: from, yaw: Math.PI }, key: 'closing-arrive' });
  if (result.duration) arriveDuration = result.duration;
}

function frameCamera(entry, aspect, follow, k, zoom) {
  const base = cameraFor(entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  const target = base.userData.target.clone().lerp(follow, k);
  view.aspect = aspect;
  view.fov = base.fov * mix(1, zoom, k);
  view.position.copy(base.position).add(target.clone().sub(base.userData.target));
  view.lookAt(target);
  view.updateProjectionMatrix();
}

export default {
  id: 'cierre',
  usesMara: true,
  async load(ctx) {
    await loadLive(ctx).catch(() => null);
    [[ws], closing] = await Promise.all([workspaceReady(ctx), loadDiorama(ctx, 'closing')]);
    slot().style.setProperty('--sky', skyCss(closing.background));
  },
  enter(ctx) {
    ctx.director.claimCamera('cierre');
    ctx.assets.live?.configure();
    paintedAt = -Infinity;
  },
  update(ctx, dt, p) {
    const mara = ctx.mara;
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    if (stage.slot === node && now - paintedAt < ctx.quality.paintInterval(isMobile()) && Math.abs(p - this.last) < .002) return true;
    paintedAt = now;
    this.last = p;
    const bounds = stage.prepare(node);
    const aspect = bounds.width / bounds.height;
    const inWorkspace = p < CUT;
    let diorama;
    if (inWorkspace) {
      diorama = ws;
      const t = between(p, .04, CUT) * leaveDuration;
      if (mara) {
        const duration = leaveDesk(ctx, ws, t);
        if (duration) leaveDuration = duration;
        else bakeLeave(ctx, ws);
      }
      const follow = mara ? mara.object3d.position.clone().setY(.9) : ws.exit;
      frameCamera(ws.entry, aspect, follow, ease(between(p, .2, CUT)) * .6, .85);
    } else {
      diorama = closing;
      if (mara) closingBeat(ctx, between(p, CUT, .92) * arriveDuration);
      const follow = (mara ? mara.object3d.position : closing.anchor('MARA_under_arch')).clone().setY(1.3);
      frameCamera(closing.entry, aspect, follow, ease(between(p, CUT, 1)) * .45, .9);
    }
    node.style.setProperty('--sky', skyCss((inWorkspace ? ws : closing).background));
    const width = stage.renderWidth(bounds.width);
    lightMara(ctx, view, diorama.entry.light?.moon?.from);
    const frame = ctx.assets.live?.renderView(diorama.scene, view, width, Math.round(width / aspect));
    if (!frame) return false;
    stage.canvas.dataset.scene = inWorkspace ? 'workspace-leave' : 'closing';
    // A short dip through the night sky at the cut.
    const dip = 1 - Math.min(1, Math.abs(p - CUT) / .035);
    stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height }, 1 - dip);
    return true;
  },
  get state() { return this.last !== undefined && this.last < .3 ? 'taller.cerrar' : 'cierre'; },
  exit() {},
  dispose() {},
};
