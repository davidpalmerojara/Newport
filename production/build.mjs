// Builds dist/: an explicit allowlist of public pages plus ONLY the assets they
// use. Sources (src/, production/, cv/, Blender files, node_modules) never ship.
// Run `node production/bundle.mjs` first (npm run build does both).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const out = path.join(root, 'dist');
const exists = file => fs.access(path.join(root, file)).then(() => true, () => false);

// Public pages. paxl and picklet are older pages that keep their public URLs
// (_redirects); they are not linked from the home page or the sitemap.
const pages = ['index.html', 'mara-vey.html', 'tesela.html', 'credits.html', 'privacy.html', '404.html', 'paxl.html', 'picklet.html'];
const rootFiles = [
  ...pages, 'portfolio.css', 'portfolio.js', 'cinema.css', 'styles.css', 'script.js', 'legal.js',
  '_headers', '_redirects', 'robots.txt', 'sitemap.xml', 'llms.txt', 'site.webmanifest',
  'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
];
// Folders loaded at runtime by URLs the scanner cannot see (built names,
// template strings, the prebuilt level and its models, the comparator's worker
// and wasm). assets/tesela is the old decoder that paxl/picklet still use
// through script.js; the home page no longer loads it.
const runtimeDirs = ['assets/app', 'assets/game', 'assets/mara', 'assets/posters', 'assets/tesela', 'assets/fonts', 'assets/licenses', 'assets/tesela-compare', 'assets/models'];
const runtimeFiles = [
  'assets/plates/mara-ruins.glb', 'assets/plates/mara-character.glb',
  ...['mara-night', 'mara-tesela', 'mara-stairs', 'tesela-plate'].flatMap(n => [`assets/plates/${n}-720.webp`, `assets/plates/${n}-1440.webp`]),
  'output/pdf/david-palmero-jara-cv-es.pdf', 'output/pdf/david-palmero-jara-cv-en.pdf',
];

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });
const shipped = new Set();
async function ship(file) {
  if (shipped.has(file) || !(await exists(file))) return false;
  shipped.add(file);
  await fs.mkdir(path.dirname(path.join(out, file)), { recursive: true });
  await fs.cp(path.join(root, file), path.join(out, file), { recursive: true });
  return true;
}

const textFiles = [];
for (const file of rootFiles) if (await ship(file)) textFiles.push(file);
for (const dir of runtimeDirs) await ship(dir);
for (const file of runtimeFiles) await ship(file);

// Every literal asset path in the shipped pages, styles and scripts (srcset
// candidates included). Tesela images fall back to a .webp of the same name.
const referenced = new Set();
for (const file of textFiles.filter(f => /\.(html|css|js|txt|webmanifest)$/.test(f))) {
  const text = await fs.readFile(path.join(root, file), 'utf8');
  for (const [match] of text.matchAll(/assets\/[\w./-]+\.\w+/g)) {
    referenced.add(match);
    if (match.endsWith('.tsl')) referenced.add(match.replace(/\.tsl$/, '.webp'));
  }
}
let missing = 0;
for (const file of referenced) if (!(await ship(file)) && !shipped.has(file)) missing++;

const forbidden = ['src', 'production', 'cv', 'node_modules', 'tests', 'docs', '.research', 'tmp'];
const entries = await fs.readdir(out);
if (entries.some(entry => entry.startsWith('.') || forbidden.includes(entry))) throw new Error('Unexpected private source in dist');

async function size(dir) {
  let total = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    total += entry.isDirectory() ? await size(full) : (await fs.stat(full)).size;
  }
  return total;
}
const bytes = await size(out);
console.log(`Built static site in ${out}: ${(bytes / 1048576).toFixed(1)} MB, ${shipped.size} entries${missing ? `, ${missing} referenced files not found (external or optional)` : ''}. No deployment performed.`);
