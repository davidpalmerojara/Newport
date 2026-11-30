/**
 * The level for the page: src/game's `mountGame` (docs/AVENTURA.md § Juego) mounted on the stage
 * `[data-demo-stage]`, drawing with the page's ONE renderer (ctx.renderer) into the stage's own <canvas> (a 2D
 * surface: no second WebGL context, no second three.js, no loop of its own — the nivel scene calls update(dt) from the
 * director's frame). The shared Mara (ctx.mara) plays the level in game mode while the level holds her.
 *
 * The page keeps its own stage UI (start / pause / restart / skip / complete, the touch buttons) and its keyboard
 * ownership (src/core/input.js); this adapter feeds both into the level. Surface for the scenes:
 * start/pause/resume/restart/skip/dispose + update, drop, landingFrame, departureFrame, take, canvas.
 */
import { once } from '../../core/loader.js';
import { siteUrl } from '../../core/util.js';
import { loadMara, takeMara } from './mara.js';

const KEYS = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyZ: 'jump', KeyK: 'jump',
  ArrowDown: 'down', KeyS: 'down',
  ShiftLeft: 'run', ShiftRight: 'run', KeyX: 'run', KeyJ: 'run',
  KeyR: 'restart',
};

export const loadGame = once(ctx => mountPageGame(ctx, {
  container: document.querySelector('[data-demo-stage]'),
  onEvent: (type, detail) => ctx.assets.gameEvents?.(type, detail),
}));

async function mountPageGame(ctx, { container: stage, onEvent }) {
  const canvas = stage.querySelector('canvas');
  const header = document.querySelector('.site-header');
  const start = stage.querySelector('[data-demo-start]');
  const complete = stage.querySelector('[data-demo-complete]');
  const continueLink = complete.querySelector('a');
  let level;

  stage.dataset.state = 'loading';
  try {
    if (!(await ctx.getRenderer())) throw new Error('WebGL unavailable');
    await loadMara(ctx).catch(error => console.warn('[nivel] shared Mara unavailable, the level brings its own', error));
    const { mountGame } = await import('../../game/index.js');
    level = await mountGame(ctx, {
      container: stage,
      surface: canvas,
      focusTarget: canvas,
      keyboard: false, // src/core/input.js owns the keyboard: see `owner` below
      touch: false, // the stage's own [data-demo-control] buttons
      touchBand: matchMedia('(pointer: coarse)').matches,
      coinsLow: true, // touch layouts: the stage's key bar sits on top, the coin counter goes low between the buttons
      toolbar: false,
      panels: false,
      help: false,
      loop: 'external',
      assetBase: siteUrl('assets/game/'),
      onClaimMara: () => takeMara('nivel'),
      onEvent: relay,
    });
  } catch (error) {
    stage.dataset.state = 'unavailable';
    throw error;
  }
  stage.dataset.state = 'ready';
  Object.defineProperty(stage, '__level', { value: level, configurable: true });   // (QA: production/review-mara-demo.mjs)

  function relay(type, detail) {
    switch (type) {
      case 'started': case 'resumed': case 'restarted':
        stage.dataset.state = 'playing';
        pauseButton(true);
        clearTopBar();
        complete.hidden = true;
        canvas.tabIndex = 0;
        ctx.input.claim(owner);
        pump();
        break;
      case 'paused':
        stage.dataset.state = 'paused';
        pauseButton(false); // («Continuar la prueba» is the way back: no «Pausa» that does nothing, QA m13)
        break;
      case 'won':
        stage.dataset.state = 'complete';
        complete.hidden = false;
        ctx.input.release(owner);
        continueLink.focus({ preventScroll: true });
        break;
      case 'skipped':
        stage.dataset.state = 'complete';
        ctx.input.release(owner);
        break;
      default: break;
    }
    if (type !== 'ready') onEvent(type, detail);
    ctx.director.invalidate();
  }

  const owner = {
    element: stage,
    focusTarget: canvas,
    keys: KEYS,
    onKey(code, action, down) {
      if (action === 'restart') { if (down) game.restart(); return; }
      level.key(action, down);
    },
    onEscape() { game.pause({ returnFocus: true }); },
    onBlur() { game.pause(); },
    active: () => level.playing,
    armed() {
      if (!level.playing) return false;
      const { top, bottom } = stage.getBoundingClientRect();
      return top <= header.offsetHeight + 12 && bottom >= innerHeight * .6;
    },
  };

  // With the adventure off (reduced motion, «Ver sin animación») nobody runs the nivel scene: the level keeps itself
  // going on its own frames while it is played, and stops as soon as the director has it again.
  let pumping = false, last = 0;
  function pump() {
    if (pumping) return;
    pumping = true;
    last = performance.now();
    requestAnimationFrame(function tick(now) {
      const director = ctx.director.running && ctx.director.scene === 'nivel';
      const more = !director && level.update(Math.min(100, now - last) / 1000);
      last = now;
      if (more) requestAnimationFrame(tick);
      else pumping = false;
    });
  }

  function pauseButton(shown) {
    const b = stage.querySelector('[data-demo-pause]');
    if (!b) return;
    if (!shown && b === document.activeElement) start.focus({ preventScroll: true });
    b.hidden = !shown;
  }

  // the level's chips (goal, rope hint) sit under the stage's key bar when that bar is at the top (touch layouts)
  function clearTopBar() {
    const bar = stage.querySelector('.mara-demo-keys');
    const r = bar?.getBoundingClientRect(), top = stage.getBoundingClientRect().top;
    const below = r && r.height && r.top - top < stage.clientHeight / 3 ? Math.round(r.bottom - top) : 0;
    stage.style.setProperty('--mg-top', `${below}px`);
  }
  addEventListener('resize', clearTopBar);

  canvas.addEventListener('pointerdown', () => {
    if (level.playing) canvas.focus({ preventScroll: true });
  });
  for (const button of stage.querySelectorAll('[data-demo-control]')) {
    button.addEventListener('pointerdown', event => {
      if (!level.playing) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      level.key(button.dataset.demoControl, true);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, () => level.key(button.dataset.demoControl, false));
    }
  }

  const game = {
    canvas,
    stage,
    level,
    get playing() { return level.playing; },
    get started() { return level.started; },
    get finished() { return level.finished; },
    /** One director frame while the nivel scene is active: true = wants another frame. */
    update: dt => level.update(dt),
    /** The fall into the level, 0..1 (driven by the caida scene); hidden: the page draws its own falling Mara. */
    drop: (progress, options) => level.drop(progress, options),
    landingFrame: () => level.landingFrame(),
    departureFrame: () => level.departureFrame(),
    /** Begin (or continue) play. `focus` hands the keyboard to the game. */
    start({ focus = false } = {}) {
      if (level.finished || level.status === 'skipped') return;
      if (level.status === 'paused') level.resume();
      else level.start({ fromDrop: false });
      if (focus) canvas.focus({ preventScroll: true });
      else if (document.activeElement === canvas) canvas.blur();
    },
    resume(options) { game.start(options); },
    pause({ returnFocus = false } = {}) {
      if (!level.playing) return;
      level.pause();
      if (returnFocus) start.focus({ preventScroll: true });
      // Paused by the story (scrolled on): give the keyboard back to the page.
      else if (document.activeElement === canvas) canvas.blur();
    },
    restart() {
      level.restart();
      canvas.focus({ preventScroll: true });
    },
    skip() { level.skip(); },
    /** Hide Mara in the level and return her pose / world position at the liana (see src/game/index.js take()). */
    take: () => level.take(),
    dispose() {
      ctx.input.release(owner);
      level.dispose();
    },
  };
  onEvent('ready');
  return game;
}
