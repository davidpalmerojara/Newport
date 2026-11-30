/**
 * cierre — #contacto (taller.cerrar → cierre). Mara finishes, closes the laptop
 * (the lid follows her hand through closeLaptop's onLid), stands up and walks to
 * the arch at the edge of the workspace diorama; the camera follows her and the
 * light turns into a calm, warm backlight that echoes the hero's arch. The
 * contact links are plain HTML beside it and usable at any moment.
 * Until mara.scrub() exists the actions start at scroll thresholds; scrolling
 * back above the first one sits her at the desk again (instant).
 */
import { between, ease, isMobile, mix } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { loadMara } from './shared/mara.js';
import { atDesk, deskPhase, deskSet, fastForward, leaveDesk, seat } from './shared/desk.js';

const slot = () => document.querySelector('.cierre-visual');
let rig = null;
let paintedAt = -Infinity;
let follow = null;

function setupRig(ctx) {
  const T = ctx.three;
  const set = deskSet(ctx);
  if (!set) return null;
  const base = set.ws.camera;
  const view = base.clone();
  const look0 = new T.Vector3(-.32, 1.14, .05);
  const offset = base.position.clone().sub(look0);
  // A low warm light behind the arch: a silhouette, like the hero at dusk.
  const dusk = new T.DirectionalLight(0xffc38a, 0);
  dusk.position.copy(set.arch).add(new T.Vector3(-3.5, 2.2, -1.2));
  dusk.target.position.copy(set.arch);
  set.ws.scene.add(dusk, dusk.target);
  return { view, look0, offset, baseH: (base.top - base.bottom) / 2, dusk, look: look0.clone() };
}

export default {
  id: 'cierre',
  usesMara: true,
  async load(ctx) {
    await loadLive(ctx);
    await loadMara(ctx).catch(() => null);
  },
  enter(ctx, { jump }) {
    ctx.director.claimCamera('cierre');
    ctx.assets.live.configure();
    rig ??= setupRig(ctx);
    paintedAt = -Infinity;
    if (ctx.mara && !atDesk()) seat(ctx, { instant: true });
    // Arriving from the menu: the resting state is the end of the walk.
    if (jump && ctx.mara && deskPhase() === 'typing') {
      leaveDesk(ctx, () => ctx.director.invalidate());
      fastForward(ctx, 16).then(() => ctx.director.invalidate());
    }
  },
  update(ctx, dt, p) {
    const live = ctx.assets.live;
    const set = deskSet(ctx);
    if (!rig || !set) return false;
    const mara = ctx.mara;
    // Story thresholds (reversible: back above .06 she is typing again).
    if (mara) {
      if (p > .12 && deskPhase() === 'typing') leaveDesk(ctx, () => ctx.director.invalidate());
      else if (p < .06 && deskPhase() !== 'typing') seat(ctx, { instant: true });
    }
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    if (stage.slot === node && now - paintedAt < ctx.quality.paintInterval(isMobile())) return true;
    paintedAt = now;
    const bounds = stage.prepare(node);
    const aspect = bounds.width / bounds.height;
    // Camera: from the desk framing towards Mara and the arch.
    const k = ease(between(p, .1, .85));
    const T = ctx.three;
    const target = mara ? mara.object3d.position.clone().add(new T.Vector3(0, .9, 0)) : set.arch;
    const goal = rig.look0.clone().lerp(target.lerp(set.arch.clone().setY(set.arch.y + 1.1), .35), k);
    rig.look.lerp(goal, 1 - Math.exp(-dt * 4)); // smooth follow
    if (!follow) rig.look.copy(goal);
    follow = true;
    const { view } = rig;
    view.position.copy(rig.look).add(rig.offset.clone().multiplyScalar(mix(1, .8, k)));
    view.lookAt(rig.look);
    const halfH = rig.baseH * mix(1, .74, k);
    view.top = halfH;
    view.bottom = -halfH;
    view.right = halfH * aspect;
    view.left = -view.right;
    view.updateProjectionMatrix();
    rig.dusk.intensity = 2.6 * ease(between(p, .3, .9));
    const width = stage.renderWidth(bounds.width);
    const frame = live.renderView(set.ws.scene, view, width, Math.round(width / aspect));
    if (!frame) return false;
    stage.canvas.dataset.scene = 'cierre';
    stage.put(frame, { x: 0, y: 0, w: bounds.width, h: bounds.height });
    return true;
  },
  get state() {
    const phase = deskPhase();
    return phase === 'arrived' || phase === 'walking' ? 'cierre' : phase && phase !== 'typing' ? 'taller.cerrar' : 'cierre';
  },
  exit() { follow = null; },
  dispose() {},
};
