/**
 * caida — Mara leaves the hero diorama and falls into the level while the page
 * scrolls from #inicio to #mara-vey. Reversible: scrolling back lifts her up
 * again. Ported from mara-demo.js (takeOff/paint), driven by the director.
 * Until the level has loaded she only takes off (progress capped at .13).
 */
import { clamp, mix, smooth } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { maraHolder } from './shared/mara.js';
import { loadGame } from './shared/game.js';
import { hero, heroSlot, locateMara, paintHero } from './shared/hero-frame.js';

let flight = null;
let game = null;

const header = () => document.querySelector('.site-header');
const levelStage = () => document.querySelector('[data-demo-stage]');
const heroSection = () => document.querySelector('.hero');

function takeOff(ctx, progress, direction) {
  const origin = locateMara(ctx);
  const ceiling = header().offsetHeight;
  if (!origin || origin.y - origin.height < ceiling || origin.y > innerHeight) return null;
  const live = ctx.assets.live;
  const render = live.traveler({ yaw: ctx.mara?.yaw });
  // The diorama stays behind, without Mara.
  const { stage } = ctx;
  stage.prepare(heroSlot());
  const backdrop = live.draw({ width: stage.renderWidth(hero.rect.w), ...hero.settings, hideActor: true });
  if (backdrop) stage.put(backdrop, hero.rect);
  levelStage().dataset.entry = 'crossing';
  stage.overlay.show();
  // The fall maps onto the whole beat (reversible); entering mid-beat eases in
  // from the stairs, entering from below starts where the scroll is.
  return { origin, render, startAt: 0, shown: direction < 0 ? progress : 0 };
}

function release(ctx) {
  flight = null;
  ctx.stage.overlay.hide();
  heroSection().style.removeProperty('--mara-crossing');
  const stage = levelStage();
  delete stage.dataset.entry;
  if (!game?.started) {
    delete stage.dataset.drop;
    game?.drop(1, { redraw: true, hidden: true }); // (the level shows Mara when it starts: nivel.enter)
  }
}

function paint(ctx, shown) {
  const stage = levelStage();
  const ceiling = header().offsetHeight;
  const stageTop = stage.getBoundingClientRect().top;
  const { clientWidth: width, clientHeight: height } = stage;
  const { overlay } = ctx.stage;
  const picture = overlay.ctx;
  if (overlay.prepare(width, height, 1.35)) flight.destination = undefined;
  if (game && !flight.destination) flight.destination = game.landingFrame();
  const offset = Math.min(0, stageTop - ceiling) * smooth(clamp((shown - .8) / .2));
  heroSection().style.setProperty('--mara-crossing', smooth(clamp((shown - .05) / .55)));

  if (game) {
    game.drop(shown, { hidden: true });
    picture.drawImage(game.canvas, 0, offset, width, height);
    const edge = height * mix(1.08, -.35, smooth(shown));
    const mask = picture.createLinearGradient(0, edge - height * .22, 0, edge + height * .22);
    mask.addColorStop(0, 'transparent');
    mask.addColorStop(1, '#fff');
    picture.globalCompositeOperation = 'destination-in';
    picture.fillStyle = mask;
    picture.fillRect(0, 0, width, height);
    picture.globalCompositeOperation = 'source-over';
  }

  const { origin, destination = { x: .35, y: .75, height: .19 } } = flight;
  const travel = smooth(shown);
  const x = mix(origin.x, destination.x * width, travel);
  const follow = smooth(clamp(shown / .26));
  const ledge = mix(Math.max(origin.y, locateMara(ctx)?.y ?? origin.y), origin.y, follow);
  const dive = shown ** 2;
  const y = mix(ledge - ceiling, destination.y * height, dive) - Math.sin(Math.PI * shown) * height * .12 + offset;
  const actor = flight.render(shown);
  const size = mix(origin.height, destination.height * height, travel) / actor.height;
  picture.drawImage(actor.surface, x - actor.x * size, y - actor.y * size, size, size);
  stage.dataset.drop = shown.toFixed(3);
}

export default {
  id: 'caida',
  // The level holds Mara (game mode) once it has her: then it drives her, not the director.
  get usesMara() { return maraHolder() !== 'nivel'; },
  async load(ctx) {
    loadGame(ctx).then(session => { game = session; ctx.director.invalidate(); }, () => {});
    await loadLive(ctx).catch(() => null);
  },
  enter(ctx, { direction }) {
    ctx.director.claimCamera('caida');
    ctx.assets.live?.configure();
    this.direction = direction;
  },
  update(ctx, dt, progress) {
    if (!ctx.assets.live) return false;
    // Once the visitor has played, the page simply scrolls between both worlds.
    if (game?.started || levelStage().dataset.state === 'unavailable') {
      if (flight) release(ctx);
      return paintHero(ctx, dt);
    }
    if (!flight) {
      flight = takeOff(ctx, progress, this.direction);
      this.direction = 1;
      if (!flight) return paintHero(ctx, dt);
    }
    const target = Math.min(game ? 1 : .13, clamp((progress - flight.startAt) / (1 - flight.startAt)));
    flight.shown = Math.abs(target - flight.shown) < .003 ? target : mix(flight.shown, target, 1 - Math.exp(-dt * 1000 / 63));
    if (flight.shown === 0 && progress === 0) {
      release(ctx);
      return paintHero(ctx, dt);
    }
    paint(ctx, flight.shown);
    return flight.shown !== target;
  },
  pause() {},
  exit(ctx) {
    if (flight) release(ctx);
  },
  dispose(ctx) { if (flight) release(ctx); },
};
