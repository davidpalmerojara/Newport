/**
 * The film player (docs/DIRECCION.md §5.4, §6): a pre-rendered shot scrubbed by
 * scroll on a 2D <canvas>. Generic: everything it knows about a shot comes from
 * src/film/shots.js and the shot's own shotN.json.
 *
 * - One frame set per visit: the portrait camera (720m) on portrait screens,
 *   otherwise 1440 or 1280 by viewport width × DPR and the connection.
 * - Loading: the frames near the scroll position first, plus a sparse skeleton
 *   (one frame in KEY) so any position has a near frame to show. Far frames are
 *   dropped again (the HTTP cache keeps them). While a frame is on its way the
 *   nearest loaded one is drawn; before the first one, the poster <img> under
 *   the canvas shows: never a blank stage.
 * - The shown frame follows the scroll with critical damping (k ≈ 12 s⁻¹);
 *   going back plays the frames backwards, exactly.
 * - A plan with a rest loop (P01) ping-pongs its first frames at 24 fps while
 *   the page is at rest there, only when visible and the tab is active.
 */
import { siteUrl } from '../core/util.js';
import { applyManifest } from './shots.js';

const KEY = 8; // skeleton: one frame in 8
const BEHIND = 6; // window around the current frame (set frames)
const AHEAD = 28;
const KEEP = 72; // frames farther than this (and not in the skeleton) are dropped
const PARALLEL = 6;
const pad = i => String(i).padStart(4, '0');

/** The frame set for this screen, chosen once per visit. */
export function pickSet(sets, { width = innerWidth, height = innerHeight, dpr = devicePixelRatio || 1 } = {}) {
  const has = id => Boolean(sets?.[id]?.frames || sets?.[id]?.width);
  const connection = navigator.connection ?? {};
  const light = (connection.downlink && connection.downlink < 5) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  const portrait = height > width;
  if (portrait && has('720m')) return '720m';
  const wantsLarge = !portrait && !light && width * Math.min(dpr, 2) >= 1300;
  const order = wantsLarge ? ['1440', '1280'] : ['1280', '1440'];
  return order.find(has) ?? Object.keys(sets ?? {}).find(id => id !== 'anim' && id !== 'animm' && has(id)) ?? '1440';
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

  let set = null; // { id, width, height, step, count }
  const frames = new Map(); // set index → HTMLImageElement
  const ready = new Set();
  let inFlight = 0;
  let current = 0; // set index wanted now
  let shown = null; // film frame (float), damped
  let drawn = -1;
  let drawnExact = false;
  let loopT = 0;
  let visible = true;
  let started = false;
  let onFrame = null;

  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  io.observe(section);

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

  function request(i) {
    if (frames.has(i) || i < 0 || i >= set.count) return false;
    const img = new Image();
    img.decoding = 'async';
    frames.set(i, img);
    inFlight++;
    img.onload = () => {
      inFlight--;
      ready.add(i);
      // A frame that is closer to what should be on screen than what is: draw it.
      if (!drawnExact || i === current) paint(true);
      onFrame?.();
      pump();
    };
    img.onerror = () => { inFlight--; pump(); };
    img.src = url(i);
    return true;
  }

  /** Next frames to fetch, nearest first: current → window → skeleton. */
  function* wanted() {
    yield current;
    for (let d = 1; d <= AHEAD; d++) {
      yield current + d;
      if (d <= BEHIND) yield current - d;
    }
    const base = Math.round(current / KEY) * KEY;
    for (let d = 0; d * KEY < set.count; d++) {
      yield base + d * KEY;
      yield base - d * KEY;
    }
  }

  function pump() {
    if (!set || !started) return;
    for (const i of wanted()) {
      if (inFlight >= PARALLEL) break;
      request(i);
    }
    // Memory: keep the skeleton and a band around the current frame.
    if (frames.size > KEEP * 2 + set.count / KEY) {
      for (const [i, img] of frames) {
        if (i % KEY === 0 || Math.abs(i - current) <= KEEP || !ready.has(i)) continue;
        frames.delete(i);
        ready.delete(i);
        img.src = '';
      }
    }
  }

  function nearest(i) {
    if (ready.has(i)) return i;
    for (let d = 1; d < set.count; d++) {
      if (ready.has(i - d)) return i - d;
      if (ready.has(i + d)) return i + d;
    }
    return -1;
  }

  function draw(img) {
    const cw = canvas.width;
    const ch = canvas.height;
    const sw = img.naturalWidth;
    const sh = img.naturalHeight;
    const k = Math.max(cw / sw, ch / sh);
    const w = sw * k;
    const h = sh * k;
    const fx = cw / ch < 1 && sw > sh ? shot.focusX ?? .5 : .5;
    g.drawImage(img, (cw - w) * fx, (ch - h) / 2, w, h);
  }

  function paint(force = false) {
    if (!set || !ready.size) return;
    const best = nearest(current);
    if (best < 0 || (!force && best === drawn)) return;
    draw(frames.get(best));
    drawn = best;
    drawnExact = best === current;
    canvas.dataset.frame = String(best * set.step);
    stage.dataset.filmReady = '';
  }

  /** Scroll position inside the shot, in vh (0 when the stage pins). */
  function scrollVh() {
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    return ((top - section.getBoundingClientRect().top) / innerHeight) * 100;
  }

  /** Film frame (float) and plan at a scroll position (vh). */
  function at(vh) {
    const plans = shot.plans;
    let plan = plans[0];
    for (const p of plans) if (vh >= p.start) plan = p;
    if (plan.loop && vh < (shot.restVh ?? 0)) return { plan, frame: null, rest: true };
    const from = plan.loop ? plan.loop : plan.from;
    const startVh = plan.loop ? Math.min(plan.end, plan.start + (shot.restVh ?? 0)) : plan.start;
    const f = Math.max(0, Math.min(1, (vh - startVh) / Math.max(1e-3, plan.end - startVh)));
    return { plan, frame: from + f * (plan.to - from), rest: false };
  }

  const film = {
    shot,
    section,
    canvas,
    get set() { return set?.id ?? null; },
    get frame() { return shown === null ? 0 : Math.round(shown); },
    get plan() { return at(scrollVh()).plan.id; },
    /** Scroll position inside the shot (vh). */
    scrollVh,
    /** Fetch shotN.json, pick the set and start loading near the current position. */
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
      return film;
    },
    /** Begin fetching frames (after the first paint: the poster is the LCP). */
    start() {
      if (started) return;
      started = true;
      pump();
    },
    /** Called once per animation frame while the shot is on screen. Returns true for more frames. */
    update(dt, { jump = false } = {}) {
      if (!set) return false;
      const vh = scrollVh();
      const { frame, rest, plan } = at(vh);
      let more = false;
      let target;
      if (rest) {
        if (!visible || document.hidden) return false;
        const n = Math.max(2, Math.round(plan.loop / set.step));
        loopT += (dt * (shot.fps ?? 24)) / set.step;
        const t = loopT % (2 * (n - 1));
        target = (t < n - 1 ? t : 2 * (n - 1) - t) * set.step;
        shown = target;
        more = true;
      } else {
        target = frame;
        if (shown === null || jump) shown = target;
        else shown += (target - shown) * (1 - Math.exp(-dt * 12));
        if (Math.abs(target - shown) < .02) shown = target;
        else more = true;
      }
      current = index(shown);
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
      io.disconnect();
      observer.disconnect();
      for (const img of frames.values()) img.src = '';
      frames.clear();
      ready.clear();
      canvas.remove();
    },
  };
  return film;
}
