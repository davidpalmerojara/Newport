/**
 * «Ver sin animación» / «Ver con animación». The adventure is on unless the
 * visitor turned it off (stored), the system asks for reduced motion or the
 * connection asks to save data (Save-Data, 2g/3g): then it starts off (one still
 * per plan, no film frames) and the same button can still turn it on.
 * html.adventure = scenes run; html.motion-paused = still frames + content.
 */
import { store } from './util.js';

const KEY = 'dp-motion';
const system = matchMedia('(prefers-reduced-motion: reduce)');

export function adventureWanted() {
  const saved = store.get(KEY);
  if (saved === 'paused') return false;
  if (saved === 'enabled') return true;
  return !system.matches && !saveData();
}

/** navigator.connection.saveData, or a slow connection (DIRECCION §6.2, tier F). */
export function saveData() {
  const connection = navigator.connection;
  return Boolean(connection?.saveData) || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? '');
}

export function applyAdventureClass(on) {
  const root = document.documentElement;
  root.classList.toggle('adventure', on);
  root.classList.toggle('motion-paused', !on);
  for (const button of document.querySelectorAll('.motion-toggle')) {
    button.hidden = false;
    button.setAttribute('aria-pressed', String(!on));
  }
}

export function bindMotionToggle(onChange) {
  for (const button of document.querySelectorAll('.motion-toggle')) {
    button.addEventListener('click', () => {
      const on = !document.documentElement.classList.contains('adventure');
      store.set(KEY, on ? 'enabled' : 'paused');
      onChange(on);
    });
  }
  system.addEventListener('change', () => {
    if (store.get(KEY)) return;
    onChange(!system.matches);
  });
}

export const reducedMotion = () => system.matches;
