// Fast static regression checks (no browser): `node --test tests/` (npm run qa:static).
// Each test guards a bug class the browser QA found once (see docs/QA.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const walk = dir => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(e => {
  const rel = path.join(dir, e.name);
  return e.isDirectory() ? walk(rel) : [rel];
});
const index = read('index.html');
const headers = read('_headers');
const csp = headers.match(/Content-Security-Policy:\s*(.+)/)[1];

test('runtime code respects the production CSP (style-src without unsafe-inline)', () => {
  if (/style-src[^;]*'unsafe-inline'/.test(csp)) return;
  const offenders = [];
  for (const file of walk('src').filter(f => f.endsWith('.js') && !f.includes('bench'))) {
    const text = read(file);
    text.split('\n').forEach((line, i) => {
      if (/createElement\(\s*['"]style['"]\s*\)/.test(line)) offenders.push(`${file}:${i + 1} injects a <style> element`);
      if (/<[a-z][^>`]*\sstyle="/i.test(line)) offenders.push(`${file}:${i + 1} style="" attribute in markup`);
      if (/setAttribute\(\s*['"]style['"]/.test(line)) offenders.push(`${file}:${i + 1} setAttribute('style')`);
    });
  }
  assert.deepEqual(offenders, [], `blocked by CSP "style-src 'self'":\n${offenders.join('\n')}`);
});

test('every section the timeline names exists in index.html', () => {
  const beats = read('src/core/beats.js');
  const sections = [...beats.matchAll(/section:\s*'([\w-]+)'/g)].map(m => m[1]);
  assert.ok(sections.length >= 5);
  for (const id of sections) assert.ok(index.includes(`id="${id}"`), `#${id} missing`);
});

test('menu targets are timeline sections', () => {
  const beats = read('src/core/beats.js');
  const sections = new Set([...beats.matchAll(/section:\s*'([\w-]+)'/g)].map(m => m[1]));
  const nav = index.match(/<nav id="main-nav"[\s\S]*?<\/nav>/)[0];
  for (const [, id] of nav.matchAll(/href="#([\w-]+)"/g)) assert.ok(sections.has(id), `#${id} in the menu is not a resting section`);
});

test('hreflang in index.html matches the sitemap', () => {
  const sitemap = read('sitemap.xml');
  for (const [, lang, href] of index.matchAll(/<link rel="alternate" hreflang="([\w-]+)" href="([^"]+)"/g)) {
    assert.ok(sitemap.includes(`hreflang="${lang}" href="${href}"`), `${lang} ${href} not in sitemap.xml`);
  }
});

test('the entry bundle and its modulepreloads exist and stay small', () => {
  const entry = index.match(/<script type="module" src="([^"]+)"/)[1];
  const preloads = [...index.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map(m => m[1]);
  let gz = 0;
  for (const f of [entry, ...preloads]) {
    assert.ok(fs.existsSync(path.join(root, f)), `${f} missing`);
    gz += zlib.gzipSync(fs.readFileSync(path.join(root, f))).length;
  }
  assert.ok(gz <= 20 * 1024, `entry + modulepreloads = ${(gz / 1024).toFixed(1)} KB gzip (budget 20 KB)`);
});

test('the CV PDFs exist in both languages', () => {
  for (const f of ['output/pdf/david-palmero-jara-cv-es.pdf', 'output/pdf/david-palmero-jara-cv-en.pdf']) {
    assert.equal(fs.readFileSync(path.join(root, f)).subarray(0, 5).toString(), '%PDF-', f);
  }
});

test('professional facts are HTML on the home page', () => {
  const text = index.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const fact of ['Desarrollador web full stack', 'SYLTEC', '2025', '42 Madrid', 'CFGS Desarrollo de Aplicaciones Web', 'davidpalmerojara@gmail.com', 'LinkedIn', 'GitHub']) {
    assert.ok(text.includes(fact), fact);
  }
  assert.ok(!/\bPaxl\b|\bPicklet\b/.test(text), 'Paxl / Picklet on the home page');
});
