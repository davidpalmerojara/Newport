/**
 * TEMPORARY ADAPTER for the level until src/game delivers
 * `mountGame(ctx, { container, onEvent })` (docs/AVENTURA.md). It wraps the
 * prebuilt `assets/mara-demo/play.js` (Mara Vey engine @9d73d6c), which still
 * brings its own three.js copy, WebGL context and loop — the three things the
 * real mountGame removes. The surface below already follows the contract
 * (start/pause/resume/restart/skip/dispose + onEvent) plus the extras the
 * transitions need (drop, landingFrame, departureFrame, take, canvas).
 */
import { once } from '../../core/loader.js';
import { siteUrl } from '../../core/util.js';

const KEYS = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'jump', ArrowUp: 'jump', KeyW: 'jump',
};

export const loadGame = once(ctx => mountLegacyGame(ctx, {
  container: document.querySelector('[data-demo-stage]'),
  onEvent: (type, detail) => ctx.assets.gameEvents?.(type, detail),
}));

async function mountLegacyGame(ctx, { container: stage, onEvent }) {
  const canvas = stage.querySelector('canvas');
  const header = document.querySelector('.site-header');
  const start = stage.querySelector('[data-demo-start]');
  const complete = stage.querySelector('[data-demo-complete]');
  const continueLink = complete.querySelector('a');
  let playing = false;
  let entered = false;
  let finished = false;
  let session;

  stage.dataset.state = 'loading';
  try {
    const { openLevel } = await import(/* the prebuilt engine, outside the bundle */ siteUrl('assets/mara-demo/play.js'));
    session = await openLevel(canvas, () => {
      playing = false;
      finished = true;
      stage.dataset.state = 'complete';
      complete.hidden = false;
      ctx.input.release(owner);
      continueLink.focus({ preventScroll: true });
      onEvent('won');
    });
  } catch (error) {
    stage.dataset.state = 'unavailable';
    throw error;
  }
  stage.dataset.state = 'ready';

  const owner = {
    element: stage,
    focusTarget: canvas,
    keys: KEYS,
    onKey(code, action, down) { if (playing) session.control(code, action, down); },
    onEscape() { game.pause({ returnFocus: true }); },
    onBlur() { game.pause(); },
    active: () => playing,
    armed() {
      if (!playing) return false;
      const { top, bottom } = stage.getBoundingClientRect();
      return top <= header.offsetHeight + 12 && bottom >= innerHeight * .6;
    },
  };

  stage.addEventListener('focusout', event => {
    if (!stage.contains(event.relatedTarget)) game.pause();
  });
  canvas.addEventListener('pointerdown', () => {
    if (playing) canvas.focus({ preventScroll: true });
  });
  for (const button of stage.querySelectorAll('[data-demo-control]')) {
    button.addEventListener('pointerdown', event => {
      if (!playing) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      session.control(event.pointerId, button.dataset.demoControl, true);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, event => session.control(event.pointerId, button.dataset.demoControl, false));
    }
  }

  const game = {
    canvas,
    stage,
    get playing() { return playing; },
    get started() { return entered; },
    get finished() { return finished; },
    /** The fall into the level, 0..1 (driven by the caida scene). */
    drop: (progress, options) => session.drop(progress, options),
    landingFrame: () => session.landingFrame(),
    departureFrame: () => session.departureFrame(),
    /** Begin (or continue) play. `focus` hands the keyboard to the game. */
    start({ focus = false } = {}) {
      if (finished) return;
      session.start();
      entered = playing = true;
      stage.dataset.drop = '1.000';
      stage.dataset.state = 'playing';
      canvas.tabIndex = 0;
      ctx.input.claim(owner);
      if (focus) canvas.focus({ preventScroll: true });
      onEvent('started');
    },
    resume(options) { game.start(options); },
    pause({ returnFocus = false } = {}) {
      if (!playing) return;
      session.stop();
      playing = false;
      stage.dataset.state = 'paused';
      if (returnFocus) start.focus({ preventScroll: true });
      // Paused by the story (scrolled on): give the keyboard back to the page.
      else if (document.activeElement === canvas) canvas.blur();
      onEvent('paused');
    },
    restart: null, // not exposed by the prebuilt engine; src/game provides it
    skip() {
      game.pause();
      onEvent('skipped');
    },
    /** Hide Mara in the level and return her screen pose (for the liana). */
    take() {
      const pose = session.departureFrame();
      if (!Number.isFinite(pose.x) || pose.x < 0 || pose.x > 1 || pose.y < 0 || pose.y > 1) return null;
      const resume = playing;
      game.pause();
      session.showActor(false);
      return {
        pose,
        restore(rewind) {
          session.showActor(true);
          if (rewind && resume) game.start();
        },
      };
    },
    dispose() {
      game.pause();
      ctx.input.release(owner);
    },
  };
  onEvent('ready');
  return game;
}
