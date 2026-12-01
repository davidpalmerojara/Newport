// The level's small HTML layer over the canvas: the first-play intro card, the goal chip, controls help, coin
// counter, toolbar (Pause, Restart, Skip, the full game), the pause and win panels, the rope hint. Plain DOM, styles
// injected once (class prefix `mg-`), Spanish and English strings: every translatable node carries data-k and is
// re-rendered by setLang() (the page switches language with its `portfolio-language` event). Every control is a real
// <button> / <a> (keyboard and screen-reader reachable); the overlays never take pointer events.
export const FULL_GAME_URL = 'https://mara.davidpalmero.dev/';

const STR = {
  es: {
    region: 'Nivel jugable de Mara Vey: El umbral',
    keys: '<kbd>←</kbd><kbd>→</kbd> mover · <kbd>Mayús</kbd> correr · <kbd>Espacio</kbd> saltar · <kbd>Esc</kbd> pausa · <kbd>R</kbd> reiniciar',
    touchHelp: '◀ ▶ mover · ⤒ saltar · » correr',
    introTitle: 'Este nivel se juega',
    introKeys: '<kbd>←</kbd><kbd>→</kbd> mover · <kbd class="mg-wide">Espacio</kbd> saltar',
    introTouch: '<span class="mg-pill">←</span><span class="mg-pill">→</span> mover · <span class="mg-pill mg-wide">Saltar</span> saltar',
    introScroll: 'o sigue bajando ↓',
    goal: 'Llega al tótem del sol', metres: 'm',
    pause: 'Pausa', resume: 'Seguir jugando', restart: 'Reiniciar', skip: 'Saltar el juego', full: 'Juego completo',
    paused: 'Pausa', pausedHint: 'El juego está en pausa. La página vuelve a desplazarse con normalidad.',
    coins: 'monedas', won: '¡Lo lograste!', wonBody: 'Mara llega al borde del umbral. Abajo la espera una liana.',
    again: 'Jugar otra vez', playFull: 'Jugar el juego completo', rope: 'Mantén <kbd>→</kbd> para balancearte · <kbd>Espacio</kbd> para soltarte',
    ropeTouch: 'Mantén → para balancearte · Saltar para soltarte',
    left: 'Izquierda', right: 'Derecha', jump: 'Saltar', run: 'Correr', runShort: 'Correr', sound: 'Sonido',
    newTab: '(se abre en otra pestaña)',
    exit: 'Salir del juego', wonTotem: 'Has llegado al tótem', wonTotemBody: 'El primer mundo de Mara Vey sigue en el juego completo.',
    playWorld: 'Juega el primer mundo completo', story: 'Seguir la historia ↓',
  },
  en: {
    region: 'Mara Vey playable level: The Threshold',
    keys: '<kbd>←</kbd><kbd>→</kbd> move · <kbd>Shift</kbd> run · <kbd>Space</kbd> jump · <kbd>Esc</kbd> pause · <kbd>R</kbd> restart',
    touchHelp: '◀ ▶ move · ⤒ jump · » run',
    introTitle: 'This level is playable',
    introKeys: '<kbd>←</kbd><kbd>→</kbd> move · <kbd class="mg-wide">Space</kbd> jump',
    introTouch: '<span class="mg-pill">←</span><span class="mg-pill">→</span> move · <span class="mg-pill mg-wide">Jump</span> jump',
    introScroll: 'or keep scrolling ↓',
    goal: 'Reach the sun totem', metres: 'm',
    pause: 'Pause', resume: 'Keep playing', restart: 'Restart', skip: 'Skip the game', full: 'Full game',
    paused: 'Paused', pausedHint: 'The game is paused. The page scrolls normally again.',
    coins: 'coins', won: 'You made it!', wonBody: 'Mara reaches the edge of the threshold. A liana waits below.',
    again: 'Play again', playFull: 'Play the full game', rope: 'Hold <kbd>→</kbd> to swing · <kbd>Space</kbd> to let go',
    ropeTouch: 'Hold → to swing · Jump to let go',
    left: 'Left', right: 'Right', jump: 'Jump', run: 'Run', runShort: 'Run', sound: 'Sound',
    newTab: '(opens in a new tab)',
    exit: 'Leave the game', wonTotem: 'You reached the totem', wonTotemBody: 'Mara Vey\'s first world goes on in the full game.',
    playWorld: 'Play the whole first world', story: 'Continue the story ↓',
  },
};

// The styles live in a static file (assets/game/ui.css, next to the level's models): the production CSP allows no
// inline styles (style-src 'self'), so the level links it instead of injecting a <style>.

const ICON = {
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
  restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" fill="currentColor"/></svg>',
  skip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

let cssLink = null;
/** Link assets/game/ui.css once (resolves when it has loaded, or failed: the level works unstyled rather than not at all). */
export function loadUiCss(href) {
  if (cssLink) return cssLink;
  const old = document.querySelector('link[data-mg-css]');
  if (old) return (cssLink = Promise.resolve());
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = href; l.dataset.mgCss = '';
  cssLink = new Promise((resolve) => { l.onload = l.onerror = () => resolve(); setTimeout(resolve, 4000); });
  document.head.appendChild(l);
  return cssLink;
}

/**
 * @param {HTMLElement} host the level's container
 * @param {{lang?:string, toolbar?:boolean, coinsLow?:boolean, finish?:boolean, skipLabel?:'skip'|'exit', onAction:(a:string)=>void}} o
 *   finish: the win panel offers «Seguir la historia ↓» (action 'finish') next to the full-game link (the film's variant)
 *   coinsLow: on touch layouts put the coin counter low and centred (the page's own bar is at the top)
 */
export function createUi(host, { lang = 'es', toolbar = true, coinsLow = false, finish = false, skipLabel = 'skip', onAction }) {
  let S = STR[lang] ?? STR.es;
  const t = (k) => S[k] ?? STR.es[k] ?? k;
  const k = (key) => `data-k="${key}"`;
  const root = document.createElement('div');
  root.className = 'mg-root';
  if (coinsLow && matchMedia('(pointer: coarse)').matches) root.classList.add('coins-low');
  if (toolbar) root.classList.add('has-toolbar');
  root.innerHTML = `
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" ${k('coins')}></span></div>
      <div class="mg-bar" ${toolbar ? '' : 'hidden'}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${ICON.pause}<span class="mg-label" ${k('pause')}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${ICON.restart}<span class="mg-label" ${k('restart')}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${ICON.skip}<span class="mg-label" ${k(skipLabel === 'exit' ? 'exit' : 'skip')}></span></button>
        <a class="mg-chip mg-btn" href="${FULL_GAME_URL}" target="_blank" rel="noopener">${ICON.ext}<span class="mg-label" ${k('full')}></span><span class="mg-vh" ${k('newTab')}></span></a>
      </div>
    </div>
    <div class="mg-chip mg-goal is-off" hidden><span ${k('goal')}></span><b aria-hidden="true">→</b><span class="mg-dist"></span></div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-intro is-off" role="status" hidden>
      <h3 ${k('introTitle')}></h3>
      <p class="mg-keyrow" ${k('introKeys')}></p>
      <p class="mg-touchrow" ${k('introTouch')}></p>
      <p class="mg-scroll" ${k('introScroll')}></p>
    </div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys" ${k('keys')}></span><span class="mg-touchhelp" ${k('touchHelp')}></span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h" ${k('paused')}></h3>
      <p ${k('pausedHint')}></p>
      <p class="mg-keys-p" ${k('keys')}></p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume" ${k('resume')}></button>
        <button type="button" data-a="restart" ${k('restart')}></button>
        <button type="button" data-a="skip" ${k(skipLabel === 'exit' ? 'exit' : 'skip')}></button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3 ${k(finish ? 'wonTotem' : 'won')}></h3>
      <p><span ${k(finish ? 'wonTotemBody' : 'wonBody')}></span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${FULL_GAME_URL}" target="_blank" rel="noopener"><span ${k(finish ? 'playWorld' : 'playFull')}></span> ↗<span class="mg-vh" ${k('newTab')}></span></a>
        ${finish ? `<button type="button" data-a="finish" ${k('story')}></button>` : ''}
        <button type="button" data-a="restart" ${k('again')}></button>
      </div>
    </div>`;
  host.appendChild(root);
  const $ = (s) => root.querySelector(s);
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (b) { e.preventDefault(); onAction(b.dataset.a); }
  });
  const help = $('.mg-help'), hint = $('.mg-hint'), pause = $('.mg-pause'), win = $('.mg-win'), coins = $('.mg-c');
  const intro = $('.mg-intro'), goal = $('.mg-goal'), dist = $('.mg-dist');
  let fadeT = 0, lastCoins = -1, lastHint = '', lastDist = -1, winCoins = null, introTimer = 0;
  const coarse = () => matchMedia('(pointer: coarse)').matches;
  /** Show `el` (unhide, then drop .is-off on the next frame so it fades in) or fade it out and hide it. */
  const fade = (el, v) => {
    if (v) { el.hidden = false; requestAnimationFrame(() => el.classList.remove('is-off')); return; }
    el.classList.add('is-off');
    setTimeout(() => { if (el.classList.contains('is-off')) el.hidden = true; }, 500);
  };

  const ui = {
    root, t,
    get introVisible() { return !intro.hidden && !intro.classList.contains('is-off'); },
    setLang(l) {
      S = STR[l] ?? STR.es;
      for (const el of root.querySelectorAll('[data-k]')) el.innerHTML = t(el.dataset.k);
      lastHint = '';
      if (winCoins) ui.showWin(!win.hidden, winCoins);
    },
    setTouch(v) { root.classList.toggle('is-touch', !!v); },
    showHelp(v) { help.hidden = !v; help.classList.remove('is-faded'); fadeT = v ? 9 : 0; },
    /** The first-play card: «This level is playable…», until the first input or `ms`. */
    showIntro(v, ms = 6000) {
      clearTimeout(introTimer);
      fade(intro, v);
      if (v) introTimer = setTimeout(() => ui.showIntro(false), ms);
    },
    /** The goal chip (and the metres left to the totem). */
    showGoal(v) { if (v === !goal.hidden && v === !goal.classList.contains('is-off')) return; fade(goal, v); },
    setGoalDistance(m) {
      const d = Math.max(0, Math.round(m));
      if (d !== lastDist) { lastDist = d; dist.textContent = `${d} ${t('metres')}`; }
    },
    setCoins(n, total) { if (n !== lastCoins) { lastCoins = n; coins.textContent = `${n}/${total}`; } },
    setHint(kind) {
      const key = kind === 'rope' ? (coarse() ? 'ropeTouch' : 'rope') : '';
      if (key === lastHint) return;
      lastHint = key; hint.hidden = !key; if (key) hint.innerHTML = t(key);
    },
    showPause(v) {
      pause.hidden = !v;
      // the toolbar's «Pausa» turns into «Seguir jugando» while paused (it never shows a pause that does nothing)
      const b = root.querySelector('.mg-bar [data-a="pause"], .mg-bar [data-a="resume"]'), label = b?.querySelector('.mg-label');
      if (b) { b.dataset.a = v ? 'resume' : 'pause'; label.dataset.k = v ? 'resume' : 'pause'; label.innerHTML = t(label.dataset.k); b.querySelector('svg').outerHTML = v ? ICON.play : ICON.pause; }
      if (v) pause.querySelector('[data-a="resume"]').focus({ preventScroll: true });
    },
    showWin(v, { coins: c = 0, total = 0 } = {}) {
      win.hidden = !v;
      winCoins = { coins: c, total };
      if (v) $('.mg-wcoins').textContent = `${c}/${total} ${t('coins')}.`;
    },
    tick(dt) { if (fadeT > 0) { fadeT -= dt; if (fadeT <= 0) help.classList.add('is-faded'); } },
    dispose() { clearTimeout(introTimer); root.remove(); },
  };
  ui.setLang(lang);
  return ui;
}
