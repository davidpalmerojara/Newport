import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Core } from './tesela/tesela-core.mjs';
import { updateAll } from './tesela/static-fallback.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');
async function load(file) {
  const mod = await WebAssembly.compile(fs.readFileSync(path.join(root, file)));
  const imports = {};
  for (const imp of WebAssembly.Module.imports(mod)) (imports[imp.module] ??= {})[imp.name] = () => { throw new Error(imp.name); };
  return new Core((await WebAssembly.instantiate(mod, imports)).exports);
}

// ---------------------------------------------------------------- 1. demo files of the current site
// Verify the shipped decode-only module, not the production encoder. This catches
// format/version drift between image.tsl and the browser's actual decoder.
{
  const core = await load('assets/tesela/tesela-dec.wasm');
  for (const asset of ['image', 'arch-photo']) {
    const bytes = fs.readFileSync(path.join(root, `assets/art/${asset}.tsl`));
    const decoded = core.decode(bytes);
    assert.equal(decoded.width, 1000); assert.equal(decoded.height, 800); assert.equal(decoded.rgba.length, 3200000);
    assert.ok(decoded.rgba.some((value, index) => index % 4 !== 3 && value < 100), 'Decoded image contains dark geometry');
    assert.throws(() => core.decode(bytes.subarray(0, 20)), 'Truncated files must fail');
  }
  console.log('Shipped WASM decoder: both demo files decoded at 1000×800; truncated files rejected.');
}

// ---------------------------------------------------------------- 2. Tesela vs WebP comparator manifest
// Re-decodes every file listed in assets/tesela-compare/manifest.json and re-measures it against the
// lossless source with Tesela's own metrics. Any drift between the numbers and the files fails.
{
  const dir = path.join(root, 'assets/tesela-compare');
  const M = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  const decWasm = fs.readFileSync(path.join(dir, M.tesela.decoder.file));
  assert.equal(sha256(decWasm), M.tesela.decoder.sha256, 'tesela-dec.wasm differs from the manifest');
  assert.equal(decWasm.length, M.tesela.decoder.bytes);
  const encWasm = fs.readFileSync(path.join(dir, M.tesela.encoder.web));
  assert.equal(sha256(encWasm), M.tesela.encoder.sha256, 'assets/tesela-compare/tesela.wasm differs from the manifest');
  assert.equal(sha256(fs.readFileSync(path.join(root, M.tesela.encoder.file))), M.tesela.encoder.sha256, 'production/tesela/tesela.wasm differs');
  const dec = await load(`assets/tesela-compare/${M.tesela.decoder.file}`); // what the browser runs
  const met = await load(M.tesela.encoder.file); // has tsl_metrics

  let pyOk = true;
  try {
    execFileSync('python3', ['-I', '-c', 'from PIL import features; assert features.check("webp")'], { stdio: 'ignore' });
  } catch {
    pyOk = false;
  }
  assert.ok(pyOk, 'npm test needs python3 with Pillow (WebP support) to re-decode the WebP files');
  const tool = path.join(root, 'production/tesela/webp_tool.py');
  const py = (...a) => JSON.parse(execFileSync('python3', ['-I', tool, ...a.map(String)], { encoding: 'utf8', maxBuffer: 1 << 26 }));
  const info = py('info');
  if (info.libwebp !== M.webp.libwebp) console.warn(`! libwebp here is ${info.libwebp}, the manifest used ${M.webp.libwebp}`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-tesela-'));
  const readWebp = (file, w, h) => {
    const out = path.join(tmp, 'x.rgba');
    const d = py('decode', path.join(dir, file), out);
    assert.deepEqual([d.width, d.height], [w, h], `${file}: dimensions differ from the source`);
    return new Uint8Array(fs.readFileSync(out));
  };
  const sameMetrics = (got, want, what) => {
    for (const k of ['ssimulacra2', 'psnr', 'psnr_y', 'ssim_y']) {
      assert.ok(Math.abs(got[k] - want[k]) <= 1e-9 * Math.max(1, Math.abs(want[k])), `${what}: ${k} ${got[k]} ≠ manifest ${want[k]}`);
    }
  };
  assert.ok(M.images.length >= 1, 'manifest has no images');
  for (const img of M.images) {
    const { width: w, height: h } = img;
    const srcOut = path.join(tmp, 'src.rgba');
    const s = py('source', path.join(root, img.source.file), srcOut);
    assert.deepEqual([s.width, s.height], [w, h], `${img.id}: source dimensions`);
    const src = new Uint8Array(fs.readFileSync(srcOut));
    assert.equal(sha256(src), img.source.rgbaSha256, `${img.id}: source pixels changed; re-run build-compare`);

    // Tesela file
    const tsl = fs.readFileSync(path.join(dir, img.tesela.file));
    assert.equal(tsl.length, img.tesela.bytes, `${img.id}: .tsl size`);
    assert.equal(sha256(tsl), img.tesela.sha256, `${img.id}: .tsl bytes`);
    assert.equal(tsl.toString('latin1', 0, 3), 'TSL');
    assert.equal(tsl[3], img.tesela.formatVersion, `${img.id}: format version`);
    const d = dec.decode(tsl);
    assert.deepEqual([d.width, d.height, d.rgba.length], [w, h, w * h * 4], `${img.id}: .tsl dimensions`);
    assert.equal(sha256(d.rgba), img.tesela.decodedSha256, `${img.id}: decoded pixels`);
    sameMetrics(met.metrics(src, d.rgba, w, h), img.tesela.metrics, `${img.id} Tesela`);
    for (const n of [0, 20, 23, tsl.length >> 1, tsl.length - 1]) {
      assert.throws(() => dec.decode(tsl.subarray(0, n)), `${img.id}: a .tsl cut to ${n} B must be rejected`);
    }
    // Pre-decoded fallback must be pixel-identical to the live decode.
    assert.equal(sha256(readWebp(img.tesela.fallback.file, w, h)), img.tesela.decodedSha256, `${img.id}: fallback is not the Tesela decode`);
    assert.equal(fs.statSync(path.join(dir, img.tesela.fallback.file)).size, img.tesela.fallback.bytes);
    assert.equal(fs.statSync(path.join(dir, img.original.file)).size, img.original.bytes);

    // WebP counterparts: real files, measured, and chosen by the stated rules from the full sweep.
    const sweep = JSON.parse(fs.readFileSync(path.join(dir, img.sweep), 'utf8')).rows;
    assert.equal(sweep.length, 101, `${img.id}: sweep must cover every quality 0..100`);
    for (const mode of ['equalSize', 'equalQuality']) {
      const W = img.modes[mode].webp;
      const buf = fs.readFileSync(path.join(dir, W.file));
      assert.equal(buf.length, W.bytes, `${img.id} ${mode}: WebP size`);
      assert.equal(sha256(buf), W.sha256, `${img.id} ${mode}: WebP bytes`);
      assert.equal(buf.toString('latin1', 12, 16), 'VP8 ', `${img.id} ${mode}: must be lossy VP8`);
      sameMetrics(met.metrics(src, readWebp(W.file, w, h), w, h), W.metrics, `${img.id} ${mode} WebP`);
      const row = sweep.find((r) => r.quality === W.quality);
      assert.equal(row.bytes, W.bytes, `${img.id} ${mode}: sweep row disagrees with the file`);
      sameMetrics(row, W.metrics, `${img.id} ${mode} sweep row`);
    }
    const ES = img.modes.equalSize.webp;
    assert.ok(ES.bytes <= img.tesela.bytes, `${img.id}: equal-size WebP is larger than Tesela`);
    assert.equal(ES.quality, Math.max(...sweep.filter((r) => r.bytes <= img.tesela.bytes).map((r) => r.quality)), `${img.id}: equal-size rule`);
    const EQ = img.modes.equalQuality.webp;
    assert.ok(EQ.metrics.ssimulacra2 >= img.tesela.metrics.ssimulacra2, `${img.id}: equal-quality WebP scores lower than Tesela`);
    assert.equal(EQ.bytes, Math.min(...sweep.filter((r) => r.ssimulacra2 >= img.tesela.metrics.ssimulacra2).map((r) => r.bytes)), `${img.id}: equal-quality rule`);
    console.log(
      `Comparator ${img.id} ${w}×${h}: Tesela ${img.tesela.bytes} B S2 ${img.tesela.metrics.ssimulacra2.toFixed(2)}; ` +
        `WebP q${ES.quality} ${ES.bytes} B S2 ${ES.metrics.ssimulacra2.toFixed(2)} (same size); ` +
        `WebP q${EQ.quality} ${EQ.bytes} B S2 ${EQ.metrics.ssimulacra2.toFixed(2)} (same quality) — files, sizes and metrics match.`,
    );
  }
  // The story's photo (art poster) must be the same picture as the comparator's «la foto de Mara»:
  // same size and, being a lossy WebP of the same render, close to the lossless source.
  const mara = M.images.find((i) => i.id === 'mara-foto');
  const poster = path.join(root, 'assets/posters/tesela-photo.webp');
  if (mara && fs.existsSync(poster)) {
    const srcOut = path.join(tmp, 'mara.rgba');
    py('source', path.join(root, mara.source.file), srcOut);
    const out = path.join(tmp, 'poster.rgba');
    const d = py('decode', poster, out);
    assert.deepEqual([d.width, d.height], [mara.width, mara.height], 'story photo and comparator photo differ in size');
    const m = met.metrics(new Uint8Array(fs.readFileSync(srcOut)), new Uint8Array(fs.readFileSync(out)), mara.width, mara.height);
    assert.ok(m.psnr >= 34 && m.ssimulacra2 >= 70, `story photo is not the comparator's source (PSNR ${m.psnr.toFixed(2)}, S2 ${m.ssimulacra2.toFixed(2)})`);
    console.log(`Story photo assets/posters/tesela-photo.webp is the comparator's source (PSNR ${m.psnr.toFixed(2)} dB, SSIMULACRA2 ${m.ssimulacra2.toFixed(2)}).`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.ok(updateAll(M, { check: true }), 'static comparator fallback (tesela.html / index.html) is stale: node production/tesela/static-fallback.mjs');
  execFileSync(process.execPath, [path.join(root, 'production/tesela/build-component.mjs'), '--check'], { stdio: 'inherit' });
  console.log('Comparator manifest verified; tesela.html fallback and runtime bundle are up to date.');
}
