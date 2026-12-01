/**
 * The film player (docs/DIRECCION.md §5.4, §6): a pre-rendered shot scrubbed by
 * scroll on a 2D <canvas>. Generic: everything it knows about a shot comes from
 * src/film/shots.js and the shot's own shotN.json.
 *
 * Frame set, chosen once per visit (`pickSet`):
 *   - portrait screens: the portrait camera (720m; the animatic animm until it lands);
 *   - otherwise 1280, and 1440 only when the canvas is wider than 1400 physical px
 *     on a fast connection (effectiveType 4g, no Save-Data). A shot without the
 *     wanted set uses the nearest one it has.
 *
 * Loading (budget: docs/DIRECCION.md §6.3):
 *   - nothing before the shot's section is within 1.5 screens;
 *   - a first pass at stride 2 (`shot.stride`; 3 for shot 3) around the scroll position,
 *     ahead more than behind, then 1 in 8 further ahead for fast scrolls; the nearest
 *     loaded frame is drawn meanwhile (never a blank stage: the poster is underneath);
 *   - odd frames only near the current position, when the scroll is slow or idle and
 *     the connection is fast;
 *   - at most 6 frame requests in flight for the whole page (all shots); a request
 *     that falls out of the window is aborted; the current frame goes first
 *     (fetch priority high, the rest low).
 *   - frames are kept compressed (Blob); only a few are decoded at a time (LRU of
 *     ImageBitmaps: 8 on desktop, 4 on phones) and decoding happens off the main thread.
 *
 * Playback: the shown frame follows the scroll with critical damping (k ≈ 12 s⁻¹);
 * going back plays the frames backwards, exactly. Loops (P01's rest, P10, P12)
 * play by time at 24 fps only while visible, with the tab active.
 */
import { siteUrl } from '../core/util.js';
import { applyManifest } from './shots.js';

const PARALLEL = 6; // frame requests in flight, page-wide
const AHEAD = 32; // window of the first pass
const BEHIND = 8;
const FAR = 96; // 1 in 8 beyond the window, for fast scrolls
const FAST = 30; // set frames per second: above it the first pass thins to 1 in 4
const ODD_AHEAD = 10; // odd frames filled around the current one when slow / idle
const ODD_BEHIND = 3;
const KEEP = 160; // compressed frames farther than this from the current one are dropped
const pad = i => String(i).padStart(4, '0');

/** Requests in flight for all shots (the cap is page-wide). */
const net = { inFlight: 0, waiting: new Set() };
const wake = () => { for (const pump of net.waiting) pump(); };

function connection() {
  const c = navigator.connection;
  return {
    known: Boolean(c?.effectiveType),
    fast: c?.effectiveType === '4g' && !c?.saveData,
    saveData: Boolean(c?.saveData),
  };
}

/** The frame set for this screen, chosen once per visit. */
export function pickSet(sets, { width = innerWidth, height = innerHeight, dpr = devicePixelRatio || 1 } = {}) {
  const has = id => Boolean(sets?.[id]);
  const portrait = height > width;
  const physical = width * Math.min(dpr, 2);
  const order = portrait
    ? ['720m', 'animm', '1280', '1440', 'anim']
    : physical > 1400 && connection().fast
      ? ['1440', '1280', 'anim']
      : ['1280', '1440', 'anim'];
  return order.find(has) ?? Object.keys(sets ?? {})[0] ?? '1440';
}

export function createFilm(shot, section) {
  const stage = section.querySelector('.film-stage');
  const canvas = document.createElement('canvas');
  canvas.className = 'film-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const g = canvas.getContext('2d', { alpha: true });
  const poster = stage.querySelector('.film-poster');
  if (poster) poster.after(canvas);
  else stage.prepend(canvas);

  const phone = matchMedia('(max-width: 760px)').matches || innerHeight > innerWidth;
  const DECODED = phone ? 4 : 8;

  let set = null; // { id, width, height, step, count }
  const blobs = new Map(); // set index → Blob
  const pending = new Map(); // set index → AbortController
  const bitmaps = new Map(); // set index → ImageBitmap (LRU: insertion order)
  const decoding = new Map(); // set index → Promise
  let current = 0; // set index wanted now
  let shown = null; // film frame (float), damped
  let drawn = -1;
  let drawnExact = false;
  let loopT = 0;
  let visible = false;
  let near = false;
  let started = false;
  let onFrame = null;
  let lastScrollAt = 0;
  let speed = 0; // set frames per second, smoothed
  let settled = true; // the shown frame has reached the scroll position
  let looping = false;

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(section);
  // Frames are fetched only once the section is within 1.5 screens.
  const nearObserver = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (near) pump();
  }, { rootMargin: '150% 0px' });
  nearObserver.observe(section);
  const onScroll = () => { lastScrollAt = performance.now(); };
  addEventListener('scroll', onScroll, { passive: true });

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = Math.max(1, Math.round(stage.clientWidth * dpr));
    let h = Math.max(1, Math.round(stage.clientHeight * dpr));
    // No more pixels than the frames can fill (×1.5 keeps edges crisp on HiDPI).
    const scale = set ? Math.min(1, Math.max((set.width * 1.5) / w, (set.height * 1.5) / h)) : 1;
    w = Math.round(w * scale);
    h = Math.round(h * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      drawn = -1;
    }
  }
  const observer = new ResizeObserver(() => { resize(); paint(true); });
  observer.observe(stage);

  const url = i => siteUrl(`${shot.base}frames-${set.id}/${pad(i)}.webp`);
  /** Set index of a film frame. */
  const index = filmFrame => Math.max(0, Math.min(set.count - 1, Math.round(filmFrame / set.step)));
  const inRange = i => i >= 0 && i < set.count;

  async function request(i) {
    const controller = new AbortController();
    pending.set(i, controller);
    net.inFlight++;
    try {
      const response = await fetch(url(i), { signal: controller.signal, priority: Math.abs(i - current) <= 1 ? 'high' : 'low' });
      if (!response.ok) throw new Error(String(response.status));
      blobs.set(i, await response.blob());
      if (!drawnExact || Math.abs(i - current) <= 1) paint(true);
      onFrame?.();
    } catch {
      // aborted (out of the window) or failed: it may be asked for again later
    } finally {
      pending.delete(i);
      net.inFlight--;
      wake();
    }
  }

  /**
   * Frames wanted now, in order: current, the stride-2 window (thinned to 1 in 4
   * beyond NEAR while the scroll is fast), 1 in 8 further ahead, then the odd
   * frames around the current one when the scroll is slow or idle on a fast
   * connection (never inside a loop: loops play from the even frames).
   */
  function* wanted() {
    // The scrub passes through every frame: the first pass asks for 1 in `pass`
    // (2 by default, `shot.stride` per shot; twice that while the scroll runs faster
    // than FAST, about 1.25× film speed). Loops play from the same frames.
    const pass = shot.stride ?? 2;
    const fast = speed > FAST;
    const stride = fast ? pass * 2 : pass;
    const base = current - (current % stride);
    yield base;
    for (let d = stride; d <= AHEAD; d += stride) {
      yield base + d;
      if (d <= BEHIND) yield base - d;
    }
    const far = stride * 4; // 1 in 8 at the default pass (a multiple of the stride)
    for (let i = Math.ceil((base + AHEAD) / far) * far; i <= base + FAR; i += far) yield i;
    // The frames between, around the current one, when slow or idle on a fast connection.
    const idle = performance.now() - lastScrollAt > 600 && settled;
    const c = connection();
    if (!looping && (idle || speed < 3) && (c.fast || !c.known)) {
      for (let d = -ODD_BEHIND; d <= ODD_AHEAD; d++) {
        const i = current + d;
        if (i % pass) yield i;
      }
    }
  }


  /** The window outside which in-flight requests are aborted. */
  const inWindow = i => i >= current - BEHIND - 4 && i <= current + FAR + 8;

  function pump() {
    if (!set || !started || !near) return;
    for (const [i, controller] of pending) if (!inWindow(i)) controller.abort();
    for (const i of wanted()) {
      if (net.inFlight >= PARALLEL) break;
      if (!inRange(i) || blobs.has(i) || pending.has(i)) continue;
      request(i);
    }
    // Memory: compressed frames far from here go (the HTTP cache keeps them).
    if (blobs.size > KEEP * 1.5) {
      for (const i of blobs.keys()) if (Math.abs(i - current) > KEEP) blobs.delete(i);
    }
  }

  function decode(i) {
    if (bitmaps.has(i) || decoding.has(i) || !blobs.has(i)) return;
    const job = createImageBitmap(blobs.get(i)).then(bitmap => {
      decoding.delete(i);
      bitmaps.set(i, bitmap);
      while (bitmaps.size > DECODED) {
        const [old, bmp] = bitmaps.entries().next().value;
        if (old === current) break;
        bitmaps.delete(old);
        bmp.close?.();
      }
      paint(true);
    }, () => decoding.delete(i));
    decoding.set(i, job);
  }

  /** The loaded frame nearest to i (preferring the exact one). */
  function nearest(i) {
    if (blobs.has(i)) return i;
    for (let d = 1; d < set.count; d++) {
      if (blobs.has(i - d)) return i - d;
      if (blobs.has(i + d)) return i + d;
    }
    return -1;
  }

  function draw(bitmap) {
    const cw = canvas.width;
    const ch = canvas.height;
    const sw = bitmap.width;
    const sh = bitmap.height;
    const k = Math.max(cw / sw, ch / sh);
    const w = sw * k;
    const h = sh * k;
    const fx = cw / ch < 1 && sw > sh ? shot.focusX ?? .5 : .5;
    g.drawImage(bitmap, (cw - w) * fx, (ch - h) / 2, w, h);
  }

  function paint(force = false) {
    if (!set || !blobs.size) return;
    const best = nearest(current);
    if (best < 0) return;
    if (!bitmaps.has(best)) {
      decode(best); // paints again once decoded
      if (drawn >= 0 && !force) return;
      // Meanwhile the closest decoded frame (the first time, or after a resize).
      let alt = -1;
      for (const j of bitmaps.keys()) if (alt < 0 || Math.abs(j - current) < Math.abs(alt - current)) alt = j;
      if (alt < 0) return;
      draw(bitmaps.get(alt));
      drawn = alt;
      drawnExact = false;
    } else {
      if (!force && best === drawn) return;
      // Touch the LRU.
      const bitmap = bitmaps.get(best);
      bitmaps.delete(best);
      bitmaps.set(best, bitmap);
      draw(bitmap);
      drawn = best;
      drawnExact = best === current;
    }
    canvas.dataset.frame = String(drawn * set.step);
    stage.dataset.filmReady = '';
  }

  /** Scroll position inside the shot, in vh (0 when the stage pins). */
  function scrollVh() {
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    return ((top - section.getBoundingClientRect().top) / innerHeight) * 100;
  }

  /**
   * Film frame (float) and plan at a scroll position (vh). A loop returns
   * { rest: { from, to, mode } } instead: P01's rest (ping-pong over its first
   * frames while at the top) and the `_loop` plans (cycles, P10 and P12).
   */
  function at(vh) {
    const plans = shot.plans;
    let plan = plans[0];
    for (const p of plans) if (vh >= p.start) plan = p;
    if (plan.cycle) return { plan, frame: null, rest: { from: plan.from, to: plan.to, mode: 'cycle' } };
    if (plan.loop && vh < (shot.restVh ?? 0)) return { plan, frame: null, rest: { from: 0, to: plan.loop - 1, mode: 'pingpong' } };
    const from = plan.loop ? plan.loop : plan.from;
    const startVh = plan.loop ? Math.min(plan.end, plan.start + (shot.restVh ?? 0)) : plan.start;
    const f = Math.max(0, Math.min(1, (vh - startVh) / Math.max(1e-3, plan.end - startVh)));
    return { plan, frame: from + f * (plan.to - from), rest: null };
  }

  let restKey = null;
  const film = {
    shot,
    section,
    canvas,
    get set() { return set?.id ?? null; },
    get frame() { return shown === null ? 0 : Math.round(shown); },
    get plan() { return at(scrollVh()).plan.id; },
    /** Scroll position inside the shot (vh). */
    scrollVh,
    /** Fetch shotN.json, pick the set and get ready near the current position. */
    async load() {
      const response = await fetch(siteUrl(`${shot.base}${shot.id}.json`));
      if (!response.ok) throw new Error(`${shot.id}.json ${response.status}`);
      applyManifest(shot, await response.json());
      const id = pickSet(shot.sets);
      const s = shot.sets[id] ?? {};
      const step = s.step ?? 1;
      set = {
        id,
        width: s.width ?? 1440,
        height: s.height ?? 810,
        step,
        count: s.frames ?? Math.ceil((shot.frames ?? 1) / step),
      };
      section.dataset.filmSet = id;
      // The page's scroll room follows the JSON (CSS has the same defaults).
      section.style.setProperty('--film-scroll', `${shot.totalVh}`);
      resize();
      const { frame } = at(scrollVh());
      current = index(frame ?? 0);
      net.waiting.add(pump);
      return film;
    },
    /** Allow fetching (after the first paint: the poster is the LCP). */
    start() {
      if (started) return;
      started = true;
      pump();
    },
    /** Called once per animation frame while the shot is on screen. Returns true for more frames. */
    update(dt, { jump = false } = {}) {
      if (!set) return false;
      const vh = scrollVh();
      const { frame, rest } = at(vh);
      let more = false;
      const before = current;
      looping = Boolean(rest);
      if (rest) {
        const key = `${rest.from}-${rest.mode}`;
        if (key !== restKey) { restKey = key; loopT = 0; }
        if (!visible || document.hidden) {
          shown ??= rest.from;
        } else {
          const n = Math.max(2, Math.round((rest.to - rest.from) / set.step) + 1);
          loopT += (dt * (shot.fps ?? 24)) / set.step;
          const t = rest.mode === 'cycle' ? loopT % n : (loopT % (2 * (n - 1)));
          const k = rest.mode === 'cycle' ? t : (t < n - 1 ? t : 2 * (n - 1) - t);
          shown = rest.from + k * set.step;
          more = true;
        }
      } else {
        restKey = null;
        const target = frame;
        if (shown === null || jump) shown = target;
        else shown += (target - shown) * (1 - Math.exp(-dt * 12));
        if (Math.abs(target - shown) < .02) shown = target;
        else more = true;
      }
      settled = !more || looping;
      current = index(shown);
      if (dt > 0) speed += (Math.abs(current - before) / dt - speed) * Math.min(1, dt * 4);
      pump();
      paint();
      if (!drawnExact) more = true;
      return more;
    },
    /** Draw the frame for the current scroll position without easing (jumps, first show). */
    snap() {
      shown = null;
      return film.update(0, { jump: true });
    },
    onFrame(fn) { onFrame = fn; },
    destroy() {
      net.waiting.delete(pump);
      nearObserver.disconnect();
      observer.disconnect();
      removeEventListener('scroll', onScroll);
      for (const controller of pending.values()) controller.abort();
      for (const bitmap of bitmaps.values()) bitmap.close?.();
      blobs.clear();
      bitmaps.clear();
      canvas.remove();
    },
  };
  return film;
}
