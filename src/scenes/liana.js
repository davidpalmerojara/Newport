/**
 * liana — from the level (#mara-vey) down to the Tesela platform (#proyeccion),
 * in 3D and reversible (docs/STORYBOARD.md). The level hands Mara over
 * (game.take(): she disappears from the level) while it fades out; she is
 * already hanging from the liana of the Tesela diorama (liana.glb at
 * LIANA_anchor, curve from liana.json) at grip_t, then — scrubbed —
 * descendLiana{fromHang} → letGoLand → walkTo MARA_photo, where the photo beat
 * starts. The camera descends with her into the `tesela-foto` framing, and the
 * render rect shrinks onto the .cinema-visual slot, so the hand-over is exact.
 */
import { between, clamp, ease, mix } from '../core/util.js';
import { loadGame } from './shared/game.js';
import { loadPhoto } from './shared/photo.js';
import { lightMara, loadMara, maraHolder, prebake, takeMara } from './shared/mara.js';
import { DIORAMA_MARA_SCALE, THREE, cameraFor, configureRenderer, loadProp, renderDiorama } from './shared/dioramas.js';

let game = null;
let set = null;
let rope = null;
let capture = null;
let shown = null;
let beatDuration = 9;
const view = new THREE.PerspectiveCamera(22.9, 16 / 9, .05, 120);

async function setupRope(ctx, photo) {
  const json = await (await fetch(new URL('assets/models/liana.json', document.baseURI))).json();
  const anchor = photo.anchor('LIANA_anchor');
  const curve = new THREE.CatmullRomCurve3(json.points.map(p => new THREE.Vector3(...p).add(anchor)));
  const liana = await loadProp('liana');
  const top = liana.getObjectByName('ANCHOR_top');
  liana.position.copy(anchor).sub(top ? top.position : new THREE.Vector3());
  photo.scene.add(liana);
  return { curve, gripT: json.grip_t ?? .42, liana };
}

const BEAT = () => [
  ['descendLiana', { rope: rope.curve, fromHang: true, startT: rope.gripT, yaw: set.yaw }],
  ['letGoLand', {}],
  ['walkTo', { point: set.spot, speed: .9, face: set.yaw }],
];

const beatOptions = () => ({ from: { position: rope.curve.getPoint(rope.gripT), yaw: set.yaw }, key: 'liana-tesela' });

function take(ctx) {
  const mara = ctx.mara;
  if (!takeMara('liana')) return;
  mara.reset();
  mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
  set.scene.add(mara.object3d);
  mara.object3d.visible = true;
  mara.setGround(set.groundAt);
}

function els() {
  return {
    stage: document.querySelector('[data-demo-stage]'),
    project: document.querySelector('.mara-section'),
    chapter: document.querySelector('.cinema'),
    visual: document.querySelector('.cinema-visual'),
    ceiling: document.querySelector('.site-header').offsetHeight,
  };
}

function clear(ctx, rewind = false) {
  const { stage, project, chapter } = els();
  capture?.restore(rewind);
  capture = null;
  shown = null;
  delete stage.dataset.exit;
  project.style.removeProperty('--mara-descent');
  chapter.style.removeProperty('--mara-descent');
  ctx.stage.overlay.hide();
}

function draw(ctx, p) {
  const mara = ctx.mara;
  const { stage, project, chapter, visual, ceiling } = els();
  const { width, height, top } = stage.getBoundingClientRect();
  stage.dataset.exit = p.toFixed(3);
  chapter.style.setProperty('--mara-descent', '1');
  const { overlay } = ctx.stage;
  overlay.show();
  overlay.prepare(width, height, 1.3);
  const g = overlay.ctx;
  // The level, fading out behind the dusk sky of the platform.
  g.drawImage(game.canvas, 0, top - ceiling, width, height);
  g.globalAlpha = ease(between(p, .02, .3));
  const bg = set.background;
  const sky = g.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, bg.top ?? '#2a2547');
  sky.addColorStop(.62, bg.horizon ?? bg.bottom ?? '#a8789a');
  sky.addColorStop(1, bg.bottom ?? '#e59c78');
  g.fillStyle = sky;
  g.fillRect(0, 0, width, height);
  g.globalAlpha = 1;
  // Where the render goes: the whole stage at first, the photo slot at the end.
  const v = visual.getBoundingClientRect();
  const k = ease(between(p, .72, 1));
  const rect = { x: mix(0, v.left, k), y: mix(0, v.top - ceiling, k), w: mix(width, v.width, k), h: mix(height, v.height, k) };
  // Fade the sky into the page's dark at the end (the slot has its own sky behind it).
  const aspect = rect.w / rect.h;
  const end = cameraFor(set.entry, aspect < 1 ? 'mobile9x16' : 'desktop16x9', aspect);
  const grip = rope.curve.getPoint(rope.gripT);
  const anchor = rope.curve.getPoint(0);
  // Early on the view looks up the rope to the island it hangs from.
  const follow = (mara ? mara.object3d.position.clone().add(new THREE.Vector3(0, 1, 0)) : grip).lerp(anchor, .45 * (1 - ease(between(p, .15, .6))));
  const away = end.position.clone().sub(end.userData.target).normalize();
  const u = ease(between(p, .05, 1));
  const target = follow.clone().lerp(end.userData.target, u);
  const distance = mix(10, end.position.distanceTo(end.userData.target), u);
  view.aspect = aspect;
  view.fov = end.fov;
  view.position.copy(target).addScaledVector(away, distance);
  view.lookAt(target);
  view.updateProjectionMatrix();
  configureRenderer(ctx);
  lightMara(ctx, view, set.entry.light?.key?.from);
  const w = Math.max(1, Math.round(rect.w * Math.min(devicePixelRatio, 1.3)));
  const frame = renderDiorama(ctx, set.scene, view, Math.min(w, 1200), Math.round(Math.min(w, 1200) / aspect));
  if (!frame) return false;
  g.globalAlpha = ease(between(p, .08, .3));
  g.drawImage(frame, rect.x, rect.y, rect.w, rect.h);
  g.globalAlpha = 1;
  // As the view settles into the photo slot, the sky around it gives way to the
  // page, so the island is framed by the slot, not cut against the sky (QA m2).
  if (k > 0) {
    g.fillStyle = `rgb(16 18 22 / ${k})`;
    g.fillRect(0, 0, width, rect.y);
    g.fillRect(0, rect.y + rect.h, width, height - rect.y - rect.h);
    g.fillRect(0, rect.y, rect.x, rect.h);
    g.fillRect(rect.x + rect.w, rect.y, width - rect.x - rect.w, rect.h);
  }
  return true;
}

export default {
  id: 'liana',
  // The level holds Mara (game mode) until take(); then the scrub poses her.
  get usesMara() { return maraHolder() !== 'nivel'; },
  async load(ctx) {
    const [photo] = await Promise.all([
      loadPhoto(ctx),
      loadGame(ctx).then(session => { game = session; }, () => null),
    ]);
    set = photo;
    rope = await setupRope(ctx, photo);
    await loadMara(ctx).catch(() => null);
    prebake(ctx, BEAT(), beatOptions(), set.groundAt)?.then(result => { if (result?.duration) beatDuration = result.duration; });
  },
  enter(ctx) {
    ctx.director.claimCamera('liana');
  },
  update(ctx, dt, progress) {
    const mara = ctx.mara;
    if (!game || !set || !rope) return false;
    if (!capture) {
      if (progress >= 1) return false;
      capture = game.take() ?? { restore() {} };
    }
    const target = clamp(progress);
    shown ??= target;
    shown = Math.abs(target - shown) < .004 ? target : mix(shown, target, 1 - Math.exp(-dt * 1000 / 58));
    let baking = false;
    if (mara?.scrub) {
      take(ctx);
      const result = mara.scrub(BEAT(), between(shown, .05, .97) * beatDuration, beatOptions());
      if (result.duration) beatDuration = result.duration;
      baking = result.duration === null;
    }
    if (shown === 0 && progress === 0) {
      clear(ctx, true);
      return false;
    }
    draw(ctx, shown);
    return shown !== target || baking;
  },
  pause() {},
  exit(ctx, { direction }) {
    if (capture) clear(ctx, direction < 0);
  },
  dispose(ctx) { if (capture) clear(ctx); },
};
