// QA 1 — build health: bundle is a no-op on a clean tree, check / lint / test / build pass, dist/ is sane
// (no sources, sizes per folder) and every link in dist resolves inside dist.
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { repo, recorder } from './lib.mjs';

const r = recorder('build');
const run = (script, timeout = 600000) => {
  const t = Date.now();
  const res = spawnSync('npm', ['run', script, '--silent'], { cwd: repo, encoding: 'utf8', timeout });
  return { ok: res.status === 0, ms: Date.now() - t, out: `${res.stdout}\n${res.stderr}`.trim() };
};
const git = cmd => execSync(`git ${cmd}`, { cwd: repo, encoding: 'utf8' }).trim();

// bundle must be a no-op (assets/app and index.html are committed)
const before = git('status --porcelain -- assets/app index.html');
const bundle = run('bundle');
const after = git('status --porcelain -- assets/app index.html');
r.check(bundle.ok && before === after, 'npm run bundle is a no-op on the committed tree', after ? `changed:\n${after}` : `${bundle.ms} ms`);

for (const script of ['check', 'lint', 'test']) {
  const res = run(script);
  r.check(res.ok, `npm run ${script}`, res.ok ? `${res.ms} ms — ${res.out.split('\n').pop().slice(0, 160)}` : res.out.slice(-1500));
}
const build = run('build');
r.check(build.ok, 'npm run build', build.out.split('\n').pop());
const missingMsg = build.out.match(/(\d+) referenced files not found/);
if (missingMsg) r.warn('build: referenced files not found', `${missingMsg[1]} (see dist link check below)`);

// ---------------------------------------------------------------- dist sanity
const dist = path.join(repo, 'dist');
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
  const full = path.join(dir, e.name);
  return e.isDirectory() ? walk(full) : [full];
});
const files = walk(dist).map(f => path.relative(dist, f));
const forbidden = files.filter(f => /^(src|production|cv|tests|docs|node_modules|tmp|\.research)\//.test(f) || /\.(blend|blend1|py|mjs|md|map)$/.test(f) || f.split('/').some(p => p.startsWith('.')));
r.check(forbidden.length === 0, 'dist ships no sources (src/, production/, cv/, .blend, .py, .mjs, .md, dotfiles)', forbidden.slice(0, 20).join(', '));

const sizes = {};
for (const f of files) {
  const parts = f.split('/');
  const key = parts[0] === 'assets' ? parts.slice(0, 2).join('/') : (parts.length > 1 ? parts[0] : '(root)');
  sizes[key] = (sizes[key] ?? 0) + fs.statSync(path.join(dist, f)).size;
}
const total = Object.values(sizes).reduce((a, b) => a + b, 0);
r.info('dist size per folder (MB)', Object.fromEntries(Object.entries(sizes).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, +(v / 1048576).toFixed(2)])));
r.info('dist total', `${(total / 1048576).toFixed(1)} MB, ${files.length} files`);

// ---------------------------------------------------------------- links in dist
// HTML: href/src/srcset/poster/data-src/content(og:image) ; CSS: url() ; JS/JSON: literal "assets/…" paths.
const refs = new Map(); // target -> Set(from)
const add = (from, url) => {
  if (!url || /^(https?:|mailto:|tel:|data:|blob:|javascript:|#)/.test(url)) return;
  let clean = url.split('#')[0].split('?')[0];
  if (!clean) return;
  const target = clean.startsWith('/') ? clean.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(from), clean));
  if (!refs.has(target)) refs.set(target, new Set());
  refs.get(target).add(from);
};
const redirects = new Set(fs.readFileSync(path.join(dist, '_redirects'), 'utf8').split('\n').map(l => l.split(/\s+/)[0].slice(1)).filter(Boolean));
for (const f of files) {
  const text = /\.(html|css|js|json|webmanifest|txt|xml)$/.test(f) ? fs.readFileSync(path.join(dist, f), 'utf8') : null;
  if (!text) continue;
  if (f.endsWith('.html')) {
    for (const m of text.matchAll(/\b(?:href|src|poster|data-src|data-manifest)="([^"]+)"/g)) add(f, m[1]);
    for (const m of text.matchAll(/\bsrcset="([^"]+)"/g)) for (const c of m[1].split(',')) add(f, c.trim().split(/\s+/)[0]);
    for (const m of text.matchAll(/<meta[^>]+content="https:\/\/davidpalmero\.dev\/([^"]+)"/g)) if (/\.\w+$/.test(m[1])) add(f, `/${m[1]}`);
  } else if (f.endsWith('.css')) {
    for (const m of text.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) add(f, m[1]);
  } else if (f.endsWith('.webmanifest')) {
    for (const m of text.matchAll(/"src":\s*"([^"]+)"/g)) add(f, m[1]);
  }
  if (/\.(js|json)$/.test(f) || f.endsWith('.html')) {
    // Literal site paths in code (relative to the page, i.e. the site root, as siteUrl() resolves them).
    for (const m of text.matchAll(/["'`](?:\.\/|\/)?(assets\/[\w./-]+\.(?:webp|png|jpg|svg|glb|json|wasm|tsl|js|css|woff2|pdf|mp4|webm|bin))["'`]/g)) {
      if (!f.startsWith('assets/tesela-compare/') && !f.startsWith('assets/game/')) add('index.html', `/${m[1]}`);
    }
  }
}
const missing = [];
for (const [target, from] of refs) {
  if (target === '' || target.endsWith('/')) continue;
  const exists = fs.existsSync(path.join(dist, target)) || redirects.has(target) || fs.existsSync(path.join(dist, `${target}.html`));
  if (!exists) missing.push(`${target} (from ${[...from].slice(0, 3).join(', ')})`);
}
r.check(missing.length === 0, 'every local link / asset path in dist resolves inside dist', missing.length ? missing.join(' ; ') : `${refs.size} targets`);

// assets that nothing in the shipped text references (candidates for dead weight); folders the runtime builds
// paths for (game, app, tesela-compare) are excluded.
// (assets/projects and assets/tesela belong to the old paxl / picklet pages, whose script builds the paths)
// (film frames: src/film/player.js builds their URLs from shotN.json)
const runtime = /^assets\/(app|game|tesela-compare|fonts|licenses|mara|models|projects|tesela|posters\/shot\d+\/(?:frames-[\w]+\/|shot\d+\.json$))/;
const unref = files.filter(f => f.startsWith('assets/') && !runtime.test(f) && !refs.has(f));
const unrefBytes = unref.reduce((a, f) => a + fs.statSync(path.join(dist, f)).size, 0);
if (unref.length) r.warn('dist assets not referenced by any shipped page/style/script', `${unref.length} files, ${(unrefBytes / 1048576).toFixed(2)} MB: ${unref.slice(0, 25).join(', ')}${unref.length > 25 ? ' …' : ''}`);

// CV PDFs
for (const pdf of ['output/pdf/david-palmero-jara-cv-es.pdf', 'output/pdf/david-palmero-jara-cv-en.pdf']) {
  const p = path.join(dist, pdf);
  const ok = fs.existsSync(p) && fs.readFileSync(p).subarray(0, 5).toString() === '%PDF-';
  r.check(ok, `CV ships: ${pdf}`, ok ? `${(fs.statSync(p).size / 1024).toFixed(0)} KB` : 'missing or not a PDF');
}

const file = r.save({ sizes, total, missing, unreferenced: unref });
console.log(`build: results in ${file}`);
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
