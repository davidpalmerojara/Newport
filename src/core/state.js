/**
 * Narrative state machine (docs/AVENTURA.md):
 * hero.intro → hero.explore → caida → nivel.listo → nivel.jugando ⇄ nivel.pausa →
 * nivel.ganado | nivel.saltado → liana → tesela.llegada → tesela.foto → visor →
 * mosaico → comparador → pantalla → taller → taller.cerrar → cierre
 *
 * The scroll position picks the beat (timeline.js); inside a beat the scene may
 * refine the state (the level reports jugando/pausa/ganado/saltado). The current
 * state is mirrored on <html data-adventure="…"> for CSS and QA, and announced
 * with an `adventure:state` event on document.
 */
export const STATES = [
  'hero.intro', 'hero.explore', 'caida',
  'nivel.listo', 'nivel.jugando', 'nivel.pausa', 'nivel.ganado', 'nivel.saltado', 'nivel.ficha',
  'liana', 'tesela.llegada', 'tesela.foto', 'visor', 'mosaico', 'comparador',
  'pantalla', 'taller', 'taller.cerrar', 'cierre',
];

/** States in which scrolling does not drive the story (the visitor is playing). */
export const FREE_STATES = new Set(['nivel.jugando', 'nivel.pausa']);

export function createStateMachine() {
  let current = null;
  const listeners = new Set();
  return {
    get current() { return current; },
    set(name, detail = {}) {
      if (name === current) return false;
      if (name !== null && !STATES.includes(name)) throw new Error(`Unknown adventure state ${name}`);
      const previous = current;
      current = name;
      if (name) document.documentElement.dataset.adventure = name;
      else delete document.documentElement.dataset.adventure;
      const info = { state: name, previous, ...detail };
      for (const fn of listeners) fn(info);
      document.dispatchEvent(new CustomEvent('adventure:state', { detail: info }));
      return true;
    },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
