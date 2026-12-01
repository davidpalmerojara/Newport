/**
 * cierre — #contacto (taller.cerrar → cierre, docs/STORYBOARD.md). Scroll-driven
 * and reversible (mara.scrub): in the workspace Mara closes the laptop (the lid
 * follows her hand), stands up and walks out towards WALK_exit while the camera
 * follows; then, in the closing diorama, she walks from MARA_arrive to stand
 * under the arch by the lantern. The contact links are plain HTML beside it and
 * usable at any moment.
 */
import { between, ease, isMobile, mix } from '../core/util.js';
import { bakeLeave, leaveDesk, workspaceReady } from './shared/desk.js';
import { DIORAMA_MARA_SCALE, THREE, cameraFor, loadDiorama, skyCss, configureRenderer, renderDiorama } from './shared/dioramas.js';
import { lightMara, rimFor, takeMara } from './shared/mara.js';

const slot = () => document.querySelector('.cierre-visual');
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .05, 120);
let ws = null;
let closing = null;
let paintedAt = -Infinity;
let leaveDuration = 9; // until the bake reports the real one
let arriveDuration = 5;
const CUT = .42; // progress where the closing diorama takes over

function closingBeat(ctx, t) {
  const mara = ctx.mara;
  if (takeMara('closing')) {
    mara.reset();
    mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
    closing.scene.add(mara.object3d);
    mara.setGround(closing.groundAt);
    rimFor(mara, true);
  }
  const from = closing.anchor('MARA_arrive');
  const under = closing.anchor('MARA_under_arch');
  // Under the arch she turns to the visitor and waves (if the rig has `wave`).
  const visitor = under.clone().add(new ctx.three.Vector3(0, 1.5, 6));
  const end = mara.actions?.wave ? [['wave', { target: visitor, side: 'R', waves: 3 }]] : [['turnTo', { yaw: 0 }], ['idle', { variants: [] }, 2]];
  const result = mara.scrub([['walkTo', { point: under, speed: .7 }], ...end], t, { from: { position: from, yaw: Math.PI }, key: 'closing-arrive-wave' });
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
    await ctx.getRenderer();
    [[ws], closing] = await Promise.all([workspaceReady(ctx), loadDiorama(ctx, 'closing')]);
    slot().style.setProperty('--sky', skyCss(closing.background));
  },
  enter(ctx) {
    ctx.director.claimCamera('cierre');
    configureRenderer(ctx);
    paintedAt = -Infinity;
  },
  update(ctx, dt, p) {
    const mara = ctx.mara;
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    const previous = this.last;
    this.last = p; // the state follows the scroll even on throttled frames
    if (stage.slot === node && now - paintedAt < ctx.quality.paintInterval(isMobile()) && Math.abs(p - previous) < .002) return true;
    paintedAt = now;
    const bounds = stage.prepare(node);
    const aspect = bounds.width / bounds.height;
    const inWorkspace = p < CUT;
    const width = stage.renderWidth(bounds.width);
    const height = Math.round(width / aspect);
    const rect = { x: 0, y: 0, w: bounds.width, h: bounds.height };
    // Mara: leaving the desk (workspace), then arriving under the arch (closing).
    if (mara && inWorkspace) {
      const duration = leaveDesk(ctx, ws, between(p, .04, CUT - .02) * leaveDuration);
      if (duration) leaveDuration = duration;
      else bakeLeave(ctx, ws);
    } else if (mara) closingBeat(ctx, between(p, CUT + .03, .85) * arriveDuration);
    // A continuous truck between the two islands (same night sky) instead of a cut.
    const pan = ease(between(p, CUT - .07, CUT + .07));
    const drawIsland = (diorama, follow, k, zoom, x) => {
      frameCamera(diorama.entry, aspect, follow, k, zoom);
      lightMara(ctx, view, diorama.entry.light?.moon?.from);
      const frame = renderDiorama(ctx, diorama.scene, view, width, height);
      if (frame) stage.put(frame, { ...rect, x });
      return Boolean(frame);
    };
    let ok = true;
    if (pan < 1) {
      const follow = mara && inWorkspace ? mara.object3d.position.clone().setY(.9) : ws.exit.clone().setY(.9);
      ok = drawIsland(ws, follow, ease(between(p, .2, CUT)) * .6, .85, -pan * bounds.width) && ok;
    }
    if (pan > 0) {
      const follow = (mara && !inWorkspace ? mara.object3d.position : closing.anchor('MARA_arrive')).clone().setY(1.3);
      ok = drawIsland(closing, follow, ease(between(p, CUT, 1)) * .45, .9, (1 - pan) * bounds.width) && ok;
    }
    node.style.setProperty('--sky', skyCss((pan < .5 ? ws : closing).background));
    stage.canvas.dataset.scene = pan < .5 ? 'workspace-leave' : 'closing';
    return ok;
  },
  get state() { return (this.last ?? 0) < .3 ? 'taller.cerrar' : 'cierre'; },
  exit() {},
  dispose() {},
};
