/**
 * A pre-rendered shot behind the director's scene interface (load / enter /
 * update / exit), so the timeline, deep links and the narrative states work the
 * same for film shots and for the live scenes that remain (the level, the
 * comparator, the workspace and the closing until P09–P12 are rendered).
 * One scene per shot; its plans are consecutive tracks in src/core/beats.js.
 */
import { afterFirstPaint, clamp } from '../core/util.js';
import { createFilm } from './player.js';
import { SHOTS } from './shots.js';

const smooth = x => x * x * (3 - 2 * x);

export function filmScene(shotId) {
  const shot = SHOTS[shotId];
  let film = null;
  let copies = [];
  let comparatorAsked = false;
  let entered = false;
  let queued = 0;
  // While another beat owns the director (a jump, the scrollbar, the stage unpinning
  // under the next section), a stage still on screen keeps the frame and the text of
  // the current scroll position.
  const follow = () => {
    if (entered || queued || !film) return;
    queued = requestAnimationFrame(() => {
      queued = 0;
      const { top, bottom } = film.section.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      film.snap();
      paintCopy();
    });
  };

  /** vh at fraction f of a plan's action (P01's action starts after its rest loop). */
  function vhAt(planId, f) {
    const plan = shot.plans.find(p => p.id === planId);
    if (!plan) return Infinity;
    const start = plan.loop ? Math.min(plan.end, plan.start + (shot.restVh ?? 0)) : plan.start;
    return start + f * (plan.end - start);
  }
  const ramp = (vh, [plan, from, to]) => smooth(clamp((vh - vhAt(plan, from)) / Math.max(1e-3, vhAt(plan, to) - vhAt(plan, from))));

  function paintCopy() {
    if (!film) return;
    const vh = film.scrollVh();
    for (const { rule, el } of copies) {
      // Never hide what has keyboard focus (someone tabbing through the hero).
      let a = (rule.enter ? ramp(vh, rule.enter) : 1) * (rule.leave ? 1 - ramp(vh, rule.leave) : 1);
      if (rule.fadeOutLastVh) a *= 1 - smooth(clamp((vh - (shot.totalVh - rule.fadeOutLastVh)) / rule.fadeOutLastVh));
      // Never hide what has keyboard focus (someone tabbing through the hero) while it is on screen.
      if (!rule.still && el.contains(document.activeElement)) a = 1;
      const shown = a > .001;
      el.style.opacity = String(a);
      // A panel people can Tab into stays in the tab order while faded out (src/core/main.js
      // brings its section to rest on focus); it only stops taking the pointer.
      if (rule.focusable) {
        el.style.pointerEvents = shown ? 'auto' : 'none';
        el.style.visibility = 'visible';
        if (!rule.still) el.style.translate = `0 ${(1 - a) * -16}px`;
        continue;
      }
      if (!rule.still) el.style.translate = `0 ${(1 - a) * -16}px`;
      el.style.visibility = shown ? 'visible' : 'hidden';
    }
  }

  return {
    id: shotId,
    shot,
    async load() {
      const section = document.getElementById(shot.section);
      film = createFilm(shot, section);
      await film.load();
      (window.__films ??= {})[shotId] = film; // (QA: read-only through window.__adventure.films())
      copies = (shot.copy ?? []).flatMap(rule => [...section.querySelectorAll(`[data-film-copy="${rule.key}"]`)].map(el => ({ rule, el })));
      // The poster (frame 0 of P01) is the LCP: frames only after the first paint.
      afterFirstPaint().then(() => film.start());
      addEventListener('scroll', follow, { passive: true });
      // Arriving by a deep link (no scroll yet): the stage shows its frame and text for this
      // position now, e.g. the hero stage already dissolved over the level at #mara-vey.
      follow();
      film.onFrame(() => document.dispatchEvent(new CustomEvent('film:frame', { detail: { shot: shotId } })));
    },
    enter() {
      entered = true;
      film?.snap();
      paintCopy();
    },
    update(ctx, dt) {
      if (!film) return false;
      const more = film.update(dt);
      paintCopy();
      // The comparator decodes its image before the last frame hands over to it.
      if (shot.handover && !comparatorAsked && film.frame >= (shot.plans.find(p => p.id.startsWith('p06'))?.from ?? 0)) {
        comparatorAsked = true;
        import('../scenes/shared/comparator.js').then(({ mountTesela }) => mountTesela()).then(c => c?.activate()).catch(() => {});
      }
      return more;
    },
    get film() { return film; },
    pause() {},
    resume() {},
    exit() {
      entered = false;
      // Leaving the shot (or jumping away): its frame is the one for this scroll position.
      film?.snap();
      paintCopy();
    },
    dispose() {
      removeEventListener('scroll', follow);
      film?.destroy();
      film = null;
    },
  };
}
