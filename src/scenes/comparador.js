/**
 * comparador — #tesela (P08). The real comparator (Tesela vs WebP, measured
 * numbers), live HTML. It takes over from the last frame of P07, which is the
 * comparator's own image (assets/tesela-compare/mara-foto) at «cover»: at the
 * hand-over its image stage sits exactly where the photo is in that frame, so
 * the cut does not show, and it then shrinks (FLIP) into its card while the
 * paper comes in around it. The component moves, not the film.
 */
import { mountTesela } from './shared/comparator.js';
import { clamp } from '../core/util.js';
import { SHOTS } from '../film/shots.js';

const ease = x => 1 - (1 - x) ** 3;
let comparator = null;
const LAND = .45;
let flipped = null;

/** The comparator's image surface (the live stage, or the static fallback image). */
const surface = () => document.querySelector('#comparador .tc-stage') ?? document.querySelector('#comparador .tc-static img');

/** Where the photo is on screen in the shot's last frame (frame drawn «cover» in the stage). */
function photoRect(shotId) {
  const shot = SHOTS[shotId];
  const stage = document.getElementById(shot.section)?.querySelector('.film-stage');
  if (!stage) return null;
  const box = stage.getBoundingClientRect();
  const set = shot.sets?.[document.getElementById(shot.section).dataset.filmSet] ?? { width: 1440, height: 810 };
  const k = Math.max(box.width / set.width, box.height / set.height);
  const fw = set.width * k;
  const fh = set.height * k;
  const fx = box.width / box.height < 1 && set.width > set.height ? shot.focusX ?? .5 : .5;
  const x = box.left + (box.width - fw) * fx;
  const y = box.top + (box.height - fh) / 2;
  // The photo spans the frame's width, centred vertically.
  const h = fw / shot.handover.aspect;
  return { x, y: y + (fh - h) / 2, w: fw, h };
}

function clear() {
  if (!flipped) return;
  flipped.style.removeProperty('transform');
  flipped.style.removeProperty('transform-origin');
  flipped.style.removeProperty('transition');
  document.documentElement.removeAttribute('data-handover');
  flipped = null;
}

/** t = 0: the stage covers the photo of the last frame; t = 1: its own place. */
function flip(t) {
  const el = surface();
  // Someone working the comparator with the keyboard gets it in place at once.
  if (document.querySelector('#comparador')?.contains(document.activeElement)) t = 1;
  if (!el || t >= 1) return clear();
  if (flipped && flipped !== el) clear();
  el.style.removeProperty('transform');
  const own = el.getBoundingClientRect();
  const from = photoRect('shot2');
  if (!from || !own.width) return clear();
  const e = ease(t);
  const x = from.x + (own.left - from.x) * e;
  const y = from.y + (own.top - from.y) * e;
  const w = from.w + (own.width - from.w) * e;
  const h = from.h + (own.height - from.h) * e;
  el.style.transformOrigin = '0 0';
  // The stage's own CSS transition (all) would make it lag behind the scroll.
  el.style.transition = 'none';
  el.style.transform = `translate(${x - own.left}px, ${y - own.top}px) scale(${w / own.width}, ${h / own.height})`;
  document.documentElement.dataset.handover = t < .75 ? 'cover' : 'card';
  flipped = el;
}

document.addEventListener('focusin', event => {
  if (flipped && event.target.closest?.('#comparador')) clear();
});

export default {
  id: 'comparador',
  async load() {
    comparator = await mountTesela().catch(() => null);
  },
  enter(ctx, { jump }) {
    if (comparator) {
      if (jump) comparator.setMode('equalSize');
      comparator.activate();
    }
  },
  update(ctx, dt, progress) {
    // The image lands in the first part of the stretch; the text then fades in beside it
    // while the section scrolls on to its rest (no long empty paper).
    flip(clamp(progress / LAND));
    return false;
  },
  exit() { clear(); },
  dispose() {
    clear();
    comparator?.destroy();
    comparator = null;
  },
};
