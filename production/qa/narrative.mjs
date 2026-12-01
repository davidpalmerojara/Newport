// QA 2 — narrative / state: scroll-through down and up (desktop 1440×900, mobile 390×844 with touch), the state of
// every beat on <html data-adventure>; deep links (+ legacy anchors) land in their resting state; back / forward;
// resize mid-beat; hidden tab; reduced motion; the «Ver sin animación» toggle; no JS; WebGL disabled; no duplicated
// canvases / contexts / GPU objects after many back-and-forth trips (+ JS heap growth).
//
//   node production/qa/narrative.mjs [--only scroll,deeplinks,history,resize,hidden,reduced,toggle,nojs,nowebgl,leaks] [--mobile-only|--desktop-only]
import { serve, launch, DESKTOP, MOBILE, recorder, watch, shot, settle, adv, ranges, waitState } from './lib.mjs';

const r = recorder('narrative');
const srv = await serve();
const argv = process.argv;
const only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1].split(',') : null;
const want = name => !only || only.includes(name);
let browser = await launch({ args: ['--js-flags=--expose-gc'] });

// Counts WebGL contexts and live GPU objects (create − delete) from page start; records every state change.
const INIT = () => {
  window.__qa = { contexts: 0, states: [], live: { texture: 0, buffer: 0, program: 0, framebuffer: 0, renderbuffer: 0, vao: 0 } };
  const Q = window.__qa;
  const getContext = HTMLCanvasElement.prototype.getContext;
  const seen = new WeakSet();
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const c = getContext.call(this, type, ...rest);
    if (c && /webgl/.test(type) && !seen.has(c)) { seen.add(c); Q.contexts++; }
    return c;
  };
  for (const proto of [window.WebGLRenderingContext?.prototype, window.WebGL2RenderingContext?.prototype].filter(Boolean)) {
    for (const [create, del, key] of [['createTexture', 'deleteTexture', 'texture'], ['createBuffer', 'deleteBuffer', 'buffer'], ['createProgram', 'deleteProgram', 'program'], ['createFramebuffer', 'deleteFramebuffer', 'framebuffer'], ['createRenderbuffer', 'deleteRenderbuffer', 'renderbuffer'], ['createVertexArray', 'deleteVertexArray', 'vao']]) {
      const c = proto[create], d = proto[del];
      if (!c || !d) continue;
      proto[create] = function (...a) { Q.live[key]++; return c.apply(this, a); };
      proto[del] = function (o, ...a) { if (o) Q.live[key]--; return d.call(this, o, ...a); };
    }
  }
  document.addEventListener('adventure:state', e => Q.states.push([Math.round(performance.now()), e.detail.state, Math.round(scrollY)]));
};

async function open(ctxOpts = {}, url = '', { waitHero = true, init = true } = {}) {
  const ctx = await browser.newContext({ ...DESKTOP, ...ctxOpts });
  if (init) await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  page.setDefaultTimeout(120000);
  const w = watch(page);
  await page.goto(srv.base + url, { waitUntil: 'load' });
  if (waitHero && !url.includes('#')) await page.waitForSelector('#inicio .film-stage[data-film-ready]', { timeout: 120000 }).catch(() => r.warn('hero film never drew a frame', url));
  return { ctx, page, w };
}

const EXPECT = {
  hero: ['hero.intro', 'hero.explore'], caida: ['caida'],
  nivel: ['nivel.listo', 'nivel.jugando', 'nivel.pausa', 'nivel.ganado', 'nivel.saltado'], ficha: ['nivel.ficha'],
  liana: ['liana'], 'tesela-foto': ['tesela.llegada', 'tesela.foto'], visor: ['visor'], mosaico: ['mosaico'],
  comparador: ['comparador'], pantalla: ['pantalla'], taller: ['taller'], cierre: ['taller.cerrar', 'cierre'],
};
const ORDER = ['hero.intro', 'hero.explore', 'caida', 'nivel.listo', 'nivel.jugando', 'nivel.pausa', 'nivel.ganado', 'nivel.saltado', 'nivel.ficha', 'liana', 'tesela.llegada', 'tesela.foto', 'visor', 'mosaico', 'comparador', 'pantalla', 'taller', 'taller.cerrar', 'cierre'];
const rank = s => ORDER.indexOf(s);
const nivelStates = new Set(EXPECT.nivel);
const pauseGame = async page => {
  const s = await adv(page);
  if (s.state === 'nivel.jugando') {
    await page.evaluate(() => document.querySelector('[data-demo-stage]').__level?.pause?.());
    await settle(page, 300);
  }
};

// ---------------------------------------------------------------- scroll-through
async function scrollThrough(label, ctxOpts) {
  const { ctx, page, w } = await open(ctxOpts);
  const start = await adv(page);
  r.check(start.app === 'adventure' && EXPECT.hero.includes(start.state), `${label}: starts in the hero`, start);
  const tr = await ranges(page);
  r.info(`${label}: beat ranges (px)`, Object.entries(tr).map(([k, [a, b]]) => `${k} ${a}–${b === null || b > 1e9 ? '∞' : b}`).join(', '));
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const V = ctxOpts.viewport?.height ?? DESKTOP.viewport.height;
  // contiguity: a scroll position between two beats falls back to the FIRST track (hero) in timeline.locate()
  const list = Object.entries(tr);
  const gaps = [];
  for (let k = 1; k < list.length; k++) if (list[k][1][0] > list[k - 1][1][1]) gaps.push(`${list[k - 1][0]}→${list[k][0]}: ${list[k - 1][1][1]}–${list[k][1][0]} (${list[k][1][0] - list[k - 1][1][1]}px)`);
  r.check(gaps.length === 0, `${label}: beat ranges are contiguous (no scroll gap between beats)`, gaps.join(' ; '));
  // the page grows when the comparator mounts (ranges move): probe the gaps measured now, and again at the end
  const probeGaps = async when => {
    const fresh = Object.entries(await ranges(page));
    const out = [];
    for (let k = 1; k < fresh.length; k++) if (fresh[k][1][0] > fresh[k - 1][1][1]) out.push(`${fresh[k - 1][0]}→${fresh[k][0]}: ${fresh[k - 1][1][1]}–${fresh[k][1][0]} (${when})`);
    return out;
  };
  for (const g of await probeGaps('at load')) {
    const [a, b] = g.match(/(\d+)–(\d+)/).slice(1).map(Number);
    const y = Math.round((a + b) / 2);
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    const s = await waitState(page, ['__never__'], 4000).catch(async () => (await adv(page)));
    r.check(!/^hero/.test(s.state), `${label}: inside the gap ${g.split(':')[0]} (y=${y}) the story does not jump back to the hero`, `${s.state} / scene ${s.scene}`);
    await shot(page, `narr-${label}-gap-${g.split(':')[0].replace('→', '-')}`, { timeout: 120000 }).catch(() => {});
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await waitState(page, EXPECT.hero, 30000).catch(() => {});
  const tooShort = Object.entries(tr).filter(([id, [a, b]]) => Math.min(b, max) - a < V * 0.25 && id !== 'cierre');
  if (tooShort.length) r.warn(`${label}: beats shorter than a quarter screen of scroll (blink and you miss them)`, tooShort.map(([id, [a, b]]) => `${id} ${Math.min(b, max) - a}px`).join(', '));
  const downOk = [], downBad = [];
  let i = 0;
  for (const id of Object.keys(tr)) {
    // Late layout (the comparator mounting, fonts) moves the beats: read them now, not at load.
    const now = Object.fromEntries((await page.evaluate(() => window.__adventure.ranges())).map(([k, a1, b1]) => [k, [a1, b1 ?? Infinity]]));
    const maxNow = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const [a, b0] = now[id] ?? tr[id];
    const b = Math.min(b0, maxNow);
    const y = Math.round(a + (b - a) * 0.5);
    const cur = await page.evaluate(() => scrollY);
    // wheel-like steps (< 1.5 screens) so the director eases instead of jumping
    for (let s = cur; s < y; s = Math.min(y, s + V * 0.6)) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), s); await page.waitForTimeout(150); }
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    let state;
    try { state = await waitState(page, EXPECT[id], 45000); downOk.push(`${id}:${state}`); } catch { state = (await adv(page)).state; downBad.push(`${id} at y=${y}: got ${state}, want ${EXPECT[id].join('|')}`); }
    await settle(page, 600);
    await pauseGame(page);
    await shot(page, `narr-${label}-down-${String(++i).padStart(2, '0')}-${id}`, { timeout: 120000 }).catch(e => r.warn(`${label}: screenshot ${id} failed`, String(e).slice(0, 120)));
  }
  for (const g of await probeGaps('after the comparator mounted')) {
    const [a, b] = g.match(/(\d+)–(\d+)/).slice(1).map(Number);
    const y = Math.round((a + b) / 2);
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    await settle(page, 2500);
    const s = await adv(page);
    r.check(!/^hero/.test(s.state), `${label}: inside the gap ${g} (y=${y}) the story does not jump back to the hero`, `${s.state} / scene ${s.scene}`);
    await shot(page, `narr-${label}-gap-late`, { timeout: 120000 }).catch(() => {});
  }
  r.check(downBad.length === 0, `${label}: scroll down — each beat reaches its state`, downBad.length ? downBad.join(' ; ') : downOk.join(' → '));
  const trail = await page.evaluate(() => window.__qa.states.map(s => s[1]));
  const backwards = [];
  for (let k = 1; k < trail.length; k++) {
    const a = rank(trail[k - 1]), b = rank(trail[k]);
    const bothNivel = nivelStates.has(trail[k - 1]) && nivelStates.has(trail[k]);
    if (b < a && !bothNivel) backwards.push(`${trail[k - 1]}→${trail[k]}`);
  }
  r.check(backwards.length === 0, `${label}: scroll down never steps the story backwards`, backwards.join(', ') || trail.join(' → '));
  // up again
  const upBad = [];
  const ids = Object.keys(tr).reverse();
  for (const id of ids) {
    // Late layout (the comparator mounting, fonts) moves the beats: read them now, not at load.
    const now = Object.fromEntries((await page.evaluate(() => window.__adventure.ranges())).map(([k, a1, b1]) => [k, [a1, b1 ?? Infinity]]));
    const maxNow = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const [a, b0] = now[id] ?? tr[id];
    const b = Math.min(b0, maxNow);
    const y = Math.round(a + (b - a) * 0.5);
    const cur = await page.evaluate(() => scrollY);
    for (let s = cur; s > y; s = Math.max(y, s - V * 0.6)) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), s); await page.waitForTimeout(150); }
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    try { await waitState(page, EXPECT[id], 45000); } catch { upBad.push(`${id} at y=${y}: got ${(await adv(page)).state}`); }
    await pauseGame(page);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  try { await waitState(page, EXPECT.hero, 30000); } catch { upBad.push(`top: got ${(await adv(page)).state}`); }
  r.check(upBad.length === 0, `${label}: scroll up — each beat reaches its state again`, upBad.join(' ; '));
  await settle(page, 1500);
  await shot(page, `narr-${label}-up-hero-again`, { timeout: 120000 }).catch(() => {});
  const counts = await page.evaluate(() => ({ canvases: document.querySelectorAll('canvas').length, contexts: window.__qa.contexts }));
  r.check(counts.contexts === 0, `${label}: no WebGL context after a full round trip (the story is 2D film)`, counts);
  r.check(w.errors.length === 0, `${label}: no page errors`, w.errors.slice(0, 6).join(' | '));
  r.check(w.notFound.length === 0, `${label}: no 404s`, w.notFound.slice(0, 6).join(' | '));
  if (w.csp.length) r.fail(`${label}: CSP violations (production _headers)`, [...new Set(w.csp)].slice(0, 4).join(' | '));
  await ctx.close();
}
if (want('scroll')) {
  if (!argv.includes('--mobile-only')) await r.step('scroll-through desktop', () => scrollThrough('desktop', DESKTOP));
  if (!argv.includes('--desktop-only')) await r.step('scroll-through mobile', () => scrollThrough('mobile', MOBILE));
}

// ---------------------------------------------------------------- deep links
const LINKS = {
  '#inicio': EXPECT.hero, '#mara-vey': EXPECT.nivel, '#tesela': ['comparador'], '#experiencia': ['taller'], '#contacto': EXPECT.cierre,
  '#top': EXPECT.hero, '#projects': EXPECT.nivel, '#umbral-mara': EXPECT.nivel, '#p-mara-vey': EXPECT.ficha, // the Mara Vey card (its own beat)
   '#proyeccion': ['liana'], // the Tesela chapter starts with the liana (P05, film)
  '#p-tesela': ['comparador'], '#comparador': ['comparador'], '#pantalla': ['taller'], '#experience': ['taller'], '#stack': ['taller'], '#about': ['taller'], '#contact': EXPECT.cierre,
};
if (want('deeplinks')) await r.step('deep links', async () => {
  const bad = [], good = [];
  const ctx = await browser.newContext(DESKTOP);
  await ctx.addInitScript(INIT);
  for (const [hash, states] of Object.entries(LINKS)) {
    const page = await ctx.newPage();
    const w = watch(page);
    await page.goto(srv.base + hash, { waitUntil: 'load' });
    let state;
    try { state = await waitState(page, states, 60000); } catch { state = (await adv(page)).state; }
    await settle(page, 1200);
    const info = await page.evaluate(h => {
      const id = h.slice(1);
      // Inner anchors (#p-mara-vey, #comparador…) land on their own element: check its heading.
      const el = document.getElementById(id);
      const sec = el?.closest('section[id]') ?? el;
      const head = (el && el !== sec ? el.querySelector('h1, h2, h3') ?? el : null) ?? sec?.querySelector('h1, h2');
      const rect = (head ?? sec)?.getBoundingClientRect();
      return { y: Math.round(scrollY), headTop: rect ? Math.round(rect.top) : null, headVisible: rect ? rect.bottom > 0 && rect.top < innerHeight : false, state: document.documentElement.dataset.adventure };
    }, hash);
    await page.waitForTimeout(1200);
    const y2 = await page.evaluate(() => Math.round(scrollY));
    const ok = states.includes(info.state) && Math.abs(y2 - info.y) <= 2;
    (ok ? good : bad).push(`${hash} → ${info.state} y=${info.y}${y2 !== info.y ? `→${y2}` : ''} heading ${info.headVisible ? 'in view' : `NOT in view (top ${info.headTop})`}`);
    if (['#inicio', '#mara-vey', '#tesela', '#experiencia', '#contacto'].includes(hash)) {
      await pauseGame(page);
      await shot(page, `narr-deeplink-${hash.slice(1)}`, { timeout: 120000 }).catch(() => {});
      if (!info.headVisible && hash !== '#mara-vey') r.warn(`deep link ${hash}: the section heading is not in view at rest`, `heading top ${info.headTop}`);
    }
    if (w.errors.length) r.warn(`deep link ${hash}: errors`, w.errors.slice(0, 3).join(' | '));
    await page.close();
  }
  r.check(bad.length === 0, 'deep links land in their resting state and stay there', bad.length ? bad.join(' ; ') : `${good.length} links`);
  r.info('deep links', good.join(' ; '));
  await ctx.close();
});

// ---------------------------------------------------------------- history
if (want('history')) await r.step('menu navigation + back / forward', async () => {
  const { ctx, page, w } = await open(DESKTOP);
  const nav = async (href, states) => {
    await page.click(`#main-nav a[href="${href}"]`);
    const s = await waitState(page, states, 60000).catch(async () => (await adv(page)).state);
    const focus = await page.evaluate(() => `${document.activeElement.tagName}#${document.activeElement.id}`);
    return { s, hash: await page.evaluate(() => location.hash), focus };
  };
  const a = await nav('#tesela', ['comparador']);
  const b = await nav('#experiencia', ['taller']);
  const c = await nav('#contacto', EXPECT.cierre);
  r.check(a.s === 'comparador' && b.s === 'taller' && EXPECT.cierre.includes(c.s), 'menu links jump to the resting state', [a, b, c].map(x => `${x.hash}→${x.s} focus ${x.focus}`).join(' ; '));
  r.check(/^H2/.test(b.focus) && /^H2/.test(c.focus), 'menu navigation moves focus to the section heading', `${b.focus}, ${c.focus}`);
  await page.goBack();
  const back1 = await waitState(page, ['taller'], 60000).catch(async () => (await adv(page)).state);
  await page.goBack();
  const back2 = await waitState(page, ['comparador'], 60000).catch(async () => (await adv(page)).state);
  await page.goForward();
  const fwd = await waitState(page, ['taller'], 60000).catch(async () => (await adv(page)).state);
  r.check(back1 === 'taller' && back2 === 'comparador' && fwd === 'taller', 'back / back / forward restore taller / comparador / taller', `${back1}, ${back2}, ${fwd}`);
  await page.goBack(); await page.goBack();
  const home = await waitState(page, EXPECT.hero, 60000).catch(async () => (await adv(page)).state);
  r.check(EXPECT.hero.includes(home), 'back to the first entry returns to the hero', home);
  // footer «Volver arriba»
  await page.click('#main-nav a[href="#contacto"]');
  await waitState(page, EXPECT.cierre, 60000).catch(() => {});
  await page.click('footer a[href="#inicio"]');
  const top = await waitState(page, EXPECT.hero, 60000).catch(async () => (await adv(page)).state);
  r.check(EXPECT.hero.includes(top) && (await page.evaluate(() => scrollY)) < 5, '«Volver arriba» goes back to the hero', top);
  r.check(w.errors.length === 0, 'history: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

// ---------------------------------------------------------------- resize mid-beat
if (want('resize')) await r.step('resize mid-beat', async () => {
  const { ctx, page, w } = await open(DESKTOP, '#proyeccion');
  await waitState(page, EXPECT['tesela-foto'], 60000).catch(() => {});
  const tr = await ranges(page);
  const y = Math.round((tr.visor[0] + tr.visor[1]) / 2);
  // 1) the scrollbar / find-in-page kind of scroll (no wheel, key, touch or pointer event): is the deep-link anchor released?
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
  await waitState(page, ['visor'], 60000).catch(() => {});
  await page.setViewportSize({ width: 1440, height: 860 });
  await settle(page, 2500);
  const snapped = await adv(page);
  r.soft(snapped.state === 'visor', 'after a deep link, a scroll without wheel/key/touch (scrollbar drag, find-in-page) followed by a resize keeps the position', `${snapped.state}@${snapped.y} (anchor not released → snaps back to the deep-linked section)`);
  await page.setViewportSize(DESKTOP.viewport);
  // 2) a wheel scroll (releases the anchor) then resizes
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 40);
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
  await waitState(page, ['visor'], 60000).catch(() => {});
  const before = await adv(page);
  await page.setViewportSize({ width: 1024, height: 700 });
  await settle(page, 2500);
  const mid = await adv(page);
  const tr2 = await ranges(page);
  await shot(page, 'narr-resize-1024', { timeout: 120000 }).catch(() => {});
  await page.setViewportSize({ width: 390, height: 844 });
  await settle(page, 2500);
  const narrow = await adv(page);
  await shot(page, 'narr-resize-390', { timeout: 120000 }).catch(() => {});
  await page.setViewportSize(DESKTOP.viewport);
  await settle(page, 2500);
  const after = await adv(page);
  r.check(tr2.visor[0] !== tr.visor[0], 'timeline re-measured after resize', `visor ${tr.visor} → ${tr2.visor}`);
  const near = ['tesela.foto', 'visor', 'mosaico'];
  r.check([mid, narrow, after].every(s => near.includes(s.state)), 'resize keeps the story near the same beat', [before, mid, narrow, after].map(s => `${s.state}@${s.y}`).join(' → '));
  r.check(w.errors.length === 0, 'resize: no page errors', w.errors.slice(0, 4).join(' | '));
  const sizes = await page.evaluate(() => [...document.querySelectorAll('canvas')].map(c => `${c.className || c.parentElement.className}:${c.width}x${c.height}/${Math.round(c.getBoundingClientRect().width)}x${Math.round(c.getBoundingClientRect().height)}`));
  r.info('canvas sizes after resizing back', sizes.join(', '));
  await ctx.close();
});

// ---------------------------------------------------------------- hidden tab
if (want('hidden')) await r.step('tab hidden / visible', async () => {
  const { ctx, page } = await open(DESKTOP, '#mara-vey');
  const s0 = await waitState(page, ['nivel.jugando', 'nivel.listo'], 90000).catch(async () => (await adv(page)).state);
  const setHidden = h => page.evaluate(hidden => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (hidden ? 'hidden' : 'visible') });
    document.dispatchEvent(new Event('visibilitychange'));
  }, h);
  // «Jugar» downloads the short level then (src/game/mount.js): give it time on SwiftShader.
  if (s0 !== 'nivel.jugando') await page.click('[data-demo-start]').catch(() => {});
  await waitState(page, ['nivel.jugando'], 180000).catch(() => {});
  await setHidden(true);
  const sHidden = await waitState(page, ['nivel.pausa'], 20000).catch(async () => (await adv(page)).state);
  r.check(sHidden === 'nivel.pausa', 'hiding the tab pauses the game', sHidden);
  // the loop sleeps: count rAF callbacks that draw (frames of the shared renderer) over 2 s
  const frames = async () => page.evaluate(() => new Promise(res => {
    const R = (document.querySelector('[data-demo-stage]').__level?.game)?._debug?.R?.renderer;
    const f0 = R?.info.render.frame ?? 0;
    setTimeout(() => res((R?.info.render.frame ?? 0) - f0), 2000);
  }));
  const fh = await frames();
  r.check(fh === 0, 'no WebGL frames while the tab is hidden', `${fh} frames in 2 s`);
  await setHidden(false);
  await settle(page, 500);
  const sVis = await adv(page);
  r.check(sVis.state === 'nivel.pausa', 'visible again: the game stays paused until the player resumes', sVis.state);
  // hero: hidden → no frames; visible → frames again
  await page.click('#main-nav a[href="#inicio"]');
  await waitState(page, EXPECT.hero, 60000).catch(() => {});
  await settle(page, 1500);
  const heroFrames = await frames();
  await setHidden(true);
  const heroHidden = await frames();
  await setHidden(false);
  const heroBack = await frames();
  r.check(heroHidden === 0, 'hero: rendering stops while hidden', `visible ${heroFrames}, hidden ${heroHidden}, visible again ${heroBack} frames / 2 s`);
  if (heroFrames === 0 && heroBack === 0) r.info('hero renders on demand (0 frames while idle)');
  await ctx.close();
});

// ---------------------------------------------------------------- reduced motion
async function stillChecks(label, page) {
  const info = await page.evaluate(() => ({
    cls: document.documentElement.className, app: document.documentElement.dataset.app, adventure: document.documentElement.dataset.adventure ?? null,
    height: document.documentElement.scrollHeight, canvases: document.querySelectorAll('canvas').length,
    three: performance.getEntriesByType('resource').some(e => /chunk-SFDVSQPB|three/.test(e.name)),
    glb: performance.getEntriesByType('resource').filter(e => /\.glb/.test(e.name)).map(e => e.name.split('/').pop()),
    contexts: window.__qa?.contexts ?? null,
  }));
  r.info(`${label}: page`, info);
  // every poster in the page decodes once scrolled into view
  const posters = await page.evaluate(async () => {
    const out = [];
    for (const img of document.querySelectorAll('main img')) {
      img.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise(r => setTimeout(r, 250));
      if (!img.complete) await new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); setTimeout(r, 8000); });
      const rect = img.getBoundingClientRect();
      const cs = getComputedStyle(img);
      const hiddenBy = img.closest('[hidden]') || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 ? 'hidden' : '';
      out.push({ src: img.currentSrc.split('/').pop(), ok: img.naturalWidth > 0, shown: !hiddenBy && rect.width > 0 && rect.height > 0 });
    }
    scrollTo(0, 0);
    return out;
  });
  const broken = posters.filter(p => p.shown && !p.ok);
  r.check(broken.length === 0, `${label}: every image loads`, broken.map(p => p.src).join(', '));
  r.info(`${label}: images shown / hidden`, posters.map(p => `${p.src}${p.shown ? '' : ' (hidden)'}`).join(', '));
  return { ...info, posters };
}

if (want('reduced')) await r.step('reduced motion', async () => {
  for (const [label, opts] of [['reduced desktop', DESKTOP], ['reduced mobile', MOBILE]]) {
    const { ctx, page, w } = await open({ ...opts, reducedMotion: 'reduce' }, '', { waitHero: false });
    await settle(page, 2500);
    const info = await stillChecks(label, page);
    r.check(info.cls.includes('motion-paused') && !info.cls.includes('adventure') && info.app === 'still', `${label}: starts with the adventure off (still frames)`, `${info.cls} app=${info.app}`);
    r.check(!info.adventure, `${label}: no adventure state`, info.adventure);
    r.check(!info.three && info.glb.length === 0 && !info.contexts, `${label}: three.js / models / WebGL not loaded`, `three ${info.three}, glb ${info.glb}, contexts ${info.contexts}`);
    // full page screenshot (the still version)
    await shot(page, `narr-${label.replace(' ', '-')}-full`, { fullPage: true, timeout: 120000 }).catch(() => {});
    // nav still works (native anchors)
    await page.click('#main-nav a[href="#experiencia"]').catch(() => page.evaluate(() => { location.hash = '#experiencia'; }));
    await settle(page, 600);
    const top = await page.evaluate(() => Math.round(document.getElementById('experiencia').getBoundingClientRect().top));
    r.check(top >= 0 && top < 200, `${label}: menu anchors work (section at the top)`, `top ${top}`);
    r.check(w.errors.length === 0, `${label}: no errors`, w.errors.slice(0, 4).join(' | '));
    await ctx.close();
  }
});

// ---------------------------------------------------------------- «Ver sin animación»
if (want('toggle')) await r.step('«Ver sin animación» toggle', async () => {
  const { ctx, page, w } = await open(DESKTOP);
  const btn = page.locator('header .motion-toggle');
  r.check(await btn.isVisible(), 'toggle visible in the header');
  // go to #experiencia, switch off: content stays at the same section
  await page.click('#main-nav a[href="#experiencia"]');
  await waitState(page, ['taller'], 60000).catch(() => {});
  // (a DOM click: Playwright's click first scrolls the sticky header button into view, moving the page)
  await btn.evaluate(el => el.click());
  await settle(page, 800);
  const off = await page.evaluate(() => ({ cls: document.documentElement.className, app: document.documentElement.dataset.app, pressed: document.querySelector('header .motion-toggle').getAttribute('aria-pressed'), stored: localStorage.getItem('dp-motion'), state: document.documentElement.dataset.adventure ?? null, top: Math.round(document.getElementById('experiencia').getBoundingClientRect().top), label: document.querySelector('header .motion-toggle').innerText.trim() }));
  r.check(off.cls.includes('motion-paused') && off.app === 'still' && off.pressed === 'true' && off.stored === 'paused' && !off.state, 'switching off: still frames, aria-pressed, stored', off);
  r.check(off.top > -200 && off.top < 300, 'switching off keeps the visitor at the same section', `experiencia top ${off.top}`);
  await shot(page, 'narr-toggle-off-experiencia', { timeout: 120000 }).catch(() => {});
  await page.reload({ waitUntil: 'load' });
  await settle(page, 1500);
  const reloaded = await page.evaluate(() => ({ cls: document.documentElement.className, canvases: document.querySelectorAll('canvas').length }));
  r.check(reloaded.cls.includes('motion-paused'), 'the choice survives a reload', reloaded);
  await page.evaluate(() => document.getElementById('contacto').scrollIntoView({ block: 'start', behavior: 'instant' }));
  await settle(page, 400);
  // (a DOM click: Playwright's click first scrolls the sticky header button into view, moving the page)
  await btn.evaluate(el => el.click());
  const on = await waitState(page, EXPECT.cierre, 60000).catch(async () => (await adv(page)).state);
  r.check(EXPECT.cierre.includes(on), 'switching on at #contacto resumes the adventure at that section', on);
  const label = await btn.innerText();
  r.info('toggle label after switching on', label.trim());
  r.check(w.errors.length === 0, 'toggle: no errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

// ---------------------------------------------------------------- no JS
if (want('nojs')) await r.step('no JavaScript', async () => {
  const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(srv.base, { waitUntil: 'load' });
  const info = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    hiddenButtons: [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => b.innerText.trim()).filter(Boolean),
    textLen: document.querySelector('main').innerText.length,
  }));
  r.check(info.textLen > 1200, 'no JS: all the content is readable', `${info.textLen} chars, page ${info.height}px`);
  r.soft(info.hiddenButtons.length === 0, 'no JS: no dead buttons visible (they need JS)', info.hiddenButtons.join(', '));
  await shot(page, 'narr-nojs-full', { fullPage: true });
  await page.click('#main-nav a[href="#contacto"]');
  await page.waitForTimeout(1500); // (scroll-behavior: smooth)
  const top = await page.evaluate(() => Math.round(document.getElementById('contacto').getBoundingClientRect().top));
  r.check(top >= 0 && top < 450, 'no JS: anchors work natively (last section: as high as the page allows)', `top ${top}`);
  await ctx.close();
});

// ---------------------------------------------------------------- WebGL disabled
if (want('nowebgl')) await r.step('WebGL disabled', async () => {
  const nogl = await launch({ webgl: false });
  const ctx = await nogl.newContext(DESKTOP);
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const w = watch(page);
  await page.goto(srv.base, { waitUntil: 'load' });
  await page.waitForFunction(() => /webgl/.test(document.documentElement.dataset.app ?? ''), null, { timeout: 30000 }).catch(() => {});
  await settle(page, 1500);
  const info = await stillChecks('no WebGL', page);
  // The film is 2D (src/film): it plays without WebGL; three.js is never requested.
  const film = await page.evaluate(() => Boolean(document.querySelector('#inicio .film-stage[data-film-ready]')));
  r.check(info.cls.includes('adventure') && film, 'no WebGL: the film still plays (2D canvas)', `${info.cls}, film drawn ${film}`);
  r.check(!info.three, 'no WebGL: three.js is never downloaded', String(info.three));
  r.check(!(await page.evaluate(() => localStorage.getItem('dp-motion'))), 'no WebGL: the visitor preference is not overwritten');
  const buttons = await page.evaluate(() => ({ toggle: !document.querySelector('header .motion-toggle').hidden, start: !document.querySelector('[data-demo-start]').hidden, state: document.querySelector('[data-demo-stage]').dataset.state }));
  r.info('no WebGL: controls', buttons);
  if (buttons.toggle) {
    await page.click('header .motion-toggle');
    await settle(page, 1500);
    const after = await page.evaluate(() => ({ cls: document.documentElement.className, app: document.documentElement.dataset.app, state: document.documentElement.dataset.adventure ?? null }));
    r.soft(!after.cls.includes('adventure') || after.app === 'webgl-unavailable', 'no WebGL: «Ver con animación» does not leave a blank adventure', after);
  }
  await page.click('[data-demo-start]').catch(() => {});
  await settle(page, 2500);
  const stage = await page.evaluate(() => document.querySelector('[data-demo-stage]').dataset.state);
  r.check(stage === 'unavailable' || stage === 'idle', 'no WebGL: «Jugar el nivel» shows the full-game link instead of a broken level', `stage ${stage}`);
  await shot(page, 'narr-nowebgl-level', { timeout: 60000 }).catch(() => {});
  await shot(page, 'narr-nowebgl-full', { fullPage: true, timeout: 120000 }).catch(() => {});
  const unexpected = w.errors.filter(e => !/WebGL|webgl/.test(e));
  r.check(unexpected.length === 0, 'no WebGL: no unexpected errors', unexpected.slice(0, 4).join(' | '));
  r.check(w.notFound.length === 0, 'no WebGL: no 404s', w.notFound.join(' | '));
  await ctx.close();
  await nogl.close();
});

// ---------------------------------------------------------------- leaks
if (want('leaks')) await r.step('no duplicated scenes after many trips', async () => {
  const { ctx, page, w } = await open(DESKTOP);
  const snap = () => page.evaluate(() => {
    if (window.gc) window.gc();
    const R = (document.querySelector('[data-demo-stage]').__level?.game)?._debug?.R?.renderer;
    return {
      canvases: document.querySelectorAll('canvas').length, contexts: window.__qa.contexts, live: { ...window.__qa.live },
      heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
      info: R ? { geometries: R.info.memory.geometries, textures: R.info.memory.textures, programs: R.info.programs?.length } : null,
      mgRoots: document.querySelectorAll('.mg-root').length, styles: document.querySelectorAll('style').length,
    };
  });
  const hashes = ['#mara-vey', '#tesela', '#experiencia', '#contacto', '#inicio', '#mara-vey', '#contacto', '#tesela', '#inicio'];
  const tour = async () => {
    for (const h of hashes) {
      await page.click(`#main-nav a[href="${h}"]`);
      await page.waitForTimeout(1500);
      await pauseGame(page);
    }
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (let y = 0; y <= max; y += 700) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(120); }
    for (let y = max; y >= 0; y -= 700) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(120); }
    await pauseGame(page);
    await settle(page, 2500);
  };
  await tour();
  const a = await snap();
  for (let k = 0; k < 3; k++) await tour();
  const b = await snap();
  r.info('after 1 tour / after 4 tours', { a, b });
  r.check(b.canvases === a.canvases && b.contexts <= 1 && b.mgRoots <= 1, 'no duplicated canvases / contexts / level UIs', `canvases ${a.canvases}→${b.canvases}, contexts ${b.contexts}, .mg-root ${b.mgRoots}`);
  const grow = Object.fromEntries(Object.keys(b.live).map(k => [k, b.live[k] - a.live[k]]));
  const { vao, ...rest } = grow;
  r.check(Object.values(rest).every(v => v <= 4), 'live GPU textures / buffers / programs / framebuffers stable between tour 1 and tour 4', grow);
  r.soft(vao <= 4, 'vertex array objects stable between tour 1 and tour 4', `+${vao} VAOs over 3 tours`);
  if (a.heap != null) r.soft(b.heap - a.heap <= 30, 'JS heap growth over 3 more tours ≤ 30 MB (after gc)', `${a.heap} → ${b.heap} MB`);
  if (a.info && b.info) r.check(b.info.geometries - a.info.geometries <= 4 && b.info.textures - a.info.textures <= 4, 'renderer.info geometries / textures stable', `${JSON.stringify(a.info)} → ${JSON.stringify(b.info)}`);
  r.check(w.errors.length === 0, 'leaks: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

r.save();
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
