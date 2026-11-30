/**
 * Entry point of the home page adventure (bundled by production/bundle.mjs into
 * assets/app/). It builds ctx, the director and the timeline, owns the
 * «Ver sin animación» toggle and in-page navigation (menu, deep links, history).
 * Scenes and three.js are loaded on demand in separate chunks.
 */
import { createQuality } from './quality.js';
import { afterFirstPaint, whenIdle } from './util.js';
import { createStage } from './stage.js';
import { createTimeline } from './timeline.js';
import { createStateMachine } from './state.js';
import { createInput } from './input.js';
import { createDirector } from './director.js';
import { TRACKS, measureLayout, sectionFor } from './beats.js';
import { adventureWanted, applyAdventureClass, bindMotionToggle, reducedMotion } from './motion.js';

const SCENES = {
  hero: () => import('../scenes/hero.js'),
  caida: () => import('../scenes/caida.js'),
  nivel: () => import('../scenes/nivel.js'),
  liana: () => import('../scenes/liana.js'),
  'tesela-foto': () => import('../scenes/tesela-foto.js'),
  visor: () => import('../scenes/visor.js'),
  mosaico: () => import('../scenes/mosaico.js'),
  taller: () => import('../scenes/taller.js'),
  cierre: () => import('../scenes/cierre.js'),
  comparador: () => import('../scenes/comparador.js'),
  pantalla: () => import('../scenes/pantalla.js'),
};

const root = document.documentElement;

let webgl;
let probe = null; // { canvas, context } reused by the renderer: a single WebGL context
/** Can this browser create the WebGL2 context three.js needs? (no three.js needed) */
function webglAvailable() {
  if (webgl !== undefined) return webgl;
  try {
    const canvas = document.createElement('canvas');
    // Same attributes as src/core/renderer.js CONTEXT_ATTRIBUTES.
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power', depth: true, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
    webgl = Boolean(context);
    if (context) probe = { canvas, context };
  } catch {
    webgl = false;
  }
  return webgl;
}
if (document.querySelector('#umbral-mara') && document.querySelector('#proyeccion')) boot();

function boot() {
  root.dataset.app = 'loading';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const quality = createQuality();
  const stage = createStage(quality);
  const input = createInput();
  const states = createStateMachine();
  const timeline = createTimeline(TRACKS, measureLayout);

  let rendererPromise;
  const ctx = {
    three: null, // the three.js namespace, set once the renderer chunk loads
    renderer: null, // the single WebGLRenderer, created on first need
    scene: null, // reserved: shared three.Scene for the phase-2 continuous stage
    camera: null,
    director: null,
    mara: null, // src/mara createMara() lands here once the rig agent delivers it
    input,
    quality,
    get reducedMotion() { return reducedMotion(); },
    assets: {},
    stage,
    /** Resolve the shared renderer (null when WebGL is unavailable). */
    getRenderer() {
      // three.js (the largest chunk) is never requested before the first contentful
      // paint, nor at all when the browser has no WebGL (QA M7).
      if (!webglAvailable()) {
        fallBack('webgl-unavailable');
        return (rendererPromise ??= Promise.resolve(null));
      }
      rendererPromise ??= afterFirstPaint().then(() => Promise.all([import('three'), import('./renderer.js')])).then(([three, { createSharedRenderer }]) => {
        ctx.three = three;
        const renderer = createSharedRenderer({ onLost: () => fallBack('webgl-context-lost'), ...(probe ?? {}) });
        quality.probe(renderer?.getContext() ?? null);
        root.dataset.quality = quality.tier;
        if (!renderer || quality.tier === 'off') {
          fallBack('webgl-unavailable');
          return null;
        }
        ctx.renderer = renderer;
        return renderer;
      });
      return rendererPromise;
    },
  };
  const director = createDirector({ timeline, scenes: SCENES, ctx, states, quality });
  ctx.director = director;
  quality.onChange(tier => { root.dataset.quality = tier; director.invalidate(); });

  /** WebGL failed: still frames and full content, without changing the visitor's preference,
   *  and no toggle to switch an adventure that cannot run (QA M7). */
  function fallBack(reason) {
    root.dataset.app = reason;
    if (director.running) setAdventure(false, { persist: false });
    else applyAdventureClass(false);
    for (const button of document.querySelectorAll('.motion-toggle')) button.hidden = true;
    root.dataset.webgl = 'off';
  }

  function currentSection() {
    // At the very bottom the visitor is at the contact, whatever the layout.
    if (scrollY >= document.documentElement.scrollHeight - innerHeight - 4) return 'contacto';
    // The section under a line just below the header and the anchor padding
    // (what the visitor is reading, also right after an anchor jump).
    const line = (document.querySelector('.site-header')?.offsetHeight ?? 76) + 140;
    for (const section of document.querySelectorAll('main > section[id]')) {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= line && bottom > line) return section.id;
    }
    return 'inicio';
  }

  function setAdventure(on, { persist = true } = {}) {
    const keep = currentSection();
    const wasOn = director.running;
    if (!on && wasOn) director.stop();
    applyAdventureClass(on);
    if (on && !wasOn) {
      director.start();
      if (keep !== 'inicio') director.jumpTo(keep);
    } else if (!on && wasOn) {
      // A section that only exists with the adventure (pantalla) hands over to the next one.
      let target = document.getElementById(keep);
      while (target && !target.offsetHeight) target = target.nextElementSibling;
      const header = document.querySelector('.site-header')?.offsetHeight ?? 76;
      if (target) scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + scrollY - header), behavior: 'instant' });
    }
    root.dataset.app = on ? 'adventure' : persist ? 'still' : root.dataset.app;
  }
  bindMotionToggle(on => setAdventure(on));

  // In-page navigation goes straight to each section's resting state (jump=true)
  // instead of smooth-scrolling through every beat in between.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || !director.running) return;
    const id = decodeURIComponent(link.hash.slice(1));
    if (id === 'main') return;
    const section = sectionFor(id);
    if (!section) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState({ section }, '', link.hash);
    go(section, true, id);
  });
  addEventListener('popstate', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const section = sectionFor(id) ?? 'inicio';
    if (director.running) go(section, false, id);
    else document.getElementById(section)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  /** An inner anchor (e.g. #p-mara-vey, #comparador) lands on its own element;
   *  sections and the level's own anchors land on the beat's resting state. */
  const innerTarget = (id, section) => {
    if (!id || id === section || ['top', 'projects', 'umbral-mara'].includes(id)) return null;
    // A sticky element moves with the scroll: anchor to its static container.
    let el = document.getElementById(id);
    while (el && el.parentElement && getComputedStyle(el).position === 'sticky') el = el.parentElement;
    return el;
  };
  function go(section, focus = true, id = null) {
    director.jumpTo(section, innerTarget(id, section));
    if (!focus) return;
    const target = document.getElementById(section);
    const heading = target?.querySelector('h1, h2');
    const focusable = heading ?? target;
    if (!focusable) return;
    if (!focusable.hasAttribute('tabindex')) focusable.setAttribute('tabindex', '-1');
    focusable.focus({ preventScroll: true });
  }

  // The Tesela comparator is plain HTML + JS: mount it as it approaches, in both
  // modes (it decodes lazily once visible; the comparador scene can start it early).
  const comparatorHost = document.querySelector('#comparador');
  if (comparatorHost) {
    // Mount early (after load + idle) so the page layout is final long before the
    // visitor gets there; it only decodes once visible (lazy).
    whenIdle(2500).then(() => import('../scenes/shared/comparator.js')).then(({ mountTesela }) => mountTesela()).catch(() => {});
    const near = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      near.disconnect();
      import('../scenes/shared/comparator.js').then(({ mountTesela }) => mountTesela()).catch(error => console.warn('[tesela-compare]', error));
    }, { rootMargin: '150% 0px' });
    near.observe(comparatorHost);
  }

  // The level's "Tomar el control" works with or without the adventure.
  const startButton = document.querySelector('[data-demo-start]');
  startButton?.addEventListener('click', () => {
    import('../scenes/nivel.js').then(({ takeControl }) => takeControl(ctx));
  });
  if (startButton) startButton.hidden = false;
  // Tabbing to «Tomar el control» brings the level to its resting place, fully in
  // view under the header (QA: focus stop not covered), without moving focus.
  startButton?.addEventListener('focus', () => {
    if (!director.running) return;
    const stage = document.querySelector('[data-demo-stage]');
    const header = document.querySelector('.site-header').offsetHeight;
    if (Math.abs(stage.getBoundingClientRect().top - header) > 4) director.jumpTo('mara-vey');
  });

  // QA hook (read-only snapshot).
  Object.defineProperty(window, '__adventure', {
    value: Object.freeze({
      get state() { return states.current; },
      get scene() { return director.scene; },
      get tier() { return quality.tier; },
      get gpu() { return quality.gpu; },
      ranges: () => timeline.tracks.map(track => [track.id, ...timeline.range(track).map(Math.round)]),
    }),
  });

  // Chapter indicator (also navigation): which part of the story we are in.
  const chapters = document.querySelector('.chapters');
  const CHAPTER = state => (/^(hero|caida)/.test(state) ? 'inicio'
    : /^(nivel|liana)/.test(state) ? 'mara-vey'
    : /^(tesela|visor|mosaico|comparador|pantalla)/.test(state) ? 'tesela'
    : state === 'taller' ? 'experiencia' : 'contacto');
  document.addEventListener('adventure:state', ({ detail }) => {
    if (!chapters || !detail.state) return;
    const current = CHAPTER(detail.state);
    for (const link of chapters.querySelectorAll('a')) link.setAttribute('aria-current', String(link.dataset.chapter === current));
  });
  const syncChapters = () => { if (chapters) chapters.hidden = !root.classList.contains('adventure'); };
  new MutationObserver(syncChapters).observe(root, { attributes: true, attributeFilter: ['class'] });

  // Reduced motion / stored preference: no WebGL probe, no three.js, no models.
  const wanted = adventureWanted();
  const on = wanted && webglAvailable();
  applyAdventureClass(on);
  root.dataset.app = on ? 'adventure' : 'still';
  if (wanted && !on) fallBack('webgl-unavailable');
  syncChapters();
  if (!on) return;
  const hashId = decodeURIComponent(location.hash.slice(1));
  const deepLink = sectionFor(hashId);
  director.start();
  if (location.hash && deepLink && deepLink !== 'inicio') {
    director.jumpTo(deepLink, innerTarget(hashId, deepLink));
    // The browser scrolls to the fragment itself (with scroll-padding) once the
    // page has loaded: put the section back at its resting state afterwards.
    const settle = () => requestAnimationFrame(() => director.reanchor());
    if (document.readyState === 'complete') settle();
    else addEventListener('load', settle, { once: true });
    setTimeout(() => director.reanchor(), 600);
  }

}
