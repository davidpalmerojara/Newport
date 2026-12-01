// The portfolio's playable level («El umbral»), built on a trimmed copy of the Mara Vey engine (src/game/engine,
// plataformgame @b48bd46). Contract: docs/AVENTURA.md § Juego.
//
//   const game = await mountGame(ctx, { container, onEvent })
//   game.start({ fromDrop: true })   // Mara drops in from above and lands on the level's real start
//   game.pause(); game.resume(); game.restart(); game.skip(); game.dispose()
//   onEvent(type, detail): 'ready' | 'started' | 'paused' | 'resumed' | 'restarted' | 'won' | 'skipped' | 'lost' | 'fell'
//
// Rendering: with ctx.renderer (the page's one renderer) the level draws its own scene with its own camera into it
// (renderer state saved / restored around the draw) and, given `surface` (a 2D canvas), copies each frame there and
// sizes the renderer for it; without ctx.renderer it makes a WebGL canvas of its own in `container` (test page). The
// frame loop: with a director (ctx.director) the page calls game.update(dt) once per frame while the level is on
// screen; otherwise the level runs its own requestAnimationFrame loop. Input: with `keyboard: true` (default) the
// level listens to the keyboard itself, claiming keys only while it is played AND the focus is inside `container`;
// with `keyboard: false` the page feeds actions through game.key(action, down). Either way the page never stays
// locked: the level pauses on blur, a hidden tab or the focus leaving `container`.
//
// Transitions (the page's «caída» and «liana» beats): drop(progress, {hidden}) poses the fall onto the start and draws
// it (scrubbable, reversible, no simulation); landingFrame() / departureFrame() give Mara's feet and height in the
// frame (0..1); take() hides her in the level and returns that pose plus her world position for the narrative.
import { Vector3, LineCurve3, MathUtils } from 'three';
import { Game } from './engine/game/game.js';
import { EV } from './engine/game/events.js';
import { FX } from './engine/fx/fx.js';
import { setAssetBase, assetBase } from './engine/art/modelUrl.js';
import { createView, pickTier } from './view.js';
import { createInput } from './input.js';
import { createTouch } from './touch.js';
import { createUi, loadUiCss, FULL_GAME_URL } from './ui.js';
import { wireJuice, createSfx } from './juice.js';
import { makeHero } from './hero.js';
import longLevel from './level.js';

export { FULL_GAME_URL };
const FIXED = 1 / 120;
const DROP_H = 9;           // start({fromDrop}): she enters this many tiles above the start, falling
const MARA_H = 1.76;        // her height (m = tiles) for the frame helpers
const PORTRAIT_W = 7.6;     // portrait screens: tiles of width the camera keeps (the game's 11.5 made her ~40 px tall)
const INTRO_MS = 6000;      // the first-play card stays until the first input or this long

/**
 * @param {object} ctx  { three?, renderer?, scene?, camera?, director?, mara?, quality?, reducedMotion? } (docs/AVENTURA.md)
 * @param {{container:HTMLElement, onEvent?:(type:string, detail?:object)=>void, assetBase?:string, lang?:'es'|'en',
 *          surface?:HTMLCanvasElement, maxDpr?:number, focusTarget?:HTMLElement, keyboard?:boolean, touch?:boolean,
 *          toolbar?:boolean, panels?:boolean, help?:boolean, loop?:'own'|'external', driveMara?:boolean,
 *          onClaimMara?:()=>void, intro?:boolean, introMs?:number, coinsLow?:boolean, preserveDrawingBuffer?:boolean,
 *          level?:object, maraUrl?:string, finishLabel?:boolean, skipLabel?:'skip'|'exit'}} opts
 *   level: the level def (default the long «El umbral»). finishLabel: the win panel offers «Seguir la historia ↓»
 *   (emits 'finish'). skipLabel 'exit': the toolbar's skip reads «Salir del juego».
 *   surface: 2D canvas the frames are copied to (shared renderer). focusTarget: what gets the focus when play starts
 *   (default container). touch / toolbar / panels (pause + win) / help: the level's own UI pieces (default all on).
 *   driveMara: the level calls mara.update(dt) itself while it holds her (default true). onClaimMara: told whenever the
 *   level takes the shared Mara into its scene.
 */
export async function mountGame(ctx = {}, opts = {}) {
  const level = opts.level ?? longLevel;   // (src/game/level-short.js: the film's «Corto» variant, via src/game/mount.js)
  const { container, onEvent = () => {}, lang = document.documentElement.lang?.startsWith('en') ? 'en' : 'es' } = opts;
  if (!container) throw new Error('mountGame: container is required');
  setAssetBase(opts.assetBase ?? '/assets/game/');
  const emit = (type, detail = {}) => { try { onEvent(type, detail); } catch (e) { console.error(e); } };
  const css = loadUiCss(`${assetBase()}ui.css`);   // (a linked stylesheet: the production CSP forbids inline styles)
  const focusTarget = opts.focusTarget ?? container;
  const surface = ctx.renderer ? opts.surface ?? null : null;
  const s2d = surface?.getContext('2d', { alpha: false }) ?? null;

  // ---------------------------------------------------------------- DOM host
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.classList.add('mg-host');
  if (!focusTarget.hasAttribute('tabindex')) focusTarget.tabIndex = 0;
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
    onAction: () => firstInput(),
  });
  const fx = new FX();
  const sfx = createSfx();
  const game = new Game({ renderer: R.renderer, R, input, fx,
    makeHero: () => makeHero(ctx, { driveUpdate: opts.driveMara !== false, onClaim: opts.onClaimMara, url: opts.maraUrl }) });
  try {
    await game.load(level);
  } catch (e) {
    R.dispose(); canvas?.remove();
    emit('lost', { reason: 'load', error: String(e?.message ?? e) });
    throw e;
  }
  wireJuice(game, sfx);
  if (ctx.reducedMotion) game.camera.shake = () => {};   // (no screen shake with prefers-reduced-motion)
  game.hideHero = true;     // hidden until the level shows her (start, or the end of the page's fall)
  const claimHero = () => game.hero.claim(game.scene);
  if (!ctx.mara) claimHero();   // (her own Mara on the test page: nobody else uses her)

  // ---------------------------------------------------------------- UI
  await css;
  const ui = createUi(container, { lang, toolbar: opts.toolbar !== false, coinsLow: !!opts.coinsLow, finish: !!opts.finishLabel, skipLabel: opts.skipLabel, onAction: (a) => {
    if (a === 'pause') api.pause();
    else if (a === 'resume') api.resume();
    else if (a === 'restart') api.restart();
    else if (a === 'skip') api.skip();
    else if (a === 'finish') emit('finish', { ...game.stats, coinsTotal: game.coinCount });
  } });
  const panels = opts.panels !== false, help = opts.help !== false;
  if (!container.getAttribute('aria-label')) container.setAttribute('aria-label', ui.t('region'));
  if (!container.getAttribute('role')) container.setAttribute('role', 'region');
  ui.setCoins(0, game.coinCount);
  const touch = createTouch(ui.root, { input, t: ui.t });
  const touchOn = opts.touch !== false;
  let touchSeen = touchOn && matchMedia('(pointer: coarse)').matches;
  ui.setTouch(matchMedia('(pointer: coarse)').matches);
  // the page's language switch (portfolio.js): re-render every string
  const onLang = (e) => { const l = e.detail?.lang; if (l) { ui.setLang(l); container.setAttribute('aria-label', ui.t('region')); } };
  document.addEventListener('portfolio-language', onLang);

  // ---------------------------------------------------------------- first-play intro → goal chip
  const intro = opts.intro !== false;
  let introShown = false, introOn = false, introTimer = 0;
  function showIntro() {
    if (!intro) return;
    if (introShown) { ui.showGoal(true); return; }
    introShown = introOn = true;
    const ms = opts.introMs ?? INTRO_MS;
    ui.showIntro(true, ms + 1000);
    introTimer = setTimeout(introDone, ms);
  }
  function introDone() {
    clearTimeout(introTimer);
    if (introOn) { introOn = false; ui.showIntro(false); }
    if (status === 'playing' && intro) ui.showGoal(true);
  }
  function firstInput() {
    if (introOn) introDone();
    if (status === 'playing' && !game.cutscene) ui.setTouch(input.lastDevice === 'touch' || matchMedia('(pointer: coarse)').matches);
  }

  // ---------------------------------------------------------------- size + camera framing
  let lastW = 0, lastH = 0, needsRender = true;
  function resize() {
    const r = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    // portrait phones: closer camera so Mara reads (≥ ~90 px on a 390 × 844 phone); the look-ahead keeps the next jump
    game.camera.hMin = h > w * 1.15 ? PORTRAIT_W : 11.5;
    game.camera.lookMul = h > w * 1.15 ? 2.8 : 1;   // (and looks further ahead: the next ledge stays in the frame)
    if (!ctx.renderer) {
      if (w !== lastW || h !== lastH) { lastW = w; lastH = h; R.resize(w, h); }
      game.resize(w, h);
    } else {
      sizeShared();
      game.resize(R.aspect(), 1);
    }
    // touch layout: the floor sits above the thumb buttons (GameCamera bands, as in the game)
    game.camera.setBands({ top: 0.08, bottom: touch.visible || opts.touchBand ? (h > w ? 0.17 : 0.24) : 0 });
    needsRender = true;
  }
  /** Shared renderer + surface: size both for the surface's CSS box (capped density), only when it changes. */
  const _size = new Vector3();
  let sharedW = 0, sharedH = 0;
  function sizeShared() {
    if (!surface) return false;
    const w = Math.max(1, surface.clientWidth || container.clientWidth), h = Math.max(1, surface.clientHeight || container.clientHeight);
    const d = Math.min(window.devicePixelRatio || 1, opts.maxDpr ?? { low: 1, med: 1.25, high: 1.5 }[tier]);
    const pw = Math.round(w * d), ph = Math.round(h * d);
    if (surface.width !== pw || surface.height !== ph) { surface.width = pw; surface.height = ph; }
    // the renderer is shared: other scenes size it for themselves, so set ours before every draw (cheap when equal)
    const r = R.renderer;
    r.getSize(_size);
    if (r.getPixelRatio() !== 1) r.setPixelRatio(1);
    if (_size.x !== pw || _size.y !== ph) r.setSize(pw, ph, false);
    if (pw === sharedW && ph === sharedH) return false;
    sharedW = pw; sharedH = ph;
    R.resize(); game.resize(pw / ph, 1);   // (the post chain's targets follow OUR size only)
    return true;
  }
  /** Draw the posed frame: render, then (shared renderer) copy it to the surface in the same task. */
  function draw(alpha, dt) {
    if (ctx.renderer) sizeShared();
    game.render(alpha, dt);
    if (s2d) s2d.drawImage(R.renderer.domElement, 0, 0, surface.width, surface.height);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // ---------------------------------------------------------------- the clock (fixed 120 Hz steps, interpolated draw)
  let acc = 0, dropping = false, wonSent = false, taken = null, started = false, endT = 0;
  let stepHook = null;   // QA: called before every fixed step (production/review-mara-demo.mjs drives keys from it)
  function step(dt) {
    stepHook?.(dt, game);
    if (dropping && game.player.grounded) { dropping = false; game.cutscene = false; }
    game.step(dt);
  }
  /** One frame; returns true while the level wants more frames (playing, or the win celebration). */
  function frame(dt) {
    if (status === 'disposed' || taken) return false;
    dt = Math.min(0.1, Math.max(0, dt));
    // the level draws only while it is the page's active scene: once she has entered it, she is the level's again
    if (started && !game.hero.claimed) { claimHero(); game.hideHero = false; }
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
      if (status === 'playing') ui.setGoalDistance(level.anchors.goal.x - p.x);
      ui.tick(dt);
    }
    if (live || needsRender) {
      draw(live ? acc / FIXED : 1, live ? dt : 0);
      needsRender = false;
    }
    // after the win / skip the celebration settles: no more frames asked for after a few seconds (it still draws
    // whenever the page calls update)
    if (status === 'playing') endT = 0; else if (live) endT += dt;
    return status === 'playing' || (live && endT < 6);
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
    input.release(); touch.show(false); ui.showHelp(false); ui.setHint(''); ui.showGoal(false); ui.showIntro(false);
    if (panels) ui.showWin(true, { coins: d.coins, total: d.coinsTotal });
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
    if (e.pointerType === 'touch' && touchOn && !touchSeen) { touchSeen = true; if (status === 'playing') { touch.show(true); resize(); } }
    if (status === 'playing' && !focusInside()) focusTarget.focus({ preventScroll: true });
  };
  // Esc / P while paused with the focus in the level: back to the game (own keyboard only)
  const onKeyPaused = (e) => {
    if (status !== 'paused' || !focusInside()) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); api.resume(); }
  };
  addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVis);
  container.addEventListener('focusout', onFocusOut);
  container.addEventListener('pointerdown', onPointer);
  const keyboard = opts.keyboard !== false;
  if (keyboard) { addEventListener('keydown', onKeyPaused); input.attach(); }
  const onLost = (e) => { e.preventDefault?.(); if (status !== 'disposed') { api.pause({ reason: 'context' }); emit('lost', { reason: 'contextlost' }); } };
  R.renderer.domElement.addEventListener('webglcontextlost', onLost);

  function anchors() {
    const a = level.anchors;
    return { ...a, player: { x: game.player.x, y: game.player.y } };
  }
  function enterPlay() {
    status = 'playing'; started = true;
    claimHero(); game.hideHero = false;
    touch.show(touchSeen);
    resize();
    ui.showPause(false); ui.showWin(false);
    // (always: the button that got here may sit in a panel that has just been hidden, which drops the focus)
    if (opts.focusOnPlay !== false) focusTarget.focus({ preventScroll: true });
  }
  /** Feet (x, y) and height of a body at world (x, y) in the current frame, as fractions of the frame. */
  const _v = new Vector3();
  function frameAt(x, y) {
    const cam = game.camera.cam;
    cam.updateMatrixWorld();
    _v.set(x, y, 0).project(cam);
    const fx = (_v.x + 1) / 2, fy = (1 - _v.y) / 2;
    _v.set(x, y + MARA_H, 0).project(cam);
    return { x: fx, y: fy, height: fy - (1 - _v.y) / 2 };
  }
  /** The fall's camera (legacy mara-demo-engine.js drop): she enters from above-left, the frame pans onto the start. */
  function dropCamera(progress) {
    const s = level.anchors.start, fall = progress * progress;
    game.camera.snap({ ...game.player, x: s.x, y: s.y + 1.65 * (1 - fall), vx: 0, vy: 0, facing: 1, grounded: true, liana: null }, game.level);
    const pan = Math.min(6.5, game.camera.halfW * 0.67) * (1 - MathUtils.smoothstep(progress, 0.24, 1));
    for (const pose of [game.camera.pose0, game.camera.pose1]) { pose.p.x -= pan; pose.l.x -= pan; }
    game.camera.interpolate(1);
  }

  const api = {
    get status() { return status; },
    /** The visible frame: the surface (shared renderer) or the level's own WebGL canvas. */
    get canvas() { return surface ?? canvas; },
    get started() { return started; },
    get playing() { return status === 'playing'; },
    get finished() { return status === 'won'; },
    /** The level's three.js scene and camera (the director may blend from / to them). */
    get scene() { return game.scene; },
    get camera() { return game.camera.cam; },
    /** World points the other beats use (start, goal, edge, the long liana: docs in src/game/level.js). */
    get anchors() { return anchors(); },
    get stats() { return { ...game.stats, coinsTotal: game.coinCount }; },
    /** Advance and draw one frame (the director calls this when it owns the loop); true = wants another frame. */
    update(dt) { return frame(dt); },
    /** Redraw now (e.g. after the director resized the shared renderer). */
    render() { resize(); needsRender = true; frame(0); },
    resize,
    focus() { focusTarget.focus({ preventScroll: true }); },
    /** Page-fed input (keyboard: false): action 'left'|'right'|'up'|'down'|'jump'|'run'. */
    key(action, down) {
      if (down && status !== 'playing') return;
      input.setTouch(action, down);
      input.lastDevice = 'keyboard';
    },
    /** Project a world point (z = 0 plane by default) to container-relative CSS px. */
    project(x, y, z = 0) {
      const v = _v.set(x, y, z).project(game.camera.cam);
      const r = container.getBoundingClientRect();
      return { x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height };
    },
    setSound(on) { sfx.on = on; },
    /** The shared Mara (ctx.mara, or the one the level made on a page without it). */
    get mara() { return game.hero.mara; },

    // ------------------------------------------------------------ the page's transitions
    /**
     * The fall into the level, posed and drawn at `progress` 0..1 (before play only; no simulation, so any order of
     * calls is fine: scroll back and forth). hidden: the level draws no Mara (the page draws its own falling actor).
     */
    drop(progress, { hidden = false } = {}) {
      if (started || status === 'disposed') return;
      const p = game.player, s = level.anchors.start, fall = progress * progress;
      p.x = p.px = s.x - 0.35 * (1 - progress);
      p.y = p.py = s.y + 5.25 * (1 - fall);
      p.vx = 0; p.vy = progress >= 1 ? 0 : -5 - 11 * progress; p.grounded = progress >= 1; p.facing = 1;
      game.hideHero = hidden;
      if (!hidden) claimHero();
      if (ctx.renderer) sizeShared();
      dropCamera(progress);
      game.pose(1, 1 / 60);
      dropCamera(progress);   // (pose() interpolates the camera: put the fall's framing back before the draw)
      R.render(game.scene, game.camera.cam);
      if (s2d) s2d.drawImage(R.renderer.domElement, 0, 0, surface.width, surface.height);
      needsRender = false;
    },
    /** Where she lands at the end of the fall, in the fall's last frame: {x, y, height} fractions of the frame. */
    landingFrame() {
      if (ctx.renderer) sizeShared();
      dropCamera(1);
      return frameAt(level.anchors.start.x, level.anchors.start.y);
    },
    /** Where she is now in the frame: {x, y, height, facing}. */
    departureFrame() {
      const p = game.player;
      return { ...frameAt(p.x, p.y), facing: p.facing };
    },
    /**
     * Take Mara out of the level for the narrative (the «liana» beat): pauses the level, hides her in its frame (the
     * last drawn frame, without her, stays on `canvas`), hands the shared Mara back (free mode) and returns
     * { pose: departureFrame(), world: {x, y, z}, rope: ropeCurve(), restore(rewind) } — or null when she is off the
     * frame. restore(rewind) shows her again; rewind resumes play if she was playing.
     */
    take() {
      if (taken) return taken;
      const pose = api.departureFrame();
      if (!Number.isFinite(pose.x) || pose.x < 0 || pose.x > 1 || pose.y < 0 || pose.y > 1) return null;
      const wasPlaying = status === 'playing';
      if (wasPlaying) api.pause({ reason: 'story' });
      const p = game.player;
      game.hideHero = true;
      draw(1, 0);
      game.hero.release();
      const handle = {
        pose,
        world: { x: p.x, y: p.y, z: 0 },
        rope: api.ropeCurve(),
        /** rewind (scrolled back into the level): she is the level's again (and plays on if she was playing).
         *  Otherwise the narrative keeps her; the level takes her back the next time it draws. */
        restore(rewind) {
          if (taken !== handle) return;
          taken = null;
          game.hideHero = false;
          needsRender = true;
          if (!rewind) return;
          claimHero();
          if (wasPlaying) api.resume();
          else frame(0);
        },
      };
      taken = handle;
      return handle;
    },
    /** Stop driving Mara without hiding anything (she stays where she stands, free mode). */
    releaseHero() { game.hero.release(); needsRender = true; },
    /** The long liana past the edge as a world-space curve, top → bottom (for grabLiana / descendLiana). */
    ropeCurve() {
      const l = level.anchors.liana;
      if (!l) return null;
      return new LineCurve3(new Vector3(l.x, l.y, 0), new Vector3(l.x, l.tipY, 0));
    },

    // ------------------------------------------------------------ play
    start({ fromDrop = true } = {}) {
      if (status === 'disposed' || status === 'playing' || taken) return;
      if (status === 'paused') { api.resume(); return; }
      if (status !== 'ready') game.resetLevel();
      const p = game.player, s = level.anchors.start;
      p.x = p.px = s.x; p.vx = 0; p.facing = 1;
      if (fromDrop) {
        p.y = p.py = s.y + DROP_H; p.vy = -2; p.grounded = false;
        game.cutscene = true; dropping = true;   // no input until her feet touch the start
      } else { p.y = p.py = s.y; p.vy = 0; p.grounded = true; game.camera.snap(p, game.level); }
      acc = 0;
      enterPlay();
      if (help && !intro) ui.showHelp(true);   // (the intro card says it first; the pause panel keeps the keys)
      showIntro();
      emit('started', { fromDrop });
    },
    pause({ reason = 'user' } = {}) {
      if (status !== 'playing') return;
      status = 'paused';
      input.release(); touch.show(false); ui.setHint(''); ui.showGoal(false);
      if (introOn) { introOn = false; clearTimeout(introTimer); ui.showIntro(false); }
      if (panels) ui.showPause(true);
      needsRender = true;
      emit('paused', { reason });
    },
    resume() {
      if (status !== 'paused' || taken) return;
      enterPlay();
      if (intro) ui.showGoal(true);
      emit('resumed');
    },
    restart() {
      if (status === 'disposed' || status === 'loading') return;
      if (taken) taken.restore(false);
      input.release();
      game.resetLevel();
      dropping = false; game.cutscene = false; wonSent = false;
      acc = 0;
      enterPlay();
      if (help && !intro) ui.showHelp(true);
      showIntro();
      emit('restarted');
    },
    skip() {
      if (status === 'disposed' || status === 'loading') return;
      if (taken) taken.restore(false);
      input.release(); touch.show(false); ui.showPause(false); ui.showHelp(false); ui.setHint(''); ui.showGoal(false);
      if (introOn) { introOn = false; clearTimeout(introTimer); ui.showIntro(false); }
      started = true; dropping = false; game.cutscene = false;
      claimHero(); game.hideHero = false;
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
      document.removeEventListener('portfolio-language', onLang);
      clearTimeout(introTimer);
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
        /** QA screenshots: show the intro card without its timer (v false: back to normal). */
        holdIntro(v) { clearTimeout(introTimer); ui.showIntro(v, 1e9); if (v) ui.showGoal(false); },
        /** Put her at (x, y) and redraw one frame there (QA screenshots of each part of the level). */
        place(x, y) {
          const p = game.player;
          p.x = p.px = x; p.y = p.py = y; p.vx = p.vy = 0;
          game.camera.snap(p, game.level);
          for (let i = 0; i < 30; i++) game.step(FIXED);   // let her settle and the camera ease
          draw(1, FIXED);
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
