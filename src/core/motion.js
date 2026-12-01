/**
 * «Ver sin animación» / «Ver con animación». The adventure is on unless the
 * visitor turned it off (stored) or the system asks for reduced motion (then it
 * starts off, and the same button can still turn it on explicitly).
 * html.adventure = scenes run; html.motion-paused = still frames + content.
 */
import { store } from './util.js';

const KEY = 'dp-motion';
const system = matchMedia('(prefers-reduced-motion: reduce)');

export function adventureWanted() {
  const saved = store.get(KEY);
  if (saved === 'paused') return false;
  if (saved === 'enabled') return true;
  return !system.matches;
}

export function applyAdventureClass(on) {
  const root = document.documentElement;
  root.classList.toggle('adventure', on);
  root.classList.toggle('motion-paused', !on);
  for (const button of document.querySelectorAll('.motion-toggle')) {
    button.hidden = root.dataset.webgl === 'off';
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
