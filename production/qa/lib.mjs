// Shared helpers for the QA suite (npm run qa): a static server that behaves like the production host,
// headless Chromium on SwiftShader, screenshots, state waits and a small result recorder.
//
// The server serves dist/ by default (what ships), compresses text like Netlify does (so transfer sizes are
// realistic), applies the CSP and security headers of `_headers` (minus upgrade-insecure-requests, which would
// break plain-http localhost) and the clean URLs of `_redirects`.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('playwright-core'); } // devDependency fallback
export const { chromium, devices } = playwright;

export const repo = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
export const SHOTS = process.env.QA_SHOTS || '/tmp/claude-0/-home-user/8946d022-efb6-5bc6-b911-4e854715e542/scratchpad/qa-shots';
export const OUT = process.env.QA_OUT || path.join(repo, 'tmp', 'qa');
fs.mkdirSync(SHOTS, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wasm': 'application/wasm',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
  '.tsl': 'application/octet-stream', '.mp4': 'video/mp4', '.webm': 'video/webm', '.bin': 'application/octet-stream',
};
const COMPRESS = /^(text\/|application\/(json|javascript|xml|manifest\+json|wasm)|image\/svg|model\/gltf-binary)/;

function securityHeaders(root) {
  const file = path.join(root, '_headers');
  if (!fs.existsSync(file)) return {};
  const headers = {};
  let inAll = false;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (/^\S/.test(line)) { inAll = line.trim() === '/*'; continue; }
    const m = inAll && line.match(/^\s+([\w-]+):\s*(.+)$/);
    if (m) headers[m[1]] = m[2].replace(/;\s*upgrade-insecure-requests/, '');
  }
  return headers;
}

/** Static server. `root` defaults to dist/ (run `npm run build` first). Records every request it serves. */
export async function serve({ root = path.join(repo, 'dist'), csp = true } = {}) {
  const extra = csp ? securityHeaders(root) : {};
  const redirects = new Map();
  const red = path.join(root, '_redirects');
  if (fs.existsSync(red)) for (const line of fs.readFileSync(red, 'utf8').split('\n')) {
    const m = line.match(/^(\/\S+)\s+(\/\S+)\s+200/);
    if (m) redirects.set(m[1], m[2]);
  }
  const log = [];
  const server = http.createServer((req, res) => {
    let u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (redirects.has(u)) u = redirects.get(u);
    if (u.endsWith('/')) u += 'index.html';
    const f = path.join(root, u);
    const hidden = path.relative(root, f).split(path.sep).some(part => part.startsWith('.') || part === 'node_modules');
    if (!f.startsWith(root) || hidden || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
      log.push({ url: u, status: 404 });
      const nf = path.join(root, '404.html');
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
      res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'not found');
      return;
    }
    const type = TYPES[path.extname(f)] || 'application/octet-stream';
    const body = fs.readFileSync(f);
    const headers = { 'content-type': type, 'cache-control': 'no-store', ...(type.startsWith('text/html') ? extra : {}) };
    let out = body;
    if (COMPRESS.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      out = zlib.gzipSync(body, { level: 6 });
      headers['content-encoding'] = 'gzip';
    }
    headers['content-length'] = out.length;
    log.push({ url: u, status: 200, bytes: out.length, raw: body.length, type });
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : out);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  return { base, log, close: () => new Promise(r => server.close(r)), root };
}

export const GL_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
export const NO_GL_ARGS = ['--disable-webgl', '--disable-3d-apis'];

// Every context a suite opens is tracked, so a step that fails half-way never leaves a level or a scene running
// in the background (on SwiftShader it would starve the next step of CPU): recorder.step() closes them.
const liveContexts = new Set();
export async function launch({ webgl = true, args = [] } = {}) {
  const browser = await chromium.launch({ args: [...(webgl ? GL_ARGS : NO_GL_ARGS), '--enable-precise-memory-info', ...args] });
  const newContext = browser.newContext.bind(browser);
  browser.newContext = async (...a) => {
    const ctx = await newContext(...a);
    liveContexts.add(ctx);
    ctx.on('close', () => liveContexts.delete(ctx));
    return ctx;
  };
  return browser;
}
export async function closeContexts() {
  for (const ctx of [...liveContexts]) await ctx.close().catch(() => {});
  liveContexts.clear();
}

export const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
export const MOBILE = {
  viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true,
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
};

/** Attach error / 404 / CSP listeners to a page; returns the arrays (mutated live). */
export function watch(page) {
  const errors = [], notFound = [], csp = [], consoleWarnings = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('console', m => {
    const text = m.text();
    // CSP violations are reported on their own (one line each, deduplicated), not as page errors
    if (/Content Security Policy|Refused to/i.test(text)) { const short = text.replace(/\. Either the[\s\S]*$/, '').slice(0, 160); if (!csp.includes(short)) csp.push(short); return; }
    if (m.type() === 'error') errors.push(`console: ${text.slice(0, 300)}`);
    if (m.type() === 'warning') consoleWarnings.push(text.slice(0, 300));
  });
  page.on('response', r => { if (r.status() >= 400) notFound.push(`${r.status()} ${r.url()}`); });
  return { errors, notFound, csp, consoleWarnings };
}

export async function shot(page, name, opts = {}) {
  const file = path.join(SHOTS, `${name}.png`);
  await page.screenshot({ path: file, ...opts });
  return file;
}

/** Wait until <html data-adventure> equals one of `states` (string or array). */
export async function waitState(page, states, timeout = 60000) {
  const list = [].concat(states);
  await page.waitForFunction(s => s.includes(document.documentElement.dataset.adventure), list, { timeout });
  return page.evaluate(() => document.documentElement.dataset.adventure);
}

/** The director wakes up on scroll and eases toward it; wait until it settled on the real scrollY. */
export async function settle(page, ms = 400) {
  await page.waitForTimeout(ms);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
}

/** Track ranges of the timeline (window.__adventure.ranges()). */
export const ranges = page => page.evaluate(() => Object.fromEntries((window.__adventure?.ranges() ?? []).map(([id, a, b]) => [id, [a, b]])));

export const adv = page => page.evaluate(() => ({
  state: document.documentElement.dataset.adventure ?? null,
  app: document.documentElement.dataset.app ?? null,
  quality: document.documentElement.dataset.quality ?? null,
  scene: window.__adventure?.scene ?? null,
  y: Math.round(scrollY),
}));

/** Result recorder: every check is PASS / FAIL / WARN / INFO with detail; serialised to OUT/<suite>.json. */
export function recorder(suite) {
  const items = [];
  const add = (status, name, detail = '') => {
    items.push({ status, name, detail });
    const tag = { PASS: '  ok ', FAIL: 'FAIL ', WARN: 'warn ', INFO: 'info ' }[status];
    console.log(`${tag}[${suite}] ${name}${detail ? ` — ${typeof detail === 'string' ? detail : JSON.stringify(detail)}` : ''}`);
  };
  const r = {
    items,
    pass: (n, d) => add('PASS', n, d),
    fail: (n, d) => add('FAIL', n, d),
    warn: (n, d) => add('WARN', n, d),
    info: (n, d) => add('INFO', n, d),
    check: (cond, n, d) => add(cond ? 'PASS' : 'FAIL', n, d),
    soft: (cond, n, d) => add(cond ? 'PASS' : 'WARN', n, d),
    /** Run a block; an exception becomes a FAIL instead of aborting the suite. */
    async step(name, fn) {
      try { await fn(); } catch (error) { add('FAIL', name, String(error?.stack || error).split('\n').slice(0, 4).join(' | ')); }
      finally { await closeContexts(); }
    },
    save(extra = {}) {
      // partial runs (--only …) do not overwrite the full run's results
      const i = process.argv.indexOf('--only');
      const tag = i > 0 ? `.${process.argv[i + 1].replace(/[^\w,-]/g, '').replace(/,/g, '+')}` : '';
      const file = path.join(OUT, `${suite}${tag}.json`);
      fs.writeFileSync(file, JSON.stringify({ suite, date: new Date().toISOString(), items, ...extra }, null, 2));
      return file;
    },
  };
  return r;
}

/** Scroll in steps (like a wheel), letting the director follow each step. */
export async function scrollSteps(page, to, { step = 500, pause = 120, onStep } = {}) {
  let y = await page.evaluate(() => scrollY);
  const dir = Math.sign(to - y);
  while (dir && (dir > 0 ? y < to : y > to)) {
    y = dir > 0 ? Math.min(to, y + step) : Math.max(to, y - step);
    await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(pause);
    if (onStep) await onStep(y);
  }
}
