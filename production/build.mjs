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
const runtimeDirs = ['assets/app', 'assets/game', 'assets/mara', 'assets/tesela', 'assets/fonts', 'assets/licenses', 'assets/tesela-compare'];
const runtimeFiles = [
  'output/pdf/david-palmero-jara-cv-es.pdf', 'output/pdf/david-palmero-jara-cv-en.pdf',
];
// Film shots (src/film): each assets/posters/shotN/ ships its shotN.json and the
// frame sets it lists, never the MP4s. The 480×270 animatic (anim / animm) ships
// only while a shot has nothing else (shot 3 until its finals land).
async function filmFiles() {
  const base = 'assets/posters';
  const files = [];
  for (const shot of await fs.readdir(path.join(root, base)).catch(() => [])) {
    if (!/^shot\d+$/.test(shot)) continue;
    const manifest = JSON.parse(await fs.readFile(path.join(root, base, shot, `${shot}.json`), 'utf8'));
    const sets = Object.keys(manifest.sets ?? {});
    const finals = sets.filter(id => !/^anim/.test(id));
    files.push(`${base}/${shot}/${shot}.json`);
    for (const id of finals.length ? finals : sets) files.push(`${base}/${shot}/frames-${id}`);
  }
  return files;
}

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
for (const file of [...runtimeFiles, ...await filmFiles()]) await ship(file);

// Every literal asset path in the shipped pages, styles and scripts (srcset
// candidates included). Tesela images fall back to a .webp of the same name.
// (CSS comments are skipped; the .webp beside a .tsl is optional, so it never counts as missing.)
const referenced = new Set();
const optional = new Set();
for (const file of textFiles.filter(f => /\.(html|css|js|txt|webmanifest)$/.test(f))) {
  let text = await fs.readFile(path.join(root, file), 'utf8');
  if (file.endsWith('.css')) text = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [match] of text.matchAll(/assets\/[\w./-]+\.\w+/g)) {
    referenced.add(match);
    if (match.endsWith('.tsl')) optional.add(match.replace(/\.tsl$/, '.webp'));
  }
}
for (const file of optional) await ship(file);
const missingFiles = [];
for (const file of referenced) if (!(await ship(file)) && !shipped.has(file)) missingFiles.push(file);
const missing = missingFiles.length;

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
console.log(`Built static site in ${out}: ${(bytes / 1048576).toFixed(1)} MB, ${shipped.size} entries${missing ? `, ${missing} referenced files not found (external or optional: ${missingFiles.join(', ')})` : ''}. No deployment performed.`);
