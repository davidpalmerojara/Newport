// Builds the portfolio's playable level from THIS repository (no .research/, no tmp/ checkouts).
//
//   node production/build-mara-demo.mjs [--sizes]
//       Bundles the standalone test entry (production/mara-demo-engine.js → src/game/index.js, three included) into
//       tmp/game-test/mara-game.js for production/game-test.html, and prints the level's sizes: the game code (gzip,
//       three excluded: the page shares its one copy) and the assets it loads (assets/game/).
//       The page itself does NOT use this bundle: the integration build imports src/game/index.js lazily and esbuild
//       splits three into the shared chunk.
//
//   node production/build-mara-demo.mjs --vendor <plataformgame checkout>
//       Re-copies the models and textures the level uses from a checkout of the game (github.com/davidpalmerojara/
//       plataformgame, vendored revision b48bd46 of branch w1/playtest) into assets/game/, meshopt-compressed with the
//       game's own lossless tool (tools/publish/meshopt.mjs; it needs `npm ci` in that checkout for meshoptimizer).
//       Run it only when the vendored engine is updated.
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const out = path.join(root, 'tmp/game-test');
const assetsDir = path.join(root, 'assets/game');

/** Every file the level requests (production/review-mara-demo.mjs checks: no 404, nothing unused). */
export const MODELS = [
  // (Mara herself is the shared src/mara runtime: assets/mara/hero.glb, not part of the level)
  // kit props listed by src/game/level.js (+ the bridge plank for its '=' tiles)
  'rock_mossy_b', 'heliconia', 'ruin_pillar_b', 'monstera', 'vine_hang', 'fern', 'rope_bridge_segment',
  // world-1 environment (engine/render/env/layers.js, filtered for this level; cliff_falls on med / high, _lo on low)
  'env_canopy_wall_a', 'env_canopy_wall_b', 'env_canopy_far', 'env_liana_curtain', 'env_liana_curtain_b', 'env_understory_trees',
  'env_fern_cluster_bg', 'env_palm_cluster', 'env_fg_leaves', 'env_fg_leaves_b', 'env_fg_leaves_c', 'env_fg_hang', 'env_shore_plants',
  'env_island_mid', 'env_giant_trunk', 'env_strangler_fig', 'env_snag', 'env_temple_far', 'env_ruin_wall_mid', 'env_rocks_shore',
  'env_cliff_falls', 'env_cliff_falls_lo', 'env_temple_ruin', 'env_ruin_arch',
];
export const TEXTURES = ['env_leaves.webp', 'env_leaves_lo.webp'];

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };

if (opt('--vendor')) {
  const src = path.resolve(opt('--vendor'));
  const { compressGlb } = await import(pathToFileURL(path.join(src, 'tools/publish/meshopt.mjs')).href);
  await fs.rm(assetsDir, { recursive: true, force: true });
  await fs.mkdir(path.join(assetsDir, 'models'), { recursive: true });
  await fs.mkdir(path.join(assetsDir, 'textures'), { recursive: true });
  let before = 0, after = 0;
  for (const m of MODELS) {
    const buf = await fs.readFile(path.join(src, 'public/assets/models', `${m}.glb`));
    const r = await compressGlb(buf);
    before += r.before; after += r.after;
    await fs.writeFile(path.join(assetsDir, 'models', `${m}.glb`), r.out);
  }
  for (const t of TEXTURES) await fs.copyFile(path.join(src, 'public/assets/textures', t), path.join(assetsDir, 'textures', t));
  console.log(`[vendor] ${MODELS.length} models ${(before / 1e6).toFixed(2)} MB → ${(after / 1e6).toFixed(2)} MB (meshopt), ${TEXTURES.length} textures`);
}

await fs.mkdir(out, { recursive: true });
await esbuild.build({
  entryPoints: [path.join(root, 'production/mara-demo-engine.js')],
  bundle: true, format: 'esm', minify: true, target: 'es2020', sourcemap: false,
  outfile: path.join(out, 'mara-game.js'), logLevel: 'warning', legalComments: 'none',
});
const js = await fs.readFile(path.join(out, 'mara-game.js'));
const gz = (b) => zlib.gzipSync(b, { level: 9 }).length;
// the level's own code (src/game/**), three.js external (the page ships one shared copy)
const own = await esbuild.build({
  entryPoints: [path.join(root, 'src/game/index.js')], bundle: true, format: 'esm', minify: true, target: 'es2020', write: false,
  external: ['three', 'three/*'], logLevel: 'silent', legalComments: 'none',
});
const ownBytes = own.outputFiles[0].contents;
let assetBytes = 0;
const sizes = {};
for (const dir of ['models', 'textures']) {
  for (const f of await fs.readdir(path.join(assetsDir, dir)).catch(() => [])) {
    const s = (await fs.stat(path.join(assetsDir, dir, f))).size; assetBytes += s; sizes[`${dir}/${f}`] = s;
  }
}
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`[bundle] tmp/game-test/mara-game.js ${kb(js.length)} (gzip ${kb(gz(js))}), three included`);
console.log(`[size] level code (src/game, three external): ${kb(ownBytes.length)} min, ${kb(gz(ownBytes))} gzip`);
console.log(`[size] assets/game: ${(assetBytes / 1e6).toFixed(2)} MB in ${Object.keys(sizes).length} files`);
if (args.includes('--sizes')) for (const [f, s] of Object.entries(sizes).sort((a, b) => b[1] - a[1])) console.log(`   ${kb(s).padStart(7)}  ${f}`);
