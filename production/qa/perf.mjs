// QA 6 — performance per page load: FCP, LCP, CLS, long tasks (TBT-ish), bytes before FCP, bytes before the hero is
// live, total bytes after scrolling the whole story; JS per chunk (gzip). Desktop (no throttling) and mobile
// (390×844, CPU 4×, «Fast 3G» through CDP). Budgets: FCP ≤ 1.8 s (Fast 3G mobile), CLS ≤ 0.05, JS before FCP ≤ 50 KB
// gzip, full-scroll transfer ≤ 12 MB.
//
// Caveat: Chromium here renders with SwiftShader (no GPU). Per-frame GPU cost and real frame rates cannot be measured;
// main-thread long tasks include software rasterisation and WebGL, so TBT is pessimistic for the 3D parts.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { serve, launch, DESKTOP, MOBILE, recorder, repo, settle } from './lib.mjs';

const r = recorder('perf');
const BUDGET = { fcpMobile: 1800, cls: 0.05, jsBeforeFcp: 50 * 1024, fullScroll: 12 * 1024 * 1024 };
const FAST3G = { offline: false, latency: 562.5, downloadThroughput: 180000, uploadThroughput: 84375 };
const srv = await serve();
const browser = await launch();
const results = {};

// JS chunks (gzip) from the committed bundle
const app = path.join(srv.root, 'assets/app');
const chunks = [];
for (const dir of [app, path.join(app, 'chunks')]) for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.js')) continue;
  const buf = fs.readFileSync(path.join(dir, f));
  chunks.push({ file: path.relative(srv.root, path.join(dir, f)), raw: buf.length, gzip: zlib.gzipSync(buf, { level: 9 }).length, three: buf.includes('WebGLRenderer') });
}
chunks.sort((a, b) => b.gzip - a.gzip);
r.info('JS chunks (KB gzip)', chunks.map(c => `${c.file.replace('assets/app/', '')}${c.three ? ' [three]' : ''}: ${(c.gzip / 1024).toFixed(1)}`).join(' | '));
r.info('JS total (all chunks)', `${(chunks.reduce((a, c) => a + c.raw, 0) / 1024).toFixed(0)} KB raw, ${(chunks.reduce((a, c) => a + c.gzip, 0) / 1024).toFixed(0)} KB gzip`);

const INIT = () => {
  window.__perf = { lcp: 0, lcpEl: null, cls: 0, clsMax: 0, shifts: [], longtasks: [], heroLive: null, fcp: null };
  try { performance.setResourceTimingBufferSize(2000); } catch { /* */ }
  const P = window.__perf;
  new PerformanceObserver(l => { for (const e of l.getEntries()) { P.lcp = e.startTime; P.lcpEl = e.element ? `${e.element.tagName}.${e.element.className} ${e.url?.split('/').pop() ?? ''}` : e.url; } }).observe({ type: 'largest-contentful-paint', buffered: true });
  let win = 0, winStart = 0, last = 0;
  new PerformanceObserver(l => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue;
      P.cls += e.value;
      if (e.startTime - last > 1000 || e.startTime - winStart > 5000) { win = 0; winStart = e.startTime; }
      win += e.value; last = e.startTime;
      P.clsMax = Math.max(P.clsMax, win);
      P.shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), src: (e.sources || []).slice(0, 3).map(s => s.node ? `${s.node.nodeName}.${s.node.className || ''}#${s.node.id || ''}` : '?') });
    }
  }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver(l => { for (const e of l.getEntries()) P.longtasks.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true });
  new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') P.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
  const mo = new MutationObserver(() => {
    if (!P.heroLive && document.querySelector('.hero-art[data-rendering]')) { P.heroLive = performance.now(); mo.disconnect(); }
  });
  document.addEventListener('DOMContentLoaded', () => mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-rendering'] }));
};

async function measure(label, ctxOpts, { throttle }) {
  const ctx = await browser.newContext(ctxOpts);
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  if (throttle) {
    await cdp.send('Network.emulateNetworkConditions', FAST3G);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  const logStart = srv.log.length;
  const t0 = Date.now();
  await page.goto(srv.base, { waitUntil: 'load', timeout: 300000 });
  const loadMs = Date.now() - t0;
  await page.waitForFunction(() => window.__perf.heroLive, null, { timeout: throttle ? 400000 : 120000 }).catch(() => {});
  await page.waitForTimeout(throttle ? 5000 : 2000);
  const early = await page.evaluate(() => {
    const P = window.__perf;
    const res = performance.getEntriesByType('resource');
    const nav = performance.getEntriesByType('navigation')[0];
    const sum = (until, filter = () => true) => (nav.transferSize || 0) + res.filter(e => e.responseEnd <= until && filter(e)).reduce((a, e) => a + (e.transferSize || 0), 0);
    const isJs = e => /\.m?js(\?|$)/.test(e.name);
    const list = until => res.filter(e => e.responseEnd <= until).map(e => `${e.name.replace(location.origin + '/', '')} ${(e.transferSize / 1024).toFixed(1)}K`);
    return {
      fcp: P.fcp, lcp: P.lcp, lcpEl: P.lcpEl, heroLive: P.heroLive,
      bytesBeforeFcp: sum(P.fcp), jsBeforeFcp: sum(P.fcp, isJs) - (nav.transferSize || 0), listBeforeFcp: list(P.fcp),
      bytesBeforeHero: P.heroLive ? sum(P.heroLive) : null, listBeforeHero: P.heroLive ? list(P.heroLive) : [],
      domContentLoaded: nav.domContentLoadedEventEnd, load: nav.loadEventEnd,
    };
  });
  // full scroll: step through the story to the bottom, let every beat load, then wait for the network to settle
  const ranges = await page.evaluate(() => (window.__adventure?.ranges() ?? []));
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  // Do not start the game: past the level's band the story continues (the level pauses itself).
  for (let y = 0; y <= max; y += Math.round((ctxOpts.viewport.height) * 0.8)) {
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(throttle ? 900 : 350);
  }
  // dwell in the middle of every beat (lazy loads, the comparator's decode) — bottom-up so the game never starts
  for (const [id, a, b] of [...ranges].reverse()) {
    const y = Math.round((a + Math.min(b, max)) / 2);
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout((throttle ? 2500 : 1200) * (id === 'comparador' ? 4 : 1));
  }
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), max);
  // wait until no request was served for 4 s (or 3 min)
  let lastLen = -1, quiet = 0;
  for (let i = 0; i < 180 && quiet < 4; i++) { await page.waitForTimeout(1000); if (srv.log.length === lastLen) quiet++; else { quiet = 0; lastLen = srv.log.length; } }
  const late = await page.evaluate(() => ({ cls: window.__perf.cls, clsMax: window.__perf.clsMax, shifts: window.__perf.shifts, longtasks: window.__perf.longtasks }));
  const served = srv.log.slice(logStart).filter(l => l.status === 200);
  const total = served.reduce((a, l) => a + l.bytes, 0);
  const byType = {};
  for (const l of served) { const k = l.url.split('.').pop(); byType[k] = (byType[k] ?? 0) + l.bytes; }
  const biggest = [...served].sort((a, b) => b.bytes - a.bytes).slice(0, 10).map(l => `${l.url} ${(l.bytes / 1024).toFixed(0)}K`);
  const dupes = Object.entries(served.reduce((m, l) => { m[l.url] = (m[l.url] ?? 0) + 1; return m; }, {})).filter(([, n]) => n > 1);
  // TBT-ish: long tasks between FCP and FCP + 10 s
  const tbt = late.longtasks.filter(([t]) => t >= early.fcp && t <= early.fcp + 10000).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
  const longest = late.longtasks.reduce((a, [, d]) => Math.max(a, d), 0);
  const m = { label, loadMs, ...early, cls: late.cls, clsMax: late.clsMax, shifts: late.shifts.slice(0, 12), tbt, longest, longtaskCount: late.longtasks.length, total, byType, biggest, requests: served.length, dupes, ranges };
  results[label] = m;
  const kb = b => `${(b / 1024).toFixed(0)} KB`;
  r.info(`${label}: FCP / LCP / hero live`, `FCP ${early.fcp?.toFixed(0)} ms, LCP ${early.lcp?.toFixed(0)} ms (${early.lcpEl}), hero live ${early.heroLive?.toFixed(0) ?? 'never'} ms, DCL ${early.domContentLoaded?.toFixed(0)} ms, load ${early.load?.toFixed(0)} ms`);
  r.info(`${label}: bytes`, `before FCP ${kb(early.bytesBeforeFcp)} (JS ${kb(early.jsBeforeFcp)}), before hero live ${early.bytesBeforeHero == null ? '—' : kb(early.bytesBeforeHero)}, full scroll ${(total / 1048576).toFixed(2)} MB in ${served.length} requests`);
  r.info(`${label}: requests before FCP`, early.listBeforeFcp.join(', '));
  r.info(`${label}: biggest transfers`, biggest.join(', '));
  r.info(`${label}: transfer by type (KB)`, Object.fromEntries(Object.entries(byType).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, Math.round(v / 1024)])));
  if (dupes.length) r.warn(`${label}: files requested more than once`, dupes.map(([u, n]) => `${u} ×${n}`).join(', '));
  r.info(`${label}: long tasks`, `${late.longtasks.length} total, longest ${longest} ms, TBT(FCP..+10 s) ${tbt} ms (SwiftShader: pessimistic)`);
  r.check(late.clsMax <= BUDGET.cls, `${label}: CLS ≤ ${BUDGET.cls}`, `max session ${late.clsMax.toFixed(3)} (sum ${late.cls.toFixed(3)}); ${late.shifts.slice(0, 5).map(s => `${s.v}@${s.t}ms ${s.src.join('+')}`).join(' ; ')}`);
  r.check(early.jsBeforeFcp <= BUDGET.jsBeforeFcp, `${label}: JS before FCP ≤ 50 KB gzip`, kb(early.jsBeforeFcp));
  r.check(total <= BUDGET.fullScroll, `${label}: full-scroll transfer ≤ 12 MB`, `${(total / 1048576).toFixed(2)} MB`);
  if (throttle) r.check(early.fcp <= BUDGET.fcpMobile, `${label}: FCP ≤ 1.8 s on Fast 3G + 4× CPU`, `${early.fcp?.toFixed(0)} ms`);
  await ctx.close();
  return m;
}

const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
if (!only || only === 'desktop') await r.step('desktop', () => measure('desktop 1440', DESKTOP, { throttle: false }));
if (!only || only === 'mobile') await r.step('mobile', () => measure('mobile 390 Fast3G CPU4x', MOBILE, { throttle: true }));
r.info('per-frame cost', 'not measurable here: no GPU (SwiftShader). Measure on real devices (Chrome DevTools Performance, GPU track).');
r.save({ results, chunks });
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
