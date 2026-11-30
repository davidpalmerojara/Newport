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
  },
};

const CSS = `
.mg-root{position:absolute;inset:0;pointer-events:none;font:500 14px/1.35 Manrope,system-ui,sans-serif;color:#fffbe9;z-index:2;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.mg-root [hidden]{display:none!important}
.mg-root button,.mg-root a{pointer-events:auto;font:inherit;color:inherit}
.mg-root kbd,.mg-pill{font:700 12px/1 Manrope,system-ui,sans-serif;display:inline-block;min-width:1.7em;padding:.3em .45em;margin:0 .14em;
  border-radius:6px;background:rgba(255,251,233,.16);border:1px solid rgba(255,251,233,.4);text-align:center;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.mg-chip{background:rgba(16,41,31,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(255,251,233,.18);
  border-radius:999px;box-shadow:0 6px 18px rgba(8,20,14,.25)}
.mg-top{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.mg-coins{padding:6px 12px 6px 8px;display:flex;align-items:center;gap:7px;font-weight:700;font-variant-numeric:tabular-nums}
.mg-coins i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);
  border:2px solid #6a3a00;display:inline-block}
.mg-bar{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.mg-btn{border:0;cursor:pointer;padding:7px 12px;display:inline-flex;align-items:center;gap:6px;text-decoration:none;white-space:nowrap}
.mg-btn:hover{background:rgba(25,60,48,.9)}
.mg-btn:focus-visible,.mg-panel button:focus-visible,.mg-panel a:focus-visible{outline:3px solid #ffd36a;outline-offset:2px}
.mg-btn svg{width:14px;height:14px}
.mg-help{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:8px 14px;white-space:nowrap;transition:opacity .6s}
.mg-help.is-faded{opacity:0}
.mg-hint{position:absolute;left:50%;top:calc(var(--mg-top,0px) + 58px);transform:translateX(-50%);padding:7px 13px;white-space:nowrap;font-size:13px}
.mg-goal{position:absolute;left:50%;top:calc(var(--mg-top,0px) + 12px);transform:translateX(-50%);padding:6px 14px;white-space:nowrap;
  font-size:13px;font-weight:700;display:flex;align-items:center;gap:8px;transition:opacity .5s,transform .5s}
.mg-goal b{color:#ffd36a;font-size:15px;line-height:1}
.mg-goal span.mg-dist{font-weight:600;opacity:.75;font-variant-numeric:tabular-nums}
.mg-goal.is-off{opacity:0;transform:translate(-50%,-6px)}
.mg-intro{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:max-content;max-width:calc(100% - 32px);
  padding:18px 24px 16px;border-radius:18px;text-align:center;background:rgba(16,41,31,.8);-webkit-backdrop-filter:blur(8px);
  backdrop-filter:blur(8px);border:1px solid rgba(255,251,233,.22);box-shadow:0 18px 50px rgba(5,15,10,.4);transition:opacity .45s,transform .45s}
.mg-intro.is-off{opacity:0;transform:translate(-50%,-46%)}
.mg-intro h3{margin:0 0 10px;font-size:20px;font-weight:800;letter-spacing:-.01em}
.mg-intro p{margin:0;font-size:15px}
.mg-intro .mg-wide{min-width:4.5em}
.mg-intro .mg-scroll{margin-top:10px;font-size:13px;color:rgba(255,251,233,.75)}
.mg-intro .mg-touchrow{display:none}
.mg-root.is-touch .mg-intro .mg-touchrow{display:block}
.mg-root.is-touch .mg-intro .mg-keyrow{display:none}
.mg-panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(380px,calc(100% - 32px));padding:20px 22px;
  border-radius:18px;background:rgba(16,41,31,.86);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  border:1px solid rgba(255,251,233,.2);box-shadow:0 18px 50px rgba(5,15,10,.45);pointer-events:auto;text-align:center}
.mg-panel h3{margin:0 0 6px;font-size:22px;font-weight:800;letter-spacing:-.01em}
.mg-panel p{margin:0 0 14px;color:rgba(255,251,233,.85)}
.mg-panel .mg-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mg-panel button,.mg-panel a{border:0;cursor:pointer;border-radius:999px;padding:9px 15px;background:rgba(255,251,233,.14);text-decoration:none;font-weight:700}
.mg-panel .mg-primary{background:#ffd36a;color:#1d2a16}
.mg-win{top:auto;bottom:16px;transform:translateX(-50%)}
.mg-touch{position:absolute;left:0;right:0;bottom:0;height:0;pointer-events:none}
.mg-touch-pad{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:12px;align-items:flex-end}
.mg-touch-left{left:calc(12px + env(safe-area-inset-left,0px))}
.mg-touch-right{right:calc(12px + env(safe-area-inset-right,0px))}
.mg-tb{pointer-events:auto;touch-action:none;border:2px solid rgba(255,251,233,.55);background:rgba(16,41,31,.5);color:#fffbe9;
  border-radius:50%;width:68px;height:68px;display:grid;place-items:center;padding:0;cursor:pointer;
  -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);box-shadow:0 6px 16px rgba(5,15,10,.3)}
.mg-tb svg{width:34px;height:34px}
.mg-tb.is-down{background:rgba(255,211,106,.55);transform:scale(.94)}
.mg-tb-jump{width:84px;height:84px;background:rgba(165,72,44,.62)}
.mg-tb-run{width:54px;height:54px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;grid-template-rows:auto auto;gap:0}
.mg-tb-run svg{width:22px;height:22px}
.mg-tb-run.is-on{background:rgba(255,211,106,.7);color:#1d2a16}
.mg-focus-ring{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 3px #ffd36a;opacity:0;transition:opacity .2s}
.mg-host:focus-visible .mg-focus-ring{opacity:1}
.mg-host{outline:none}
/* the page's own top bar on touch layouts: the coin counter sits low, between the page's thumb buttons */
.mg-root.coins-low .mg-top{top:auto;bottom:calc(.75rem + 11px + env(safe-area-inset-bottom,0px));left:50%;right:auto;transform:translateX(-50%)}
.mg-root.coins-low .mg-coins{padding:4px 10px 4px 6px;font-size:12px;gap:5px}
.mg-root.coins-low .mg-coins i{width:13px;height:13px}
/* the level's own toolbar (test page) sits top-right: the chips go one row lower */
.mg-root.has-toolbar .mg-goal{top:54px}.mg-root.has-toolbar .mg-hint{top:96px}
@media (max-width:560px){.mg-bar .mg-label{display:none}.mg-btn{padding:8px 10px}.mg-help{font-size:12px;bottom:auto;top:56px}
  .mg-intro{top:38%;padding:16px 18px 14px}.mg-intro h3{font-size:18px}.mg-intro p{font-size:14px}
  .mg-root:not(.coins-low) .mg-goal{top:calc(var(--mg-top,0px) + 54px)}
  .mg-root:not(.coins-low) .mg-hint{top:calc(var(--mg-top,0px) + 96px)}}
@media (pointer:coarse){.mg-help .mg-keys{display:none}}
@media (pointer:fine){.mg-help .mg-touchhelp{display:none}}
@media (prefers-reduced-motion:reduce){.mg-help,.mg-intro,.mg-goal{transition:none}}
`;

const ICON = {
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
  restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  skip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const VH = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';

let cssDone = false;
function injectCss() {
  const old = document.getElementById('mg-css');
  if (cssDone && old) return;
  const s = old ?? document.createElement('style'); s.id = 'mg-css'; s.textContent = CSS;
  if (!old) document.head.appendChild(s);
  cssDone = true;
}

/**
 * @param {HTMLElement} host the level's container
 * @param {{lang?:string, toolbar?:boolean, coinsLow?:boolean, onAction:(a:string)=>void}} o
 *   coinsLow: on touch layouts put the coin counter low and centred (the page's own bar is at the top)
 */
export function createUi(host, { lang = 'es', toolbar = true, coinsLow = false, onAction }) {
  injectCss();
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
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span style="${VH}" ${k('coins')}></span></div>
      <div class="mg-bar" ${toolbar ? '' : 'hidden'}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${ICON.pause}<span class="mg-label" ${k('pause')}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${ICON.restart}<span class="mg-label" ${k('restart')}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${ICON.skip}<span class="mg-label" ${k('skip')}></span></button>
        <a class="mg-chip mg-btn" href="${FULL_GAME_URL}" target="_blank" rel="noopener">${ICON.ext}<span class="mg-label" ${k('full')}></span><span style="${VH}" ${k('newTab')}></span></a>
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
      <p style="font-size:12.5px" ${k('keys')}></p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume" ${k('resume')}></button>
        <button type="button" data-a="restart" ${k('restart')}></button>
        <button type="button" data-a="skip" ${k('skip')}></button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3 ${k('won')}></h3>
      <p><span ${k('wonBody')}></span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${FULL_GAME_URL}" target="_blank" rel="noopener"><span ${k('playFull')}></span> ↗<span style="${VH}" ${k('newTab')}></span></a>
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
    showPause(v) { pause.hidden = !v; if (v) pause.querySelector('[data-a="resume"]').focus({ preventScroll: true }); },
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
