// Input for the portfolio level: keyboard + gamepad + the touch overlay feed one action state, read by the engine as
// input.held(a), input.pressed(a) (edge, consumed once) and input.axisX() — the interface of the game's
// src/engine/input.js (plataformgame @b48bd46), rewritten small and SCOPED: nothing is claimed unless `isActive()`
// says the level is playing, so the page's own keys (scroll, Tab, links) always work otherwise.
export const ACTIONS = ['left', 'right', 'up', 'down', 'jump', 'run'];

const KEYMAP = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  Space: 'jump', KeyZ: 'jump', KeyK: 'jump', KeyX: 'run', KeyJ: 'run', ShiftLeft: 'run', ShiftRight: 'run',
};
/** Keys whose browser default (scrolling) is suppressed while the level holds the input. */
const PREVENT = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

/**
 * @param {{isActive:()=>boolean, onCommand:(cmd:'pause'|'restart')=>void, onAction?:(action:string)=>void}} o
 *   onAction: every press of an action, from any device (the level's first-input cue)
 */
export function createInput({ isActive, onCommand, onAction }) {
  const state = Object.fromEntries(ACTIONS.map((a) => [a, false]));
  const edges = Object.fromEntries(ACTIONS.map((a) => [a, 0]));
  const sources = { key: {}, pad: {}, touch: {} };
  let padPrev = 0;

  function sync(a) {
    const v = !!(sources.key[a] || sources.pad[a] || sources.touch[a]);
    if (v && !state[a]) { edges[a]++; onAction?.(a); }
    state[a] = v;
  }
  const typing = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

  function onKeyDown(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
    if (!isActive()) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) onCommand('pause'); e.preventDefault(); return; }
    if (e.code === 'KeyR') { if (!e.repeat) onCommand('restart'); e.preventDefault(); return; }
    const a = KEYMAP[e.code];
    if (!a) return;
    if (PREVENT.has(e.code)) e.preventDefault();
    api.lastDevice = 'keyboard';
    if (e.repeat) return;
    sources.key[a] = true; sync(a);
  }
  function onKeyUp(e) {
    const a = KEYMAP[e.code];
    if (!a || !sources.key[a]) return;
    sources.key[a] = false; sync(a);
  }

  const api = {
    lastDevice: matchMedia?.('(pointer: coarse)').matches ? 'touch' : 'keyboard',
    held: (a) => !!state[a],
    pressed(a) { if (edges[a] > 0) { edges[a] = 0; return true; } return false; },
    axisX: () => (state.right ? 1 : 0) - (state.left ? 1 : 0),
    rumble() {},
    /** Touch overlay → action (src/game/touch.js). */
    setTouch(a, down) { if (down && !isActive()) return; sources.touch[a] = !!down; api.lastDevice = 'touch'; sync(a); },
    /** Poll the first connected gamepad (standard mapping); call once per frame before the fixed steps. */
    poll() {
      const pads = navigator.getGamepads?.() ?? [];
      let gp = null;
      for (const p of pads) if (p && p.connected) { gp = p; break; }
      const s = sources.pad;
      for (const k in s) s[k] = false;
      if (gp && isActive()) {
        const B = gp.buttons, b = (i) => { const x = B[i]; return !!x && (x.pressed || x.value > 0.5); };
        const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
        s.jump = b(0) || b(3);
        s.run = b(2) || b(1) || b(7) || b(6) || b(5) || b(4);
        s.left = b(14) || ax < -0.35; s.right = b(15) || ax > 0.35;
        s.up = b(12) || ay < -0.55; s.down = b(13) || ay > 0.55;
        const start = b(9) ? 1 : 0;
        if (start && !padPrev) onCommand('pause');
        padPrev = start;
        if (B.some((x) => x?.pressed)) api.lastDevice = 'gamepad';
      }
      for (const a of ACTIONS) sync(a);
    },
    /** Drop every held key / touch / pad state and pending edge (pause, blur, restart, hand-back to the page). */
    release() {
      sources.key = {}; sources.touch = {}; sources.pad = {};
      for (const a of ACTIONS) { state[a] = false; edges[a] = 0; }
    },
    attach() {
      addEventListener('keydown', onKeyDown);
      addEventListener('keyup', onKeyUp);
    },
    detach() {
      removeEventListener('keydown', onKeyDown);
      removeEventListener('keyup', onKeyUp);
      api.release();
    },
  };
  return api;
}
