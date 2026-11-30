// Builds the honest Tesela vs WebP comparison: assets/tesela-compare/manifest.json + files.
//
//   node production/tesela/build-compare.mjs            # every source in sources.json
//   node production/tesela/build-compare.mjs relieve    # only some ids (others are kept from the old manifest)
//
// For every lossless source (PNG or lossless WebP):
//   1. Tesela: the real encoder (production/tesela/tesela.wasm = tesela/web/tesela.wasm at the recorded
//      commit), `Core.encode(rgba, w, h, quality, effort 4, tune balanced)`.
//   2. WebP: libwebp (through Pillow) with method 6, encoded at EVERY integer quality 0..100 and each
//      file decoded and measured. Nothing is interpolated; WebP quality is not monotonic in size or
//      in SSIMULACRA2, so the counterparts are picked from measured files:
//        equal size    = the highest WebP quality whose file is <= the Tesela file
//        equal quality = the smallest WebP file whose SSIMULACRA2 >= Tesela's
//   3. Metrics: Tesela's own `Core.metrics` (tsl_metrics: SSIMULACRA2, PSNR RGB, PSNR-Y, SSIM-Y)
//      of each decoded file against the lossless source, same dimensions asserted.
// See docs/TESELA.md.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Core } from './tesela-core.mjs';
import { updateAll } from './static-fallback.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'assets/tesela-compare');
const teselaRepo = process.env.TESELA_REPO || '/home/user/davidpalmerojara/tesela';
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const rel = (p) => path.relative(root, p).split(path.sep).join('/');

function py(...args) {
  const out = execFileSync('python3', ['-I', path.join(here, 'webp_tool.py'), ...args.map(String)], {
    encoding: 'utf8',
    maxBuffer: 1 << 26,
  });
  return JSON.parse(out);
}

async function instantiate(file) {
  const mod = await WebAssembly.compile(fs.readFileSync(file));
  const imports = {};
  for (const imp of WebAssembly.Module.imports(mod)) {
    (imports[imp.module] ??= {})[imp.name] = () => {
      throw new Error(`unexpected import ${imp.module}.${imp.name}`);
    };
  }
  return new Core((await WebAssembly.instantiate(mod, imports)).exports);
}

// ---------- Provenance of the codec ----------
const encoderWasm = path.join(here, 'tesela.wasm');
const decoderWasm = path.join(root, 'assets/tesela-compare/tesela-dec.wasm');
const encoderWasmWeb = path.join(root, 'assets/tesela-compare/tesela.wasm'); // «Codifica tu imagen» (lazy)
const git = (...a) => execFileSync('git', ['-C', teselaRepo, ...a], { encoding: 'buffer', maxBuffer: 1 << 26 });
const commit = git('rev-parse', 'HEAD').toString().trim();
const commitDate = git('show', '-s', '--format=%cI', commit).toString().trim();
const wasmCommit = git('log', '-1', '--format=%H', '--', 'web/tesela.wasm', 'web/tesela-dec.wasm').toString().trim();
const crateVersion = /^version\s*=\s*"([^"]+)"/m.exec(git('show', `${commit}:Cargo.toml`).toString())[1];
for (const [local, inRepo] of [
  [encoderWasm, 'web/tesela.wasm'],
  [decoderWasm, 'web/tesela-dec.wasm'],
  [encoderWasmWeb, 'web/tesela.wasm'],
]) {
  if (!fs.existsSync(local)) throw new Error(`${rel(local)} is missing: copy it from tesela/${inRepo} (run production/tesela/build-component.mjs)`);
  if (sha256(fs.readFileSync(local)) !== sha256(git('show', `${commit}:${inRepo}`))) {
    throw new Error(`${rel(local)} differs from tesela ${commit.slice(0, 7)}:${inRepo}`);
  }
}
// Figures cited by the comparator's caveat must be in Tesela's README at this commit.
const readme = git('show', `${commit}:README.md`).toString();
const readmeEs = git('show', `${commit}:README.es.md`).toString();
const bdRate = [
  { set: 'CLIC 2020', images: '41 fotos de 2,2 MP / 41 photos, 2.2 MP', tesela: -39.3, avif: -29.6, jxl: -22.2 },
  { set: 'Kodak', images: '24 fotos de 768×512 / 24 photos, 768×512', tesela: -33.3, avif: -26.3, jxl: -12.1 },
  { set: 'DIV2K', images: '50 fotos de 2,7 MP / 50 photos, 2.7 MP', tesela: -38.9, avif: -34.4, jxl: -20.3 },
  { set: 'capturas de pantalla / screenshots', images: '9', tesela: -61.0, avif: -54.3, jxl: -36.0 },
  { set: 'ilustraciones / illustrations', images: '6', tesela: -64.2, avif: -56.0, jxl: 9.5 },
];
for (const row of bdRate) {
  for (const v of [row.tesela, row.avif, row.jxl]) {
    const en = `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
    const es = `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1).replace('.', ',')} %`;
    if (!readme.includes(en) || !readmeEs.includes(es)) throw new Error(`BD-rate ${en} (${row.set}) not found in Tesela README`);
  }
}

const enc = await instantiate(encoderWasm);
const dec = await instantiate(decoderWasm);
const webpInfo = py('info');

// ---------- Sources ----------
const config = JSON.parse(fs.readFileSync(path.join(here, 'sources.json'), 'utf8'));
const only = new Set(process.argv.slice(2));
const manifestPath = path.join(outDir, 'manifest.json');
const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { images: [] };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tesela-compare-'));
const QUALITIES = Array.from({ length: 101 }, (_, q) => q);
const pickMetrics = (m) => ({ ssimulacra2: m.ssimulacra2, psnr: m.psnr, psnr_y: m.psnr_y, ssim_y: m.ssim_y });

const images = [];
for (const src of config.sources) {
  const file = path.join(root, src.file);
  if (!fs.existsSync(file)) {
    if (src.optional) {
      console.log(`· ${src.id}: ${src.file} not there yet, skipped`);
      continue;
    }
    throw new Error(`missing source ${src.file}`);
  }
  if (only.size && !only.has(src.id)) {
    const old = previous.images.find((i) => i.id === src.id);
    if (!old) throw new Error(`${src.id} is not in the old manifest; build it too`);
    images.push(old);
    continue;
  }
  const dir = path.join(outDir, src.id);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const work = fs.mkdtempSync(path.join(tmp, `${src.id}-`));

  // 1. Source
  const info = py('source', file, path.join(work, 'src.rgba'));
  const { width: w, height: h } = info;
  const rgba = new Uint8Array(fs.readFileSync(path.join(work, 'src.rgba')));
  if (rgba.length !== w * h * 4) throw new Error('bad source size');

  // 2. Tesela
  const quality = src.quality ?? 82;
  const effort = src.effort ?? 4;
  const tune = src.tune ?? 0;
  const t0 = performance.now();
  const tsl = enc.encode(rgba, w, h, quality, effort, tune);
  const encodeMs = performance.now() - t0;
  const header = Buffer.from(tsl.subarray(0, 23));
  if (header.toString('latin1', 0, 3) !== 'TSL') throw new Error('not a .tsl');
  const decoded = enc.decode(tsl);
  const decodedShipped = dec.decode(tsl);
  if (decoded.width !== w || decoded.height !== h) throw new Error('Tesela dimensions differ');
  if (sha256(decoded.rgba) !== sha256(decodedShipped.rgba)) throw new Error('tesela-dec.wasm decodes differently');
  const tMetrics = pickMetrics(enc.metrics(rgba, decoded.rgba, w, h));
  const tslName = `tesela-q${quality}.tsl`;
  fs.writeFileSync(path.join(dir, tslName), tsl);
  fs.writeFileSync(path.join(work, 'tesela.rgba'), decoded.rgba);
  const fallbackName = `tesela-q${quality}.decoded.webp`;
  const fallback = py('lossless', path.join(work, 'tesela.rgba'), w, h, path.join(dir, fallbackName));

  // 3. WebP sweep: every quality, measured
  const sweepRun = py('sweep', path.join(work, 'src.rgba'), w, h, work, ...QUALITIES);
  const sweep = sweepRun.files.map((f) => {
    const out = new Uint8Array(fs.readFileSync(f.rgba));
    if (out.length !== w * h * 4) throw new Error('WebP dimensions differ');
    const m = pickMetrics(enc.metrics(rgba, out, w, h));
    return { quality: f.quality, bytes: f.bytes, ...m, _file: f.file };
  });
  const sizeCandidates = sweep.filter((s) => s.bytes <= tsl.length);
  if (!sizeCandidates.length) throw new Error(`${src.id}: even WebP q0 is larger than Tesela`);
  const equalSize = sizeCandidates.reduce((a, b) => (b.quality > a.quality ? b : a));
  const qualityCandidates = sweep.filter((s) => s.ssimulacra2 >= tMetrics.ssimulacra2);
  if (!qualityCandidates.length) throw new Error(`${src.id}: no WebP quality reaches Tesela's SSIMULACRA2`);
  const equalQuality = qualityCandidates.reduce((a, b) => (b.bytes < a.bytes || (b.bytes === a.bytes && b.quality < a.quality) ? b : a));
  const webpEntry = (s) => {
    const name = `webp-q${s.quality}.webp`;
    const bytes = fs.readFileSync(s._file);
    fs.writeFileSync(path.join(dir, name), bytes);
    return { file: `${src.id}/${name}`, bytes: s.bytes, sha256: sha256(bytes), quality: s.quality, method: 6, metrics: pickMetrics(s) };
  };

  // Lossless copy of the source (download link only; never compared for size) and a small thumbnail.
  let original;
  const srcBytes = fs.readFileSync(file);
  if (info.kind === 'webp-lossless') {
    fs.writeFileSync(path.join(dir, 'original.webp'), srcBytes);
    original = { file: `${src.id}/original.webp`, bytes: srcBytes.length };
  } else {
    const o = py('lossless', path.join(work, 'src.rgba'), w, h, path.join(dir, 'original.webp'));
    original = { file: `${src.id}/original.webp`, bytes: o.bytes };
  }

  const pct = (a, b) => Math.round(((a - b) / b) * 1000) / 10;
  const entry = {
    id: src.id,
    title: src.title,
    short: src.short || src.title,
    alt: src.alt,
    credit: src.credit,
    licence: src.licence,
    width: w,
    height: h,
    source: { file: src.file, kind: info.kind, bytes: srcBytes.length, sha256: sha256(srcBytes), rgbaSha256: sha256(rgba) },
    original: { ...original, note: 'Copia sin pérdida de la fuente; solo para descargar, nunca se compara su tamaño.' },
    tesela: {
      file: `${src.id}/${tslName}`,
      bytes: tsl.length,
      sha256: sha256(tsl),
      quality,
      effort,
      tune: ['balanced', 'perceptual', 'psnr'][tune],
      formatVersion: tsl[3],
      chroma: header[12] ? '4:2:0' : '4:4:4',
      tile: header.readUInt16LE(20) * 64,
      tools: header[22],
      encodeMsBuild: Math.round(encodeMs),
      decodedSha256: sha256(decoded.rgba),
      metrics: tMetrics,
      fallback: { file: `${src.id}/${fallbackName}`, bytes: fallback.bytes, note: 'WebP sin pérdida, píxel a píxel igual a la decodificación de Tesela. Solo se usa si WebAssembly falla.' },
    },
    modes: {
      equalSize: { webp: webpEntry(equalSize) },
      equalQuality: { webp: webpEntry(equalQuality) },
    },
    sweep: `${src.id}/webp-sweep.json`,
  };
  entry.modes.equalSize.webpVsTeselaBytesPct = pct(equalSize.bytes, tsl.length);
  // For transparency: the smallest WebP that is already larger than Tesela (not shipped, numbers only).
  const above = sweep.filter((s) => s.bytes > tsl.length).reduce((a, b) => (!a || b.bytes < a.bytes ? b : a), null);
  if (above) entry.modes.equalSize.nextLarger = { quality: above.quality, bytes: above.bytes, metrics: pickMetrics(above) };
  entry.modes.equalQuality.webpVsTeselaBytesPct = pct(equalQuality.bytes, tsl.length);
  fs.writeFileSync(
    path.join(dir, 'webp-sweep.json'),
    JSON.stringify(
      {
        id: src.id,
        note: 'Every WebP quality 0..100 (libwebp method 6), real files, measured against the lossless source with Tesela tsl_metrics.',
        teselaBytes: tsl.length,
        teselaSsimulacra2: tMetrics.ssimulacra2,
        rows: sweep.map(({ _file, ...s }) => s),
      },
      null,
      1,
    ) + '\n',
  );
  images.push(entry);
  const k = (b) => (b / 1024).toFixed(1);
  console.log(
    `✓ ${src.id} ${w}×${h}: Tesela q${quality} ${tsl.length} B (${k(tsl.length)} KiB) S2 ${tMetrics.ssimulacra2.toFixed(2)} PSNR ${tMetrics.psnr.toFixed(2)} · ` +
      `equal size WebP q${equalSize.quality} ${equalSize.bytes} B S2 ${equalSize.ssimulacra2.toFixed(2)} · ` +
      `equal quality WebP q${equalQuality.quality} ${equalQuality.bytes} B S2 ${equalQuality.ssimulacra2.toFixed(2)} (${entry.modes.equalQuality.webpVsTeselaBytesPct > 0 ? '+' : ''}${entry.modes.equalQuality.webpVsTeselaBytesPct} %) · encode ${Math.round(encodeMs)} ms`,
  );
}
fs.rmSync(tmp, { recursive: true, force: true });

const manifest = {
  schema: 1,
  generated: new Date().toISOString(),
  generator: 'production/tesela/build-compare.mjs',
  paths: 'Relative to this manifest.',
  tesela: {
    repo: 'https://github.com/davidpalmerojara/tesela',
    commit,
    commitDate,
    wasmCommit,
    crateVersion,
    encoder: { file: 'production/tesela/tesela.wasm', web: 'tesela.wasm', bytes: fs.statSync(encoderWasm).size, from: 'tesela/web/tesela.wasm', sha256: sha256(fs.readFileSync(encoderWasm)), call: 'Core.encode(rgba, w, h, quality, effort, tune) — single thread' },
    decoder: { file: 'tesela-dec.wasm', from: 'tesela/web/tesela-dec.wasm', bytes: fs.statSync(decoderWasm).size, sha256: sha256(fs.readFileSync(decoderWasm)) },
    metrics: 'Core.metrics → tsl_metrics (src/metrics.rs, src/ssim2.rs): SSIMULACRA2, PSNR RGB, PSNR-Y, SSIM-Y against the lossless source',
  },
  webp: {
    encoder: `libwebp ${webpInfo.libwebp} via Pillow ${webpInfo.pillow}`,
    libwebp: webpInfo.libwebp,
    pillow: webpInfo.pillow,
    options: 'quality = q, method = 6; every other option at libwebp defaults (lossy VP8, 4:2:0)',
    decoder: `libwebp ${webpInfo.libwebp} via Pillow (for the metrics; your browser decodes the shown files with its own WebP decoder)`,
    search: 'Every integer quality 0..100 encoded and measured; no interpolation.',
  },
  rules: {
    equalSize: { es: 'La WebP de mayor calidad cuyo archivo no pesa más que el de Tesela.', en: 'The highest-quality WebP whose file is no larger than the Tesela file.' },
    equalQuality: { es: 'El archivo WebP más pequeño cuyo SSIMULACRA2 es igual o mayor que el de Tesela.', en: 'The smallest WebP file whose SSIMULACRA2 is equal to or higher than Tesela’s.' },
  },
  readme: {
    url: 'https://github.com/davidpalmerojara/tesela#results',
    commit,
    metric: 'BD-rate against WebP (libwebp 1.6, method 6) at equal SSIMULACRA2; negative = fewer bytes',
    rows: bdRate,
  },
  links: { tool: 'https://tesela.davidpalmero.dev/', github: 'https://github.com/davidpalmerojara/tesela' },
  images,
};
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
updateAll(manifest); // no-JS fallback in tesela.html and index.html = the default (first) image
console.log(`Wrote ${rel(manifestPath)} (${images.length} images, Tesela ${commit.slice(0, 7)}, libwebp ${webpInfo.libwebp}).`);
