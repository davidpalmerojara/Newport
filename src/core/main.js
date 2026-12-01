/**
 * Entry point of the home page (bundled by production/bundle.mjs into
 * assets/app/). It builds ctx, the director and the timeline, owns the
 * «Ver sin animación» toggle and in-page navigation (menu, deep links, history).
 * The story is pre-rendered film (src/film, 2D canvas): no three.js and no WebGL
 * on the story path. Only «Jugar el nivel» loads the level (and three.js with it).
 */
import { whenIdle } from './util.js';
import { createTimeline } from './timeline.js';
import { createStateMachine } from './state.js';
import { createDirector } from './director.js';
import { TRACKS, level, measureLayout, sectionFor } from './beats.js';
import { adventureWanted, applyAdventureClass, bindMotionToggle, reducedMotion } from './motion.js';

const film = id => () => import('../film/scene.js').then(({ filmScene }) => ({ default: filmScene(id) }));
const SCENES = {
  shot1: film('shot1'),
  shot2: film('shot2'),
  shot3: film('shot3'),
  comparador: () => import('../scenes/comparador.js'),
};

const root = document.documentElement;

if (document.querySelector('#umbral-mara') && document.querySelector('#proyeccion [data-film-stage]')) boot();

function boot() {
  root.dataset.app = 'loading';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const states = createStateMachine();
  const timeline = createTimeline(TRACKS, measureLayout);
  const ctx = {
    director: null,
    get reducedMotion() { return reducedMotion(); },
    assets: {},
  };
  const director = createDirector({ timeline, scenes: SCENES, ctx, states });
  ctx.director = director;

  function currentSection() {
    // At the very bottom the visitor is at the contact, whatever the layout.
    if (scrollY >= document.documentElement.scrollHeight - innerHeight - 4) return 'contacto';
    // The section under a line just below the header and the anchor padding
    // (what the visitor is reading, also right after an anchor jump).
    const line = (document.querySelector('.site-header')?.offsetHeight ?? 76) + 140;
    for (const section of document.querySelectorAll('main section[id]')) {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= line && bottom > line) return section.id;
    }
    return 'inicio';
  }

  function setAdventure(on, { persist = true } = {}) {
    const keep = currentSection();
    const wasOn = director.running;
    if (!on && wasOn) {
      director.stop();
      // The film's copy fades are inline styles: the still page shows all its text.
      for (const el of document.querySelectorAll('[data-film-copy]')) {
        for (const property of ['opacity', 'translate', 'visibility', 'pointer-events']) el.style.removeProperty(property);
      }
    }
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
    if (!id || id === section || ['top', 'projects', 'umbral-mara', 'pantalla'].includes(id)) return null;
    // Inside a film panel (#experience, #stack, #about…): the section's own rest shows it.
    if (document.getElementById(id)?.closest('[data-film-copy]')) return null;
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

  // The paper panels of the last shot (experience, contact) fade with the film but stay in
  // the tab order: tabbing into one brings its section to rest, where it is fully shown.
  document.addEventListener('focusin', event => {
    if (!director.running) return;
    const panel = event.target.closest?.('[data-film-copy="exp"], [data-film-copy="contact"]');
    if (panel && Number(getComputedStyle(panel).opacity) < .99) director.jumpTo(panel.id);
  });

  // The footer overlaps the last shot's pinned frame (cinema.css): keep its height in a variable.
  const footer = document.querySelector('.footer');
  if (footer) {
    new ResizeObserver(() => root.style.setProperty('--footer-h', `${footer.offsetHeight}px`)).observe(footer);
  }

  // QA hook (read-only snapshot).
  Object.defineProperty(window, '__adventure', {
    value: Object.freeze({
      get state() { return states.current; },
      get scene() { return director.scene; },
      ranges: () => timeline.tracks.map(track => [track.id, ...timeline.range(track).map(Math.round)]),
      /** Film shots: { shot: { set, frame, plan } } once each has loaded. */
      films: () => Object.fromEntries(Object.entries(window.__films ?? {}).map(([id, f]) => [id, { set: f.set, frame: f.frame, drawn: Number(f.canvas.dataset.frame ?? -1), plan: f.plan }])),
    }),
  });

  // Chapter indicator (also navigation): which part of the story we are in.
  const chapters = document.querySelector('.chapters');
  const CHAPTER = state => (/^(hero|caida)/.test(state) ? 'inicio'
    : /^nivel/.test(state) ? 'mara-vey'
    : /^(liana|tesela|visor|mosaico|comparador)/.test(state) ? 'tesela'
    : /^(pantalla|taller$)/.test(state) ? 'experiencia' : 'contacto');
  document.addEventListener('adventure:state', ({ detail }) => {
    if (!chapters || !detail.state) return;
    const current = CHAPTER(detail.state);
    for (const link of chapters.querySelectorAll('a')) link.setAttribute('aria-current', String(link.dataset.chapter === current));
  });
  const syncChapters = () => { if (chapters) chapters.hidden = !root.classList.contains('adventure'); };
  new MutationObserver(syncChapters).observe(root, { attributes: true, attributeFilter: ['class'] });

  // Reduced motion, Save-Data or the stored preference: still frames and text,
  // no film frames at all. The film itself needs no WebGL.
  const on = adventureWanted() && 'IntersectionObserver' in window && 'ResizeObserver' in window;
  applyAdventureClass(on);
  root.dataset.app = on ? 'adventure' : 'still';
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
