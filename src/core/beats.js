/**
 * The scroll timeline of index.html: which beat (and scene) owns each stretch of
 * the page, and the resting scroll position of each section for deep links.
 * Positions are measured from the HTML, so the content keeps its natural flow;
 * CSS only adds the scroll "room" of the sticky moments (.nivel-track hold band
 * and the tall .cinema chapter) while the adventure is on.
 */
import { between, docTop } from './util.js';

export function measureLayout() {
  const $ = selector => document.querySelector(selector);
  const nivelTrack = $('#projects');
  const stage = $('#umbral-mara');
  const cinema = $('#proyeccion');
  const sticky = cinema.querySelector('.cinema-sticky');
  const V = innerHeight;
  return {
    H: $('.site-header').offsetHeight,
    V,
    maxScroll: Math.max(0, document.documentElement.scrollHeight - V),
    heroTop: docTop($('#inicio')),
    stageTop: docTop(nivelTrack),
    stageH: stage.offsetHeight,
    trackH: nivelTrack.offsetHeight,
    lianaTop: docTop($('.liana-track')),
    cinemaTop: docTop(cinema),
    cinemaH: cinema.offsetHeight,
    stickyH: sticky.offsetHeight,
    teselaTop: docTop($('#tesela')),
    pantallaTop: docTop($('#pantalla')),
    pantallaH: $('#pantalla').offsetHeight,
    pantallaStickyH: $('#pantalla .pantalla-sticky').offsetHeight,
    contactH: $('#contacto').offsetHeight,
    contactStickyH: $('#contacto .contact-sticky').offsetHeight,
    experienceTop: docTop($('#experiencia')),
    contactTop: docTop($('#contacto')),
  };
}

const travel = L => Math.max(1, L.cinemaH - L.stickyH);
const cinemaStart = L => L.cinemaTop - L.H;
/** Scroll position where the arch-to-mosaic projection reaches progress p. */
const cinemaAt = (p, L) => cinemaStart(L) + travel(L) * (.045 + p * .895);
/** Progress of the projection (the same curve as the original plates.js). */
export const cinemaProgress = (y, L) => between((y - cinemaStart(L)) / travel(L), .045, .94);

const caidaStart = L => Math.max(13, L.stageTop - L.H - .97 * L.stageH);
const nivelStart = L => L.stageTop - L.H;
const nivelEnd = L => nivelStart(L) + Math.max(0, L.trackH - L.stageH);
// The Mara Vey card scrolls by on its own (no 3D over it); the liana starts once it has left.
const lianaStart = L => Math.max(nivelEnd(L), L.lianaTop - L.H);
const pantallaTravel = L => Math.max(1, L.pantallaH - L.pantallaStickyH);
const pantallaStart = L => L.pantallaTop - .85 * L.V;
const pantallaEnd = L => L.pantallaTop - L.H + pantallaTravel(L);
const tallerStart = L => Math.min(Math.max(pantallaEnd(L), L.experienceTop - .75 * L.V), L.maxScroll - 4);
const cierreStart = L => Math.min(L.contactTop - .6 * L.V, L.maxScroll - 2);
const contactTravel = L => Math.max(1, L.contactH - L.contactStickyH);

/** Projection sub-ranges: photograph [0, .40], viewfinder [.40, .77], mosaic [.77, 1]. */
export const PROJECTION = { foto: [0, .30], visor: [.30, .66], mosaico: [.66, 1] };
const sub = ([a, b]) => (y, L) => (cinemaProgress(y, L) - a) / (b - a);

export const TRACKS = [
  {
    id: 'hero', scene: 'hero', section: 'inicio',
    start: () => 0, end: caidaStart, rest: () => 0, state: 'hero.explore',
  },
  { id: 'caida', scene: 'caida', start: caidaStart, end: nivelStart, state: 'caida' },
  {
    id: 'nivel', scene: 'nivel', section: 'mara-vey',
    start: nivelStart, end: nivelEnd, rest: L => nivelStart(L) + 1, state: 'nivel.listo',
  },
  { id: 'ficha', scene: null, start: nivelEnd, end: lianaStart, state: 'nivel.ficha' },
  { id: 'liana', scene: 'liana', start: lianaStart, end: cinemaStart, state: 'liana' },
  {
    id: 'tesela-foto', scene: 'tesela-foto', section: 'proyeccion',
    start: cinemaStart, end: L => cinemaAt(PROJECTION.foto[1], L), progress: sub(PROJECTION.foto),
    rest: L => cinemaStart(L) + 4, state: p => (p < .2 ? 'tesela.llegada' : 'tesela.foto'),
  },
  {
    id: 'visor', scene: 'visor',
    start: L => cinemaAt(PROJECTION.visor[0], L), end: L => cinemaAt(PROJECTION.visor[1], L),
    progress: sub(PROJECTION.visor), state: 'visor',
  },
  {
    id: 'mosaico', scene: 'mosaico',
    start: L => cinemaAt(PROJECTION.mosaico[0], L), end: L => cinemaStart(L) + travel(L),
    progress: sub(PROJECTION.mosaico), state: 'mosaico',
  },
  {
    // HTML beat: the honest comparator (src/tesela). Keeps the mosaic frame above it.
    id: 'comparador', scene: 'comparador', hold: 'mosaico', section: 'tesela',
    start: L => cinemaStart(L) + travel(L), end: pantallaStart, rest: L => L.teselaTop - L.H, state: 'comparador',
  },
  {
    // The comparator's image → tiles → a screen → Mara's laptop (artistic effect).
    id: 'pantalla', scene: 'pantalla', section: 'pantalla',
    start: pantallaStart, end: pantallaEnd,
    // From the moment the section enters (the comparator is still on screen: FLIP).
    progress: (y, L) => between(y, L.pantallaTop - L.V, pantallaEnd(L)),
    rest: L => L.pantallaTop - L.H + 1, state: 'pantalla',
  },
  {
    id: 'taller', scene: 'taller', section: 'experiencia',
    start: tallerStart, end: cierreStart, rest: L => L.experienceTop - L.H, state: 'taller',
  },
  {
    id: 'cierre', scene: 'cierre', section: 'contacto',
    start: cierreStart, end: () => Infinity,
    progress: (y, L) => between(y, L.contactTop - L.H, L.contactTop - L.H + contactTravel(L)),
    rest: L => L.contactTop - L.H + contactTravel(L), state: 'cierre',
  },
];

/** Legacy and inner anchors resolve to the section that contains them. */
export function sectionFor(id) {
  if (!id || id === 'top') return 'inicio';
  const target = document.getElementById(id);
  if (!target) return null;
  return target.closest('section[id]')?.id ?? (target === document.body ? 'inicio' : null);
}
