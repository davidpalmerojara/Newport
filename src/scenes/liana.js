/**
 * liana — Mara leaves the level on a vine and lands on the arch platform where
 * the Tesela chapter begins (#mara-vey → #proyeccion). Reversible; scrolling back
 * returns her to the level (and resumes play if she was playing).
 * TEMPORARY: the vine is still the 2D stroke of mara-exit.js; the rig agent's
 * `grabLiana/descendLiana/letGoLand` actions replace it in phase 2.
 */
import { mix, smooth, clamp } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { maraHolder } from './shared/mara.js';
import { loadGame } from './shared/game.js';
import { landingFrame, loadPhoto, poseMara, renderPlatform } from './shared/photo.js';

let photo = null;
const photoReady = () => photo;

const ease = (value, from, to) => smooth(value, from, to);
let descent = null;
let game = null;

function vine(ctx, anchor, hand, end, progress, height) {
  const alpha = ease(progress, .06, .23) * (1 - ease(progress, .80, 1));
  if (!alpha) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const shade = ctx.createLinearGradient(0, 0, 0, height);
  shade.addColorStop(0, '#181d1b');
  shade.addColorStop(.30, '#73764b');
  shade.addColorStop(.68, '#6a6948');
  shade.addColorStop(1, '#3b4636');
  const curve = offset => {
    ctx.beginPath();
    ctx.moveTo(anchor + offset, -20);
    ctx.bezierCurveTo(anchor - 20 + offset, hand.y * .31, hand.x + 19 + offset, hand.y * .72, hand.x + offset, hand.y);
    ctx.quadraticCurveTo(hand.x - 11 + offset, (hand.y + end.y) * .51, end.x + offset, end.y);
  };
  const width = Math.max(4, height * .010);
  for (const [offset, stroke, size] of [[0, '#19241dc7', width * 1.55], [0, shade, width], [-1.8, '#b2a47996', width * .24]]) {
    curve(offset);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = size;
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const t = (i + 1) / 7;
    const u = 1 - t;
    const x = u ** 3 * anchor + 3 * u ** 2 * t * (anchor - 20) + 3 * u * t ** 2 * (hand.x + 19) + t ** 3 * hand.x;
    const y = -20 * u ** 3 + hand.y * (3 * u ** 2 * t * .31 + 3 * u * t ** 2 * .72 + t ** 3);
    const side = i % 2 ? 1 : -1;
    const leaf = 19 + 10 * Math.sin(i * 2.1 + 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + leaf * .75 * side, y - 18, x + leaf * side, y - 14);
    ctx.quadraticCurveTo(x + leaf * .9 * side, y + 1, x, y);
    ctx.fillStyle = i % 2 ? '#6e7251' : '#485a43';
    ctx.fill();
  }
  ctx.restore();
}

const els = () => ({
  stage: document.querySelector('[data-demo-stage]'),
  project: document.querySelector('.mara-section'),
  chapter: document.querySelector('.cinema'),
  visual: document.querySelector('.cinema-visual'),
  ceiling: document.querySelector('.site-header').offsetHeight,
});

function begin(ctx) {
  const { stage } = els();
  const capture = game?.take();
  if (!capture) return null;
  const { width, height, top } = stage.getBoundingClientRect();
  const { ceiling } = els();
  ctx.stage.overlay.show();
  return {
    capture,
    originX: capture.pose.x * width,
    originY: capture.pose.y * height + top - ceiling,
    actor: ctx.assets.live.lianaTraveler(capture.pose.facing),
    shown: null,
  };
}

function clear(ctx, rewind = false) {
  const { stage, project, chapter } = els();
  descent?.capture.restore(rewind);
  descent = null;
  delete stage.dataset.exit;
  project.style.removeProperty('--mara-descent');
  chapter.style.removeProperty('--mara-descent');
  ctx.stage.overlay.hide();
}

function draw(ctx, p) {
  const live = ctx.assets.live;
  const { stage, project, chapter, visual, ceiling } = els();
  const { width, height, top } = stage.getBoundingClientRect();
  const chapterTop = chapter.getBoundingClientRect().top;
  stage.dataset.exit = p.toFixed(3);
  project.style.setProperty('--mara-descent', ease(p, .26, .55));
  chapter.style.setProperty('--mara-descent', '1');
  const { overlay } = ctx.stage;
  const g = overlay.ctx;
  overlay.prepare(width, height, 1.3);
  g.drawImage(game.canvas, 0, top - ceiling, width, height);
  g.fillStyle = '#101216';
  g.globalAlpha = ease(p, .05, .74);
  g.fillRect(0, 0, width, height);
  g.globalAlpha = 1;

  const bounds = visual.getBoundingClientRect();
  const arrival = ease(p, .36, 1);
  // The art's Tesela platform fills the visual (same camera as tesela-foto);
  // the older diorama is drawn at 6:5.
  const art = photoReady();
  const rect = ctx.stage.fit(bounds, mix(1.17, 1, arrival), art ? bounds.width / bounds.height : 6 / 5);
  rect.x += bounds.left;
  rect.y += bounds.top - Math.max(0, chapterTop - ceiling) - ceiling + height * .19 * (1 - arrival);
  const density = Math.min(devicePixelRatio, 1.3);
  const platformWidth = Math.max(1, Math.round(Math.min(bounds.width * density, width < 760 ? 540 : 980)));
  const showMara = p >= .969;
  if (descent.platform?.width !== platformWidth || descent.showMara !== showMara) {
    let model;
    if (art) {
      poseMara(ctx, 0);
      model = renderPlatform(ctx, platformWidth, Math.round(platformWidth * bounds.height / bounds.width), { hideMara: !showMara });
    } else {
      model = live.draw({ width: platformWidth, orbit: .12, enamel: .20, photo: 0, hideActor: !showMara });
    }
    if (!model) return false;
    const platform = descent.platform ?? document.createElement('canvas');
    platform.width = model.width;
    platform.height = model.height;
    platform.getContext('2d').drawImage(model, 0, 0);
    descent.platform = platform;
    descent.landing = art ? landingFrame(bounds.width / bounds.height) : live.framing();
    descent.showMara = showMara;
  }
  const { platform, landing } = descent;
  const end = { x: rect.x + landing.x * rect.w, y: rect.y + landing.y * rect.h };
  g.globalAlpha = ease(p, .22, .79);
  g.drawImage(platform, rect.x, rect.y, rect.w, rect.h);
  g.globalAlpha = 1;
  if (showMara) return true;

  const { originX, capture } = descent;
  const originY = mix(Math.max(descent.originY, capture.pose.y * height + top - ceiling), descent.originY, ease(p, 0, .24));
  const leap = ease(p, 0, .32);
  const slide = ease(p, .31, .77);
  const step = ease(p, .77, .97);
  const reach = Math.max(width * .23, Math.min(width * .76, originX + width * .17 * capture.pose.facing));
  const catchY = Math.max(height * .27, Math.min(originY - height * .055, end.y - height * .24));
  const sway = Math.sin(slide * Math.PI * 1.8) * width * .044;
  const x = mix(mix(originX, reach, leap) + sway + (end.x - reach) * .55 * slide, end.x, step);
  const y = mix(mix(originY, catchY, leap) - height * .10 * Math.sin(Math.PI * leap) + Math.max(height * .20, end.y - catchY - height * .105) * slide, end.y, step);
  const actor = descent.actor(p);
  const size = mix(capture.pose.height * height, landing.height * rect.h, ease(p, .22, .89)) / actor.height;
  const actorX = x - actor.x * size;
  const actorY = y - actor.y * size;
  const hand = { x: actorX + actor.handX * size, y: actorY + actor.handY * size };
  const grip = ease(p, .23, .33) * (1 - ease(p, .77, .94));
  const restY = mix(catchY - height * .13, end.y - height * .16, slide);
  const attachment = { x: mix(reach + (end.x - reach) * slide * .40, hand.x, grip), y: Math.max(24, mix(restY, hand.y, grip)) };
  const tail = { x: attachment.x + width * .045, y: Math.min(height * 1.1, attachment.y + height * .44) };
  vine(g, reach + width * .10, attachment, tail, p, height);
  g.drawImage(actor.surface, actorX, actorY, size, size);
  return true;
}

export default {
  id: 'liana',
  get usesMara() { return maraHolder() !== 'nivel'; },
  async load(ctx) {
    await Promise.all([
      loadLive(ctx),
      loadGame(ctx).then(session => { game = session; }, () => null),
      loadPhoto(ctx).then(set => { photo = set; }, () => null),
    ]);
  },
  enter(ctx) {
    ctx.director.claimCamera('liana');
    ctx.assets.live.configure();
  },
  update(ctx, dt, progress) {
    if (!game || !ctx.assets.live) return false;
    if (!descent) {
      if (progress >= 1) return false;
      descent = begin(ctx);
      if (!descent) return false;
    }
    const target = clamp(progress);
    descent.shown ??= target;
    const p = Math.abs(target - descent.shown) < .004 ? target : mix(descent.shown, target, 1 - Math.exp(-dt * 1000 / 58));
    descent.shown = p;
    if (p === 0 && progress === 0) {
      clear(ctx, true);
      return false;
    }
    if (!draw(ctx, p)) {
      clear(ctx);
      return false;
    }
    return p !== target;
  },
  pause() {},
  exit(ctx, { direction }) {
    if (descent) clear(ctx, direction < 0);
  },
  dispose(ctx) { if (descent) clear(ctx); },
};
