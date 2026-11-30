// Builds the deployable comparator runtime into assets/tesela-compare/ (the only Tesela folder that
// production/build.mjs ships, since it copies assets/ wholesale):
//   tesela-compare.js   src/tesela/auto.js + comparator.js, bundled and minified (ES module)
//   tesela-worker.js    src/tesela/tesela-worker.js, minified (classic worker)
//   tesela.css          copy of /tesela.css (so the page works even if build.mjs's allowlist lacks it)
//   tesela-dec.wasm     tesela/web/tesela-dec.wasm (decode only; loaded lazily by the worker)
//   tesela.wasm         tesela/web/tesela.wasm (encoder + metrics; only for «Codifica tu imagen»)
// `--check` rebuilds in memory and fails if the committed files are stale (used by npm test).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'assets/tesela-compare');
const check = process.argv.includes('--check');
const teselaRepo = process.env.TESELA_REPO || '/home/user/davidpalmerojara/tesela';

async function bundle(entry, format) {
  const r = await esbuild.build({
    entryPoints: [path.join(root, entry)],
    bundle: true,
    minify: true,
    format,
    target: ['es2020', 'chrome90', 'firefox90', 'safari15'],
    write: false,
    legalComments: 'none',
    banner: { js: `/* Tesela comparator — generated from ${entry} by production/tesela/build-component.mjs */` },
  });
  return Buffer.from(r.outputFiles[0].contents);
}

const files = {
  'tesela-compare.js': await bundle('src/tesela/auto.js', 'esm'),
  'tesela-worker.js': await bundle('src/tesela/tesela-worker.js', 'iife'),
  'tesela.css': fs.readFileSync(path.join(root, 'tesela.css')),
};
if (!check) {
  for (const w of ['tesela-dec.wasm', 'tesela.wasm']) {
    const src = path.join(teselaRepo, 'web', w);
    if (fs.existsSync(src)) files[w] = fs.readFileSync(src);
  }
}
let stale = [];
for (const [name, data] of Object.entries(files)) {
  const p = path.join(out, name);
  if (check) {
    if (!fs.existsSync(p) || !fs.readFileSync(p).equals(data)) stale.push(name);
  } else {
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(p, data);
    console.log(`${path.relative(root, p)} ${data.length} B`);
  }
}
if (stale.length) {
  console.error(`Stale comparator runtime: ${stale.join(', ')}. Run: node production/tesela/build-component.mjs`);
  process.exit(1);
}
if (check) console.log('Comparator runtime in assets/tesela-compare is up to date.');
