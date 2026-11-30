// The level's small HTML layer over the canvas: controls help, coin counter, toolbar (Pause, Restart, Skip, the full
// game), the pause and win panels, the rope hint. Plain DOM, styles injected once (class prefix `mg-`), Spanish and
// English strings. Every control is a real <button> / <a> (keyboard and screen-reader reachable).
export const FULL_GAME_URL = 'https://mara.davidpalmero.dev/';

const STR = {
  es: {
    region: 'Nivel jugable de Mara Vey: El umbral',
    keys: '<kbd>←</kbd><kbd>→</kbd> mover · <kbd>Mayús</kbd> correr · <kbd>Espacio</kbd> saltar · <kbd>Esc</kbd> pausa · <kbd>R</kbd> reiniciar',
    touchHelp: '◀ ▶ mover · ⤒ saltar · » correr',
    pause: 'Pausa', resume: 'Seguir jugando', restart: 'Reiniciar', skip: 'Saltar el juego', full: 'Juego completo',
    paused: 'Pausa', pausedHint: 'El juego está en pausa. La página vuelve a desplazarse con normalidad.',
    coins: 'monedas', won: '¡Lo lograste!', wonBody: 'Mara llega al borde del umbral. Abajo la espera una liana.',
    again: 'Jugar otra vez', playFull: 'Jugar el juego completo', rope: 'Mantén <kbd>→</kbd> para balancearte · <kbd>Espacio</kbd> para soltarte',
    ropeTouch: 'Mantén ▶ para balancearte · ⤒ para soltarte',
    left: 'Izquierda', right: 'Derecha', jump: 'Saltar', run: 'Correr', runShort: 'Correr', sound: 'Sonido',
    newTab: '(se abre en otra pestaña)',
  },
  en: {
    region: 'Mara Vey playable level: The Threshold',
    keys: '<kbd>←</kbd><kbd>→</kbd> move · <kbd>Shift</kbd> run · <kbd>Space</kbd> jump · <kbd>Esc</kbd> pause · <kbd>R</kbd> restart',
    touchHelp: '◀ ▶ move · ⤒ jump · » run',
    pause: 'Pause', resume: 'Keep playing', restart: 'Restart', skip: 'Skip the game', full: 'Full game',
    paused: 'Paused', pausedHint: 'The game is paused. The page scrolls normally again.',
    coins: 'coins', won: 'You made it!', wonBody: 'Mara reaches the edge of the threshold. A liana waits below.',
    again: 'Play again', playFull: 'Play the full game', rope: 'Hold <kbd>→</kbd> to swing · <kbd>Space</kbd> to let go',
    ropeTouch: 'Hold ▶ to swing · ⤒ to let go',
    left: 'Left', right: 'Right', jump: 'Jump', run: 'Run', runShort: 'Run', sound: 'Sound',
    newTab: '(opens in a new tab)',
  },
};

const CSS = `
.mg-root{position:absolute;inset:0;pointer-events:none;font:500 14px/1.35 Manrope,system-ui,sans-serif;color:#fffbe9;z-index:2;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.mg-root [hidden]{display:none!important}
.mg-root button,.mg-root a{pointer-events:auto;font:inherit;color:inherit}
.mg-root kbd{font:600 12px/1 Manrope,system-ui,sans-serif;display:inline-block;min-width:1.6em;padding:.25em .4em;margin:0 .12em;
  border-radius:5px;background:rgba(255,251,233,.16);border:1px solid rgba(255,251,233,.35);text-align:center}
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
.mg-hint{position:absolute;left:50%;top:58px;transform:translateX(-50%);padding:7px 13px;white-space:nowrap;font-size:13px}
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
@media (max-width:560px){.mg-bar .mg-label{display:none}.mg-btn{padding:8px 10px}.mg-help{font-size:12px;bottom:auto;top:56px}
  .mg-hint{top:96px}}
@media (pointer:coarse){.mg-help .mg-keys{display:none}}
@media (pointer:fine){.mg-help .mg-touchhelp{display:none}}
@media (prefers-reduced-motion:reduce){.mg-help{transition:none}}
`;

const ICON = {
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
  restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  skip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

let cssDone = false;
function injectCss() {
  if (cssDone || document.getElementById('mg-css')) { cssDone = true; return; }
  const s = document.createElement('style'); s.id = 'mg-css'; s.textContent = CSS;
  document.head.appendChild(s); cssDone = true;
}

/**
 * @param {HTMLElement} host the level's container
 * @param {{lang?:string, toolbar?:boolean, onAction:(a:string)=>void}} o
 */
export function createUi(host, { lang = 'es', toolbar = true, onAction }) {
  injectCss();
  const S = STR[lang] ?? STR.es;
  const t = (k) => S[k] ?? STR.es[k] ?? k;
  const root = document.createElement('div');
  root.className = 'mg-root';
  root.innerHTML = `
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${t('coins')}</span></div>
      <div class="mg-bar" ${toolbar ? '' : 'hidden'}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${ICON.pause}<span class="mg-label">${t('pause')}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${ICON.restart}<span class="mg-label">${t('restart')}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${ICON.skip}<span class="mg-label">${t('skip')}</span></button>
        <a class="mg-chip mg-btn" href="${FULL_GAME_URL}" target="_blank" rel="noopener">${ICON.ext}<span class="mg-label">${t('full')}</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${t('newTab')}</span></a>
      </div>
    </div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys">${t('keys')}</span><span class="mg-touchhelp">${t('touchHelp')}</span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h">${t('paused')}</h3>
      <p>${t('pausedHint')}</p>
      <p class="mg-keys-p" style="font-size:12.5px">${t('keys')}</p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume">${t('resume')}</button>
        <button type="button" data-a="restart">${t('restart')}</button>
        <button type="button" data-a="skip">${t('skip')}</button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3>${t('won')}</h3>
      <p><span class="mg-wonbody">${t('wonBody')}</span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${FULL_GAME_URL}" target="_blank" rel="noopener">${t('playFull')} ↗<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${t('newTab')}</span></a>
        <button type="button" data-a="restart">${t('again')}</button>
      </div>
    </div>`;
  host.appendChild(root);
  const $ = (s) => root.querySelector(s);
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (b) { e.preventDefault(); onAction(b.dataset.a); }
  });
  const help = $('.mg-help'), hint = $('.mg-hint'), pause = $('.mg-pause'), win = $('.mg-win'), coins = $('.mg-c');
  let fadeT = 0, lastCoins = -1, lastHint = '';
  const coarse = () => matchMedia('(pointer: coarse)').matches;

  return {
    root, t,
    showHelp(v) { help.hidden = !v; help.classList.remove('is-faded'); fadeT = v ? 9 : 0; },
    setCoins(n, total) { if (n !== lastCoins) { lastCoins = n; coins.textContent = `${n}/${total}`; } },
    setHint(kind) {
      const k = kind === 'rope' ? (coarse() ? 'ropeTouch' : 'rope') : '';
      if (k === lastHint) return;
      lastHint = k; hint.hidden = !k; if (k) hint.innerHTML = t(k);
    },
    showPause(v) { pause.hidden = !v; if (v) pause.querySelector('[data-a="resume"]').focus({ preventScroll: true }); },
    showWin(v, { coins: c = 0, total = 0 } = {}) {
      win.hidden = !v;
      if (v) $('.mg-wcoins').textContent = `${c}/${total} ${t('coins')}.`;
    },
    tick(dt) { if (fadeT > 0) { fadeT -= dt; if (fadeT <= 0) help.classList.add('is-faded'); } },
    dispose() { root.remove(); },
  };
}
