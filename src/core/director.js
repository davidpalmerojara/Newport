/**
 * The director: the only piece that decides which scene is active, who owns the
 * camera and who gets input. One requestAnimationFrame loop for the whole page.
 *
 * Every frame it eases a "shown" scroll position towards the real one (so wheel
 * ticks do not jerk the story, and it stays reversible), finds the beat on the
 * timeline, switches scenes (exit → enter) when the beat changes, and calls
 * update(ctx, dt, progress) on the active scene only. A scene returns true from
 * update while it needs more frames; otherwise the loop sleeps until the next
 * scroll, resize or invalidate(). Inactive scenes get no frames at all.
 */
import { clamp, mix } from './util.js';
import { FREE_STATES } from './state.js';

export function createDirector({ timeline, scenes, ctx, states, quality }) {
  const records = new Map();
  let raf = 0;
  let running = false;
  let active = null; // track
  let entered = null; // record whose scene is entered
  let shownY = scrollY;
  let lastTime;
  let userMoved = false;
  let pendingJump = null;
  let cameraOwner = null;
  // After a jump, the section stays anchored while late layout changes (fonts,
  // images) move it, until the visitor scrolls or interacts themselves.
  let anchor = null;
  const release = () => { anchor = null; };
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(type, release, { passive: true, capture: true });
  // Our own jumps go to `expectedY`; any other scroll (scrollbar drag, find in
  // page, a screen reader) also releases the anchor (QA m5).
  // During the first moments after a jump the browser's own fragment scroll and
  // late layout may still move the page: those never release the anchor.
  let expectedY = null;
  let graceUntil = 0;
  addEventListener('scroll', () => {
    if (anchor && expectedY !== null && performance.now() > graceUntil && Math.abs(scrollY - expectedY) > 4) anchor = null;
  }, { passive: true });
  const jumpScroll = y => {
    expectedY = y;
    scrollTo({ top: y, behavior: 'instant' });
  };
  /** Resting position of the anchor: an inner element (its own top) or a section. */
  const anchorY = () => {
    if (anchor?.el?.isConnected) {
      const H = timeline.layout.H;
      return Math.max(0, Math.min(timeline.layout.maxScroll, Math.round(anchor.el.getBoundingClientRect().top + scrollY - H - 8)));
    }
    const track = anchor && timeline.forSection(anchor.section);
    return track ? timeline.rest(track) : scrollY;
  };
  // Story position before a resize (QA m6): the beat and the progress inside it.
  let lastWidth = innerWidth;

  function record(id) {
    if (!id) return null;
    let rec = records.get(id);
    if (!rec) {
      rec = { id, scene: null, ready: false, loading: null, failed: false };
      records.set(id, rec);
    }
    return rec;
  }

  /** Import the scene module and run its load(). Memoised; never throws. */
  function load(id) {
    const rec = record(id);
    if (!rec || rec.failed) return Promise.resolve(null);
    rec.loading ??= scenes[id]().then(async module => {
      rec.scene = module.default;
      await rec.scene.load?.(ctx);
      rec.ready = true;
      if (active?.scene === id) invalidate();
      return rec;
    }).catch(error => {
      rec.failed = true;
      console.warn(`[director] scene ${id} unavailable`, error);
      if (active?.scene === id) invalidate();
      return null;
    });
    return rec.loading;
  }

  function stateFor(track, progress) {
    const rec = record(track.scene);
    const own = rec?.ready && entered === rec ? rec.scene.state : null;
    return own ?? (typeof track.state === 'function' ? track.state(progress) : track.state);
  }

  function exitCurrent(to, direction) {
    if (!entered) return;
    const rec = entered;
    entered = null;
    try { rec.scene.exit?.(ctx, { to: to?.id ?? null, direction }); } catch (error) { console.error(error); }
    if (cameraOwner === rec.id) cameraOwner = null;
  }

  function enter(rec, track, info) {
    entered = rec;
    rec.pendingEnter = null;
    try { rec.scene.enter?.(ctx, { ...info, track: track.id }); } catch (error) { console.error(error); }
  }

  /** A beat may keep another scene's last frame on screen (e.g. the mosaic above the comparator). */
  function hold(track) {
    const rec = record(track.hold);
    if (!rec?.ready) return;
    try {
      rec.scene.enter?.(ctx, { from: null, direction: 0, jump: true, track: track.hold });
      rec.scene.update?.(ctx, 0, 1);
      rec.scene.exit?.(ctx, { to: track.id, direction: 0 });
    } catch (error) { console.error(error); }
  }

  function switchTo(track, info) {
    const from = active;
    exitCurrent(track, info.direction);
    active = track;
    if (track.hold) hold(track);
    if (!track.scene) return;
    const rec = record(track.scene);
    if (rec.ready) enter(rec, track, { from: from?.id ?? null, ...info });
    else {
      rec.pendingEnter = { from: from?.id ?? null, ...info };
      load(track.scene);
    }
  }

  function prefetch() {
    if (!userMoved) return;
    const { V } = timeline.layout;
    const y = scrollY;
    for (const track of timeline.tracks) {
      if (!track.scene) continue;
      const [start, end] = timeline.range(track);
      if (start < y + V * 1.5 && end > y - V * 1.5) load(track.scene);
    }
  }

  function frame(now) {
    raf = 0;
    if (!running) return;
    const elapsed = lastTime === undefined ? 16 : Math.min(250, now - lastTime);
    lastTime = now;
    const y = scrollY;
    const { V } = timeline.layout;
    let more = false;
    if (pendingJump !== null || Math.abs(y - shownY) > V * 1.5 || Math.abs(y - shownY) < .5) shownY = y;
    else {
      shownY = mix(shownY, y, 1 - Math.exp(-elapsed / 60));
      more = true;
    }
    const jump = pendingJump !== null;
    pendingJump = null;
    const track = timeline.locate(shownY);
    if (track !== active) {
      const direction = active ? Math.sign(timeline.range(track)[0] - timeline.range(active)[0]) : 0;
      switchTo(track, { direction, jump });
    }
    const progress = timeline.progress(track, shownY);
    const rec = record(track.scene);
    if (rec?.ready && rec.pendingEnter && entered !== rec) {
      enter(rec, track, rec.pendingEnter);
      rec.pendingEnter = null;
    }
    if (rec?.ready && entered === rec) {
      try {
        const dt = Math.min(elapsed, 100) / 1000;
        // The shared Mara advances once per frame, only for scenes that show her.
        if (rec.scene.usesMara && ctx.mara) ctx.mara.update(dt);
        if (rec.scene.update?.(ctx, dt, progress)) {
          more = true;
          quality.sample(elapsed);
        }
      } catch (error) {
        console.error(error);
      }
    }
    const name = stateFor(track, progress);
    if (name) states.set(name, { track: track.id, progress });
    if (more && !document.hidden) schedule();
    else lastTime = undefined;
  }

  function schedule() {
    if (running && !raf) raf = requestAnimationFrame(frame);
  }
  function invalidate() { schedule(); }

  function onScroll() {
    if (!running) return;
    if (scrollY > 12) userMoved = true;
    // While the visitor plays, scrolling does not move the story (AVENTURA.md);
    // the level scene decides what a scroll means (it pauses past its band).
    prefetch();
    schedule();
  }

  function measure() {
    if (!running) return;
    const widthChanged = innerWidth !== lastWidth;
    lastWidth = innerWidth;
    let keep = null;
    if (widthChanged && !anchor && timeline.layout) {
      const track = timeline.locate(scrollY);
      const [start, end] = timeline.range(track);
      keep = { track, f: end > start ? (scrollY - start) / (end - start) : 0 };
    }
    timeline.measure();
    if (keep) {
      // Keep the visitor at the same point of the story, not the same scrollY.
      const [start, end] = timeline.range(keep.track);
      const y = Math.round(start + Math.min(1, Math.max(0, keep.f)) * (Number.isFinite(end) ? end - start : 0));
      jumpScroll(y);
      shownY = y;
    }
    reanchor();
    schedule();
  }

  /** Put an anchored section back at its resting position (fonts, images or the
   *  browser's own fragment scroll may have moved it after the jump). */
  function reanchor() {
    if (anchor) {
      const y = anchorY();
      if (Math.abs(y - scrollY) > 1) {
        jumpScroll(y);
        shownY = y;
        pendingJump = y;
        schedule();
      }
    }
  }

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measure, 60);
    schedule();
  };
  const layoutObserver = new ResizeObserver(onResize);

  function onVisibility() {
    const rec = entered;
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      lastTime = undefined;
      rec?.scene.pause?.(ctx);
    } else {
      rec?.scene.resume?.(ctx);
      schedule();
    }
  }

  const director = {
    get running() { return running; },
    get active() { return active?.id ?? null; },
    get scene() { return active?.scene ?? null; },
    get state() { return states.current; },
    get free() { return FREE_STATES.has(states.current); },
    timeline,
    load,
    invalidate,
    schedule,
    /** Scenes call this to refine the narrative state (e.g. nivel.jugando). */
    setState(name) {
      states.set(name, { track: active?.id ?? null });
    },
    /** One camera owner at a time; returns false if another scene holds it. */
    claimCamera(id) {
      if (cameraOwner && cameraOwner !== id) return false;
      cameraOwner = id;
      return true;
    },
    get cameraOwner() { return cameraOwner; },
    reanchor,
    start({ y = null } = {}) {
      if (running) return;
      running = true;
      timeline.measure();
      if (y !== null) scrollTo({ top: y, behavior: 'instant' });
      shownY = scrollY;
      pendingJump = shownY;
      active = null;
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      layoutObserver.observe(document.querySelector('main'));
      schedule();
    },
    stop() {
      if (!running) return;
      anchor = null;
      exitCurrent(null, 0);
      running = false;
      active = null;
      cancelAnimationFrame(raf);
      raf = 0;
      lastTime = undefined;
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      layoutObserver.disconnect();
      ctx.stage.reset();
      states.set(null);
    },
    /**
     * Go straight to a section's resting state, without replaying the beats in
     * between (jump=true). Used by the menu, deep links and history navigation.
     */
    jumpTo(sectionId, element = null) {
      if (!running) return false;
      timeline.measure();
      const track = timeline.forSection(sectionId);
      if (!track) return false;
      userMoved = true;
      anchor = { section: sectionId, el: element };
      graceUntil = performance.now() + 2500;
      // Late layout (images, the comparator) can still nudge the page: hold the
      // resting position a few times during the grace period.
      for (const ms of [300, 900, 1800, 2400]) setTimeout(() => reanchor(), ms);
      const y = anchorY();
      exitCurrent(track, 0);
      active = null;
      jumpScroll(y);
      shownY = clamp(y, 0, timeline.layout.maxScroll);
      pendingJump = shownY;
      if (track.scene) load(track.scene);
      prefetch();
      schedule();
      return true;
    },
  };
  return director;
}
