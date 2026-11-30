// Touch overlay for the portfolio level: big thumb buttons — ◀ ▶ bottom-left, JUMP (and a RUN toggle) bottom-right —
// that feed the level's input (src/game/input.js setTouch). Shown only while the level is being played on a touch
// device; it never covers the middle of the frame (the camera keeps her feet above the buttons: GameCamera.setBands).
// Multi-touch: every button tracks its own pointer (pointer capture), so holding ▶ and tapping JUMP works.

const SVG = {
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',
  jump: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',
  run: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/**
 * @param {HTMLElement} host overlay host (position: absolute; inset: 0)
 * @param {{input:object, t:(k:string)=>string}} o
 * @returns {{el:HTMLElement, show(v:boolean):void, reset():void, dispose():void, get visible():boolean}}
 */
export function createTouch(host, { input, t }) {
  const el = document.createElement('div');
  el.className = 'mg-touch';
  el.hidden = true;
  el.innerHTML = `
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t('left')}">${SVG.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t('right')}">${SVG.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t('run')}">${SVG.run}<span>${t('runShort')}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t('jump')}">${SVG.jump}</button>
    </div>`;
  host.appendChild(el);
  const pointers = new Map();   // pointerId → action
  let running = false;
  const runBtn = el.querySelector('[data-toggle="run"]');

  function press(btn, id) {
    const a = btn.dataset.act;
    pointers.set(id, a);
    btn.classList.add('is-down');
    input.setTouch(a, true);
    navigator.vibrate?.(8);
  }
  function release(id) {
    const a = pointers.get(id);
    if (!a) return;
    pointers.delete(id);
    if (![...pointers.values()].includes(a)) {
      input.setTouch(a, false);
      el.querySelector(`[data-act="${a}"]`)?.classList.remove('is-down');
    }
  }
  function setRun(v) {
    running = v;
    runBtn.setAttribute('aria-pressed', String(v));
    runBtn.classList.toggle('is-on', v);
    input.setTouch('run', v);
  }
  const onDown = (e) => {
    const btn = e.target.closest('.mg-tb');
    if (!btn) return;
    e.preventDefault();
    if (btn.dataset.toggle) { setRun(!running); return; }
    btn.setPointerCapture?.(e.pointerId);
    press(btn, e.pointerId);
  };
  const onUp = (e) => release(e.pointerId);
  // sliding a thumb from ◀ to ▶ switches direction without lifting it
  const onMove = (e) => {
    const a = pointers.get(e.pointerId);
    if (a !== 'left' && a !== 'right') return;
    const over = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.mg-tb-dir');
    if (over && over.dataset.act !== a) { release(e.pointerId); press(over, e.pointerId); }
  };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);
  el.addEventListener('lostpointercapture', onUp);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    el,
    get visible() { return !el.hidden; },
    show(v) { el.hidden = !v; if (!v) this.reset(); },
    reset() {
      for (const id of [...pointers.keys()]) release(id);
      for (const b of el.querySelectorAll('.is-down')) b.classList.remove('is-down');
      if (running) setRun(false);
    },
    dispose() { this.reset(); el.remove(); },
  };
}
