/**
 * nivel — #mara-vey. The playable level. While the visitor plays
 * (nivel.jugando ⇄ nivel.pausa) the stage stays pinned for a scroll band
 * (.nivel-track) so small scrolls do not interrupt the game; the keyboard
 * belongs to the game only while its canvas has focus (src/core/input.js).
 * Buttons: Pausa (Esc), Saltar el juego, Seguir el portfolio, Reiniciar (when the
 * engine supports it).
 */
import { loadGame } from './shared/game.js';

let game = null;
let userPaused = false;
let skipped = false;
let bound = false;

function bind(ctx) {
  if (bound) return;
  bound = true;
  ctx.assets.gameEvents = type => {
    if (type === 'skipped') skipped = true;
    if (type === 'started') skipped = false;
    ctx.director.invalidate();
  };
  const stage = document.querySelector('[data-demo-stage]');
  stage.querySelector('[data-demo-pause]')?.addEventListener('click', () => {
    userPaused = true;
    game?.pause({ returnFocus: true });
  });
  const restart = stage.querySelector('[data-demo-restart]');
  restart?.addEventListener('click', () => game?.restart?.());
  stage.querySelector('[data-demo-skip]')?.addEventListener('click', () => {
    game?.skip();
    // Continue the story: the liana starts right after the level's band.
    // Continue the story at the Mara Vey card, right after the level.
    const track = ctx.director.timeline.byId('ficha');
    const range = track && ctx.director.timeline.range(track);
    if (range && ctx.director.running) scrollTo({ top: range[0] + 2, behavior: 'smooth' });
  });
  for (const button of stage.querySelectorAll('[data-demo-pause], [data-demo-skip]')) button.hidden = false;
}

async function ready(ctx) {
  bind(ctx);
  game ??= await loadGame(ctx);
  const restart = document.querySelector('[data-demo-restart]');
  if (restart) restart.hidden = typeof game.restart !== 'function';
  return game;
}

/** «Tomar el control» / «Continuar la prueba» (works without the adventure too). */
export async function takeControl(ctx) {
  let session;
  try { session = await ready(ctx); } catch { return; }
  const { bottom } = session.stage.getBoundingClientRect();
  if (bottom <= document.querySelector('.site-header').offsetHeight) return;
  userPaused = false;
  session.start({ focus: true });
}

const fullyVisible = stage => {
  const { top, bottom } = stage.getBoundingClientRect();
  return top <= document.querySelector('.site-header').offsetHeight + 2 && bottom >= innerHeight - 2;
};

export default {
  id: 'nivel',
  async load(ctx) {
    await ready(ctx);
  },
  enter(ctx, { jump }) {
    ctx.director.claimCamera('nivel');
    if (!game || game.finished) return;
    if (!game.started) game.drop(1, { redraw: true });
    if (userPaused || skipped) return;
    // The fall just ended (or the menu brought us here): Mara is ready and the
    // keyboard goes to the game, so Space jumps instead of scrolling the page.
    const active = document.activeElement;
    // A button inside the stage keeps its focus (keyboard users chose it).
    const onButton = game.stage.contains(active) && active?.matches?.('button, a');
    // Tabbing to «Tomar el control» brings the level into view without starting
    // it (the button would hide while focused); a press starts it.
    if (onButton) return;
    const free = (!active || active === document.body || game.stage.contains(active) || jump || active.closest('h2, section > [tabindex]'));
    game.start({ focus: Boolean(free && fullyVisible(game.stage)) });
  },
  update(ctx, dt) {
    return game ? game.update(dt) : false; // the level steps and draws with the shared renderer (src/game)
  },
  get state() {
    if (!game) return 'nivel.listo';
    if (game.finished) return 'nivel.ganado';
    if (skipped) return 'nivel.saltado';
    if (game.playing) return 'nivel.jugando';
    return game.started ? 'nivel.pausa' : 'nivel.listo';
  },
  pause() { game?.pause(); },
  resume() {},
  exit(ctx, { to }) {
    // The liana takes Mara out of the level itself (and pauses it).
    if (to !== 'liana') game?.pause();
  },
  dispose() { game?.dispose(); },
};
