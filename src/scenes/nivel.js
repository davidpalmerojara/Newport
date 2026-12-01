/**
 * nivel — #mara-vey (P03). The level is an offer, never a toll (DIRECCION §2.2):
 * the page shows its still frame and a card, «Jugar el nivel» or «Seguir la
 * historia». three.js and the engine load only when the visitor asks to play.
 *
 * Playing never blocks the scroll: the keyboard belongs to the game only while
 * its canvas has focus (src/core/input.js), and the level pauses by itself as
 * soon as the stage leaves the view. Pausa · Reiniciar · Saltar el juego.
 * The level's state (nivel.jugando, …) feeds the narrative state through
 * `level` (src/core/beats.js).
 */
import { level } from '../core/beats.js';
import { loadGame } from './shared/game.js';

let game = null;
let skipped = false;
let bound = false;

function report(ctx) {
  level.state = !game ? 'nivel.listo'
    : game.finished ? 'nivel.ganado'
    : skipped ? 'nivel.saltado'
    : game.playing ? 'nivel.jugando'
    : game.started ? 'nivel.pausa' : 'nivel.listo';
  ctx.director.invalidate();
}

function bind(ctx) {
  if (bound) return;
  bound = true;
  ctx.assets.gameEvents = type => {
    if (type === 'skipped') skipped = true;
    if (type === 'started') skipped = false;
    report(ctx);
  };
  const stage = document.querySelector('[data-demo-stage]');
  stage.querySelector('[data-demo-pause]')?.addEventListener('click', () => game?.pause({ returnFocus: true }));
  stage.querySelector('[data-demo-restart]')?.addEventListener('click', () => game?.restart?.());
  stage.querySelector('[data-demo-skip]')?.addEventListener('click', () => {
    game?.skip();
    // Continue the story at the Mara Vey card, right after the level.
    const track = ctx.director.timeline.byId('ficha');
    const range = ctx.director.running && track && ctx.director.timeline.range(track);
    if (range) scrollTo({ top: range[0] + 2, behavior: 'smooth' });
    else document.getElementById('p-mara-vey')?.scrollIntoView({ block: 'start' });
  });
  for (const button of stage.querySelectorAll('[data-demo-pause], [data-demo-skip]')) button.hidden = false;
  // The story goes on when the visitor scrolls away: the level pauses itself.
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && game?.playing) game.pause();
  }, { threshold: .35 }).observe(stage);
}

/** «Jugar el nivel» / «Continuar la prueba» (with or without the adventure). */
export async function takeControl(ctx) {
  bind(ctx);
  try {
    game ??= await loadGame(ctx);
  } catch {
    return;
  }
  const restart = document.querySelector('[data-demo-restart]');
  if (restart) restart.hidden = typeof game.restart !== 'function';
  const { bottom } = game.stage.getBoundingClientRect();
  if (bottom <= document.querySelector('.site-header').offsetHeight) return;
  game.start({ focus: true });
  report(ctx);
}
