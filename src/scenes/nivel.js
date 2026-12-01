/**
 * nivel — #mara-vey (P03). The level is an offer, never a toll (DIRECCION §2.2):
 * the page shows the level's still frame and a card, «Jugar el nivel» or «Seguir
 * la historia». Only «Jugar» mounts the short level (src/game/mount.js,
 * variant 'short', 15–20 s): three.js, the engine, Mara and the level download
 * then, never before.
 *
 * The level owns its HUD (toolbar: Pausa · Reiniciar · Salir del juego · juego
 * completo; pause and win panels; touch buttons) and its keys, which are the
 * game's only while the focus is inside it. Wheel and touch-drag still scroll
 * the page; it pauses by itself below 35 % visibility, on a hidden tab and on
 * blur. «Seguir la historia ↓» on the win panel and «Salir del juego» unmount it
 * and the story goes on at the Mara Vey card (#p-mara-vey).
 * The level's state feeds the narrative state through `level` (src/core/beats.js).
 */
import { level } from '../core/beats.js';

const STATE = { playing: 'nivel.jugando', paused: 'nivel.pausa', won: 'nivel.ganado', skipped: 'nivel.saltado' };
let handle = null;
let ending = false;

const stage = () => document.querySelector('[data-demo-stage]');

function webgl() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

function report(ctx, status) {
  level.state = STATE[status] ?? (handle ? 'nivel.listo' : level.state ?? 'nivel.listo');
  ctx.director.invalidate();
}

/** Unmount the level and go on with the story at the Mara Vey card (P04). */
function finish(ctx, how) {
  if (ending) return;
  ending = true;
  const el = stage();
  // Let the level's own handler return before it is torn down.
  queueMicrotask(() => {
    handle?.destroy();
    handle = null;
    ending = false;
    el.dataset.state = 'idle';
    el.querySelector('.mara-level')?.replaceChildren();
    level.state = how === 'won' ? 'nivel.ganado' : 'nivel.saltado';
    // The story goes on at the Mara Vey card (what the game is), right under the level.
    const card = document.getElementById('p-mara-vey');
    if (ctx.director.running) ctx.director.jumpTo('mara-vey', card);
    else card?.scrollIntoView({ block: 'start' });
    const heading = document.getElementById('mara-title');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    ctx.director.invalidate();
  });
}

/** «Jugar el nivel» / «Continuar la prueba» (with or without the adventure). */
export async function takeControl(ctx) {
  const el = stage();
  if (!el) return;
  if (handle) {
    handle.resume();
    handle.focus();
    return;
  }
  if (!webgl()) {
    el.dataset.state = 'unavailable';
    return;
  }
  let host = el.querySelector('.mara-level');
  if (!host) {
    host = document.createElement('div');
    host.className = 'mara-level';
    el.append(host);
  }
  el.dataset.state = 'loading';
  const { mountLevel } = await import('../game/mount.js');
  handle = mountLevel(host, {
    variant: 'short',
    lang: document.documentElement.lang === 'en' ? 'en' : 'es',
    onEvent(type) {
      if (type === 'started' || type === 'resumed' || type === 'restarted') el.dataset.state = 'playing';
      else if (type === 'paused') el.dataset.state = 'paused';
      report(ctx, handle?.status);
    },
    onFinish: () => finish(ctx, 'won'),
    onSkip: () => finish(ctx, 'skipped'),
  });
  Object.defineProperty(el, '__level', { get: () => handle, configurable: true }); // (QA: production/qa/game.mjs)
  try {
    await handle.ready;
  } catch (error) {
    console.warn('[nivel] level unavailable', error);
    handle?.destroy();
    handle = null;
    el.dataset.state = 'unavailable';
    return;
  }
  if (!handle) return;
  el.dataset.state = 'playing';
  handle.focus();
  report(ctx, handle.status);
}
