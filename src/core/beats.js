/**
 * The scroll timeline of index.html: which beat (and scene) owns each stretch of
 * the page, and the resting scroll position of each section for deep links.
 * Positions are measured from the HTML, so the content keeps its natural flow;
 * CSS only adds the scroll "room" of the sticky moments (the film shots'
 * stages, the .nivel-track hold band) while the adventure is on.
 */
import { between, docTop } from './util.js';
import { SHOTS, planOf } from '../film/shots.js';

export function measureLayout() {
  const $ = selector => document.querySelector(selector);
  const nivelTrack = $('#projects');
  const stage = $('#umbral-mara');
  const V = innerHeight;
  return {
    H: $('.site-header').offsetHeight,
    V,
    maxScroll: Math.max(0, document.documentElement.scrollHeight - V),
    heroTop: docTop($('#inicio')),
    stageTop: docTop(nivelTrack),
    stageH: stage.offsetHeight,
    trackH: nivelTrack.offsetHeight,
    filmTop: docTop($('#proyeccion')),
    tallerTop: docTop($('#pantalla')),
    teselaTop: docTop($('#tesela')),
  };
}

// Film shots (src/film): a plan's scroll range is its vh on the shot's track,
// counted from the moment the shot's stage pins under the header.
const ORIGIN = { shot1: 'heroTop', shot2: 'filmTop', shot3: 'tallerTop' };
const filmOrigin = (shotId, L) => L[ORIGIN[shotId]] - L.H;
const planY = (shotId, at) => L => filmOrigin(shotId, L) + (at(SHOTS[shotId]) * L.V) / 100;
const planStart = (shotId, id) => planY(shotId, () => planOf(shotId, id)?.start ?? 0);
const planEnd = (shotId, id) => planY(shotId, () => planOf(shotId, id)?.end ?? 0);
/** Where the shot's stage unpins (its last frame, after the hold). */
const shotEnd = shotId => planY(shotId, shot => shot.totalVh);
/** A point inside a plan (fraction f of its scroll). */
const planAt = (shotId, id, f) => L => planStart(shotId, id)(L) + (planEnd(shotId, id)(L) - planStart(shotId, id)(L)) * f;

const nivelStart = L => L.stageTop - L.H;
const nivelEnd = L => nivelStart(L) + Math.max(0, L.trackH - L.stageH);
const clampY = (y, L) => Math.min(y, L.maxScroll);

/** The rest loop of P01 (its first vh): «hero.intro»; the action: «hero.explore». */
const restShare = () => {
  const plan = planOf('shot1', 'p01');
  return plan ? (SHOTS.shot1.restVh ?? 0) / plan.vh : 0;
};

/** The level's own state (nivel.jugando, …) once the visitor asked to play; see src/scenes/nivel.js. */
export const level = { state: null };

export const TRACKS = [
  {
    // P01 · El umbral (film): the hero copy over the first frames.
    id: 'hero', scene: 'shot1', section: 'inicio',
    start: () => 0, end: planEnd('shot1', 'p01'), rest: () => 0,
    state: p => (p < restShare() ? 'hero.intro' : 'hero.explore'),
  },
    // The level slides in under the pinned stage and is pinned in place for the
  // stage's last --film-handoff vh (the leaves dissolve onto it): P02 runs to its end.
  { id: 'caida', scene: 'shot1', start: planStart('shot1', 'p02'), end: shotEnd('shot1'), state: 'caida' },
  {
    // P03 · the level: a still and an opt-in card; the live game only on «Jugar».
    id: 'nivel', scene: null, section: 'mara-vey',
    start: nivelStart, end: nivelEnd, rest: L => Math.max(nivelStart(L), shotEnd('shot1')(L)) + 1, state: () => level.state ?? 'nivel.listo',
  },
  { id: 'ficha', scene: null, start: nivelEnd, end: L => filmOrigin('shot2', L), state: 'nivel.ficha' },
  // P05 · La liana (film).
  {
    id: 'liana', scene: 'shot2', section: 'proyeccion',
    start: L => filmOrigin('shot2', L), end: planEnd('shot2', 'p05'), rest: L => filmOrigin('shot2', L) + 1, state: 'liana',
  },
  // P06 · La foto (film).
  {
    id: 'tesela-foto', scene: 'shot2', start: planStart('shot2', 'p06'), end: planEnd('shot2', 'p06'),
    state: p => (p < .2 ? 'tesela.llegada' : 'tesela.foto'),
  },
  // P07 · Del arco a los bloques (film): the push into the camera, then the tiles.
  { id: 'visor', scene: 'shot2', start: planStart('shot2', 'p07_push'), end: planEnd('shot2', 'p07_push'), state: 'visor' },
  { id: 'mosaico', scene: 'shot2', start: planStart('shot2', 'p07_tiles'), end: shotEnd('shot2'), state: 'mosaico' },
  {
    // P08 · the live comparator takes over from the last frame (same image, same crop).
    id: 'comparador', scene: 'comparador', section: 'tesela',
    start: shotEnd('shot2'), end: L => filmOrigin('shot3', L), rest: L => L.teselaTop - L.H, state: 'comparador',
    progress: (y, L) => between(y, shotEnd('shot2')(L), L.teselaTop - L.H),
  },
  // P09 · La pantalla (film): from the laptop screen back to the workshop.
  { id: 'pantalla', scene: 'shot3', start: L => filmOrigin('shot3', L), end: planEnd('shot3', 'p09'), state: 'pantalla' },
  {
    // P10 · El taller (film loop) with the experience on paper.
    id: 'taller', scene: 'shot3', section: 'experiencia',
    start: planStart('shot3', 'p10_loop'), end: planEnd('shot3', 'p10_loop'),
    rest: L => clampY(planAt('shot3', 'p10_loop', .3)(L), L), state: 'taller',
  },
  {
    // P11 · Cerrar y cruzar, then P12 · ¿Hablamos? (the contact once the wave ends).
    id: 'cierre', scene: 'shot3', section: 'contacto',
    start: planStart('shot3', 'p11'), end: () => Infinity,
    progress: (y, L) => between(y, planStart('shot3', 'p11')(L), planEnd('shot3', 'p11')(L)),
    rest: L => clampY(planEnd('shot3', 'p12_wave')(L) + 1, L),
    state: p => (p < 1 ? 'taller.cerrar' : 'cierre'),
  },
];

/** Legacy and inner anchors resolve to the section that contains them. */
export function sectionFor(id) {
  if (!id || id === 'top') return 'inicio';
  if (id === 'pantalla') return 'experiencia';
  const target = document.getElementById(id);
  if (!target) return null;
  return target.closest('section[id]')?.id ?? (target === document.body ? 'inicio' : null);
}
