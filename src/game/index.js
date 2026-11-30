// The portfolio's playable level («El umbral»), built on a trimmed copy of the Mara Vey engine (src/game/engine,
// plataformgame @b48bd46). Contract: docs/AVENTURA.md § Juego.
//
//   const game = await mountGame(ctx, { container, onEvent })
//   game.start({ fromDrop: true })   // Mara drops in from above and lands on the level's real start
//   game.pause(); game.resume(); game.restart(); game.skip(); game.dispose()
//   onEvent(type, detail): 'ready' | 'started' | 'paused' | 'resumed' | 'restarted' | 'won' | 'skipped' | 'lost'
//
// Rendering: with ctx.renderer (the page's one renderer) the level draws its own scene with its own camera into it
// (renderer state saved / restored around the draw); without it, it makes a canvas in `container`. The frame loop: when
// the page has a director (ctx.director) it calls game.update(dt) once per frame while the level is on screen; otherwise
// the level runs its own requestAnimationFrame loop. Input is claimed only while the level is being played AND the
// focus is inside `container` — the page never stays locked; the level pauses on blur, a hidden tab or focus leaving.
import { Vector3, LineCurve3 } from 'three';
import { Game } from './engine/game/game.js';
import { EV } from './engine/game/events.js';
import { FX } from './engine/fx/fx.js';
import { setAssetBase } from './engine/art/modelUrl.js';
import { createView, pickTier } from './view.js';
import { createInput } from './input.js';
import { createTouch } from './touch.js';
import { createUi, FULL_GAME_URL } from './ui.js';
import { wireJuice, createSfx } from './juice.js';
import { makeHero } from './hero.js';
import level from './level.js';

export { FULL_GAME_URL };
const FIXED = 1 / 120;
const DROP_H = 9;           // start({fromDrop}): she enters this many tiles above the start, falling

/**
 * @param {object} ctx  { three?, renderer?, scene?, camera?, director?, mara?, quality?, reducedMotion? } (docs/AVENTURA.md)
 * @param {{container:HTMLElement, onEvent?:(type:string, detail?:object)=>void, assetBase?:string, lang?:'es'|'en',
 *          toolbar?:boolean, loop?:'own'|'external', driveMara?:boolean, preserveDrawingBuffer?:boolean}} opts
 */
export async function mountGame(ctx = {}, opts = {}) {
  const { container, onEvent = () => {}, lang = document.documentElement.lang?.startsWith('en') ? 'en' : 'es' } = opts;
  if (!container) throw new Error('mountGame: container is required');
  setAssetBase(opts.assetBase ?? '/assets/game/');
  const emit = (type, detail = {}) => { try { onEvent(type, detail); } catch (e) { console.error(e); } };

  // ---------------------------------------------------------------- DOM host
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.classList.add('mg-host');
  if (!container.hasAttribute('tabindex')) container.tabIndex = 0;
  let canvas = null;
  if (!ctx.renderer) {
    canvas = document.createElement('canvas');
    canvas.className = 'mg-canvas';
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation';
    canvas.setAttribute('aria-hidden', 'true');
    container.prepend(canvas);
  }

  // ---------------------------------------------------------------- engine
  const tier = pickTier(ctx.quality);
  const R = createView({ renderer: ctx.renderer, canvas, tier, preserveDrawingBuffer: opts.preserveDrawingBuffer });
  let status = 'loading';   // loading → ready → playing ⇄ paused → won | skipped; disposed
  const focusInside = () => container.contains(document.activeElement);
  const input = createInput({
    isActive: () => status === 'playing' && focusInside(),
    onCommand: (cmd) => (cmd === 'pause' ? api.pause() : api.restart()),
  });
  const fx = new FX();
  const sfx = createSfx();
  const game = new Game({ renderer: R.renderer, R, input, fx, makeHero: () => makeHero(ctx, { driveUpdate: opts.driveMara !== false }) });
  try {
    await game.load(level);
  } catch (e) {
    R.dispose(); canvas?.remove();
    emit('lost', { reason: 'load', error: String(e?.message ?? e) });
    throw e;
  }
  wireJuice(game, sfx);
  if (ctx.reducedMotion) game.camera.shake = () => {};   // (no screen shake with prefers-reduced-motion)
  game.hideHero = true;     // hidden until start(): the page's «caída» shows her falling first

  // ---------------------------------------------------------------- UI
  const ui = createUi(container, { lang, toolbar: opts.toolbar !== false, onAction: (a) => {
    if (a === 'pause') api.pause();
    else if (a === 'resume') api.resume();
    else if (a === 'restart') api.restart();
    else if (a === 'skip') api.skip();
  } });
  container.setAttribute('aria-label', ui.t('region'));
  if (!container.getAttribute('role')) container.setAttribute('role', 'region');
  ui.setCoins(0, game.coinCount);
  const touch = createTouch(ui.root, { input, t: ui.t });
  let touchSeen = matchMedia('(pointer: coarse)').matches;

  // ---------------------------------------------------------------- size + camera framing
  let lastW = 0, lastH = 0;
  function resize() {
    const r = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (!ctx.renderer && (w !== lastW || h !== lastH)) { lastW = w; lastH = h; R.resize(w, h); }
    else if (ctx.renderer) R.resize();
    game.resize(...(ctx.renderer ? [R.aspect(), 1] : [w, h]));
    // touch layout: the floor sits above the thumb buttons (GameCamera bands, as in the game)
    game.camera.setBands({ top: 0.08, bottom: touch.visible ? (h > w ? 0.17 : 0.24) : 0 });
    needsRender = true;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // ---------------------------------------------------------------- the clock (fixed 120 Hz steps, interpolated draw)
  let acc = 0, needsRender = true, dropping = false, wonSent = false;
  let stepHook = null;   // QA: called before every fixed step (production/review-mara-demo.mjs drives keys from it)
  function step(dt) {
    stepHook?.(dt, game);
    if (dropping && game.player.grounded) { dropping = false; game.cutscene = false; }
    game.step(dt);
  }
  function frame(dt) {
    if (status === 'disposed') return;
    dt = Math.min(0.1, Math.max(0, dt));
    input.poll();
    const live = status === 'playing' || status === 'won' || status === 'skipped';
    if (live) {
      acc += dt;
      let n = 0;
      while (acc >= FIXED && n < 12) { step(FIXED); acc -= FIXED; n++; if (status === 'paused') { acc = 0; break; } }
      if (n >= 12) acc = 0;
      const p = game.player;
      ui.setCoins(game.stats.coinsLevel, game.coinCount);
      ui.setHint(status === 'playing' && p.liana ? 'rope' : '');
      ui.tick(dt);
    }
    if (live || needsRender) {
      game.render(live ? acc / FIXED : 1, live ? dt : 0);
      needsRender = false;
    }
  }

  let raf = 0, last = -1;
  const ownLoop = opts.loop ? opts.loop === 'own' : !ctx.director;
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    const now = ts / 1000;
    if (last < 0) last = now;
    const dt = now - last; last = now;
    frame(dt);
  }
  if (ownLoop) raf = requestAnimationFrame(loop);

  // ---------------------------------------------------------------- state changes
  game.events.on(EV.LEVEL_CLEAR, (d) => {
    if (status !== 'playing') return;
    status = 'won'; wonSent = true;
    input.release(); touch.show(false); ui.showHelp(false); ui.setHint('');
    ui.showWin(true, { coins: d.coins, total: d.coinsTotal });
    emit('won', { ...d, anchors: anchors() });
  });
  game.events.on(EV.RESCUE, (d) => { if (d.phase === 'start') emit('fell', { x: d.fromX, y: d.fromY }); });

  const onBlur = () => { if (status === 'playing') api.pause({ reason: 'blur' }); };
  const onVis = () => { if (document.hidden) onBlur(); };
  const onFocusOut = (e) => {
    if (status !== 'playing') return;
    const to = e.relatedTarget;
    if (to && !container.contains(to)) api.pause({ reason: 'focus' });
  };
  const onPointer = (e) => {
    if (e.pointerType === 'touch') { if (!touchSeen) { touchSeen = true; if (status === 'playing') { touch.show(true); resize(); } } }
    if (status === 'playing' && !focusInside()) container.focus({ preventScroll: true });
  };
  // Esc / Enter while paused with the focus in the level: back to the game
  const onKeyPaused = (e) => {
    if (status !== 'paused' || !focusInside()) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); api.resume(); }
  };
  addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVis);
  container.addEventListener('focusout', onFocusOut);
  container.addEventListener('pointerdown', onPointer);
  addEventListener('keydown', onKeyPaused);
  input.attach();
  const onLost = (e) => { e.preventDefault?.(); if (status !== 'disposed') { api.pause({ reason: 'context' }); emit('lost', { reason: 'contextlost' }); } };
  R.renderer.domElement.addEventListener('webglcontextlost', onLost);

  function anchors() {
    const a = level.anchors;
    return { ...a, player: { x: game.player.x, y: game.player.y } };
  }
  function enterPlay() {
    status = 'playing';
    touch.show(touchSeen);
    resize();
    ui.showPause(false); ui.showWin(false);
    // (always: the button that got here may sit in a panel that has just been hidden, which drops the focus)
    container.focus({ preventScroll: true });
  }

  const api = {
    get status() { return status; },
    /** The level's three.js scene and camera (the director may blend from / to them). */
    get scene() { return game.scene; },
    get camera() { return game.camera.cam; },
    /** World points the other beats use (start, goal, edge, the long liana: docs in src/game/level.js). */
    get anchors() { return anchors(); },
    get stats() { return { ...game.stats, coinsTotal: game.coinCount }; },
    /** Advance and draw one frame (the director calls this when it owns the loop). */
    update(dt) { frame(dt); },
    /** Redraw now (e.g. after the director resized the shared renderer). */
    render() { resize(); needsRender = true; frame(0); },
    resize,
    focus() { container.focus({ preventScroll: true }); },
    /** Project a world point (z = 0 plane by default) to container-relative CSS px. */
    project(x, y, z = 0) {
      const v = game.camera.cam.position.clone().set(x, y, z).project(game.camera.cam);
      const r = container.getBoundingClientRect();
      return { x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height };
    },
    setSound(on) { sfx.on = on; },
    /** The shared Mara (ctx.mara, or the one the level made on a page without it). */
    get mara() { return game.hero.mara; },
    /**
     * Stop driving Mara (game mode off: mara.setLocomotion(null)); she stays where she stands, still in the level's
     * scene, for the page's «liana» beat: mara.play('grabLiana', { rope: game.ropeCurve() }). restart() takes her back.
     */
    releaseHero() { game.hero.release(); needsRender = true; },
    /** The long liana past the edge as a world-space curve, top → bottom (for grabLiana / descendLiana). */
    ropeCurve() {
      const l = level.anchors.liana;
      return new LineCurve3(new Vector3(l.x, l.y, 0), new Vector3(l.x, l.tipY, 0));
    },
    start({ fromDrop = true } = {}) {
      if (status === 'disposed' || status === 'playing') return;
      if (status !== 'ready' && status !== 'paused') game.resetLevel();
      game.hideHero = false;
      const p = game.player;
      if (fromDrop) {
        p.y = p.py = level.anchors.start.y + DROP_H; p.vy = -2; p.grounded = false;
        game.cutscene = true; dropping = true;   // no input until her feet touch the start
      }
      acc = 0;
      enterPlay();
      ui.showHelp(true);
      emit('started', { fromDrop });
    },
    pause({ reason = 'user' } = {}) {
      if (status !== 'playing') return;
      status = 'paused';
      input.release(); touch.show(false); ui.setHint('');
      ui.showPause(true);
      needsRender = true;
      emit('paused', { reason });
    },
    resume() {
      if (status !== 'paused') return;
      enterPlay();
      emit('resumed');
    },
    restart() {
      if (status === 'disposed' || status === 'loading') return;
      input.release();
      game.resetLevel();
      game.hideHero = false; dropping = false; game.cutscene = false; wonSent = false;
      acc = 0;
      enterPlay();
      ui.showHelp(true);
      emit('restarted');
    },
    skip() {
      if (status === 'disposed' || status === 'loading') return;
      input.release(); touch.show(false); ui.showPause(false); ui.showHelp(false); ui.setHint('');
      game.hideHero = false; dropping = false; game.cutscene = false;
      game.finishAtEdge();
      status = 'skipped';
      ui.showWin(false);
      needsRender = true;
      emit('skipped', { anchors: anchors() });
    },
    dispose() {
      if (status === 'disposed') return;
      status = 'disposed';
      cancelAnimationFrame(raf);
      ro.disconnect();
      input.detach();
      removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVis);
      container.removeEventListener('focusout', onFocusOut);
      container.removeEventListener('pointerdown', onPointer);
      removeEventListener('keydown', onKeyPaused);
      R.renderer.domElement.removeEventListener('webglcontextlost', onLost);
      touch.dispose(); ui.dispose();
      sfx.on = false;
      game.dispose();
      R.dispose();
      canvas?.remove();
      container.classList.remove('mg-host');
    },
    /** QA / scripted runs: the engine objects (not part of the page contract). */
    get _debug() {
      return {
        game, input, R, tier, wonSent,
        onStep(fn) { stepHook = fn; },
        /** Put her at (x, y) and redraw one frame there (QA screenshots of each part of the level). */
        place(x, y) {
          const p = game.player;
          p.x = p.px = x; p.y = p.py = y; p.vx = p.vy = 0;
          game.camera.snap(p, game.level);
          for (let i = 0; i < 30; i++) game.step(FIXED);   // let her settle and the camera ease
          game.render(1, FIXED);
        },
        /** Block until the GPU has drawn everything queued (a 1-pixel read). */
        flush() { const gl = R.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
        /** Stop / restart the own rAF loop (headless screenshots of a still frame). */
        freeze(v) {
          if (!ownLoop) return;
          cancelAnimationFrame(raf);
          if (!v) { last = -1; raf = requestAnimationFrame(loop); }
        },
      };
    },
  };

  resize();
  status = 'ready';
  needsRender = true;
  if (!ownLoop) frame(0);
  emit('ready', { anchors: anchors(), tier, sharedRenderer: !!ctx.renderer });
  return api;
}
