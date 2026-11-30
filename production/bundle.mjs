// One esbuild build for the home page adventure.
//   entry  src/core/main.js  →  assets/app/main-[hash].js
//   scenes and three.js     →  assets/app/chunks/*-[hash].js (shared, loaded on demand)
// ESM + code splitting, so every scene imports the SAME three.js chunk.
// The entry's hashed name is written to assets/app/manifest.json and into
// index.html between the <!-- app --> markers: no hand-bumped ?v= strings.
// Usage: node production/bundle.mjs [--dev] [--analyze]
import { build } from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const outdir = path.join(root, 'assets/app');
const dev = process.argv.includes('--dev');

await fs.rm(outdir, { recursive: true, force: true });
const result = await build({
  absWorkingDir: root,
  entryPoints: { main: 'src/core/main.js' },
  outdir,
  bundle: true,
  splitting: true,
  format: 'esm',
  target: ['es2022', 'chrome100', 'firefox110', 'safari15.4'],
  minify: !dev,
  sourcemap: dev ? 'linked' : false,
  legalComments: 'none',
  entryNames: '[name]-[hash]',
  chunkNames: 'chunks/[name]-[hash]',
  metafile: true,
  logLevel: 'warning',
  // The prebuilt level (assets/mara-demo/play.js) is imported by URL at runtime.
  logOverride: { 'unsupported-dynamic-import': 'silent' },
});

const outputs = Object.entries(result.metafile.outputs);
const [entryFile] = outputs.find(([, meta]) => meta.entryPoint === 'src/core/main.js');
const entry = path.relative(root, path.join(root, entryFile)).split(path.sep).join('/');
const chunks = outputs.filter(([file]) => file.endsWith('.js')).map(([file, meta]) => ({
  file: path.relative(root, path.join(root, file)).split(path.sep).join('/'),
  bytes: meta.bytes,
  imports: meta.imports.filter(i => i.kind === 'import-statement').map(i => i.path),
}));
const entryMeta = chunks.find(c => c.file === entry);
await fs.writeFile(path.join(outdir, 'manifest.json'), `${JSON.stringify({ entry, preload: entryMeta.imports, chunks }, null, 2)}\n`);

// Point index.html at the new entry (and modulepreload its static imports).
const indexPath = path.join(root, 'index.html');
const html = await fs.readFile(indexPath, 'utf8');
const tags = [
  ...entryMeta.imports.map(file => `<link rel="modulepreload" href="${file}" />`),
  `<script type="module" src="${entry}"></script>`,
].join('\n    ');
const marker = /<!-- app -->[\s\S]*?<!-- \/app -->/;
if (!marker.test(html)) throw new Error('index.html is missing the <!-- app --> … <!-- /app --> markers');
await fs.writeFile(indexPath, html.replace(marker, `<!-- app -->\n    ${tags}\n    <!-- /app -->`));

const three = chunks.filter(c => /three/i.test(c.file));
const total = chunks.reduce((sum, c) => sum + c.bytes, 0);
console.log(`Bundled ${chunks.length} files (${(total / 1024).toFixed(0)} KB) into assets/app/. Entry ${entry} (${(entryMeta.bytes / 1024).toFixed(1)} KB).`);
if (process.argv.includes('--analyze')) for (const c of chunks) console.log(`  ${(c.bytes / 1024).toFixed(1).padStart(7)} KB  ${c.file}`);
if (three.length > 1) console.warn(`Warning: ${three.length} chunks named three.`);
