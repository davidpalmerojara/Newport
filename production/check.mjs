// Static checks: local links and anchors, one h1 per page, valid JSON-LD, CSS
// urls, the home page's section anchors, and that the committed adventure bundle
// (assets/app) is up to date with src/ (esbuild also validates every module).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { bundleOptions, entry } from './bundle-config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const pages = ['index.html', 'mara-vey.html', 'tesela.html', 'credits.html', 'privacy.html'];
let checked = 0;
const failures = [];
for (const page of pages) {
  const source = fs.readFileSync(path.join(root, page), 'utf8');
  for (const match of source.matchAll(/\b(?:href|src|data-src)="([^"#]+(?:#[^"]*)?)"/g)) {
    const link = match[1];
    if (/^(?:https?:|mailto:|data:|blob:)/.test(link)) continue;
    const [file, anchor] = link.split('?')[0].split('#');
    const target = path.resolve(root, file.replace(/^\//, ''));
    checked++;
    if (!fs.existsSync(target)) { failures.push(`${page}: missing ${link}`); continue; }
    if (anchor && file.endsWith('.html')) {
      const html = fs.readFileSync(target, 'utf8');
      if (!html.includes(`id="${anchor}"`)) failures.push(`${page}: missing anchor ${link}`);
    }
  }
  for (const match of source.matchAll(/href="#([^"]+)"/g)) if (!source.includes(`id="${match[1]}"`)) failures.push(`${page}: missing #${match[1]}`);
  if ((source.match(/<h1(?:\s|>)/g) || []).length !== 1) failures.push(`${page}: expected one h1`);
  for (const match of source.matchAll(/type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
}
for (const css of ['portfolio.css', 'cinema.css']) {
  for (const match of fs.readFileSync(path.join(root, css), 'utf8').matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) {
    if (!/^data:/.test(match[1]) && !fs.existsSync(path.join(root, match[1]))) failures.push(`${css} missing ${match[1]}`);
  }
}

// The adventure's sections and the anchors other pages link to.
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const id of ['inicio', 'mara-vey', 'proyeccion', 'tesela', 'experiencia', 'contacto', 'top', 'projects', 'experience', 'contact', 'stack', 'about', 'umbral-mara', 'p-tesela', 'p-mara-vey']) {
  if (!index.includes(`id="${id}"`)) failures.push(`index.html: missing id="${id}"`);
}

// The comparator's no-JS block on the home page must quote the same measured
// numbers as tesela.html (regenerated from the manifest by the Tesela tools).
const staticBlock = html => html.match(/<!-- tesela-compare:static -->([\s\S]*?)<!-- \/tesela-compare:static -->/)?.[1] ?? '';
const values = html => [...staticBlock(html).matchAll(/<data value="([^"]+)"/g)].map(m => m[1]).join(',');
const teselaPage = fs.readFileSync(path.join(root, 'tesela.html'), 'utf8');
if (values(index) !== values(teselaPage)) failures.push('index.html: the Tesela static block differs from tesela.html (copy it again)');
if (/data-demo[ >]|arch-photo\.tsl/.test(index)) failures.push('index.html: the old .image-lab demo is back');

// The committed bundle must match the sources.
const result = await build({ ...bundleOptions({ root, outdir: path.join(root, 'assets/app') }), write: false, logLevel: 'error' });
const [expected] = Object.entries(result.metafile.outputs).find(([, meta]) => meta.entryPoint === entry);
const linked = index.match(/<script type="module" src="([^"]+)"/)?.[1];
if (linked !== expected) failures.push(`index.html loads ${linked}, but src/ builds ${expected}: run npm run bundle`);
for (const file of Object.keys(result.metafile.outputs)) if (!fs.existsSync(path.join(root, file))) failures.push(`stale bundle: ${file} missing, run npm run bundle`);
const threeChunks = result.outputFiles.filter(f => f.text.includes('REVISION') && /"\d{3}"/.test(f.text) && f.text.includes('WebGLRenderer'));
if (threeChunks.length > 1) failures.push(`three.js is bundled ${threeChunks.length} times`);

if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`${pages.length} pages: ${checked} local resources and links checked; anchors, JSON-LD and the adventure bundle are valid.`);
