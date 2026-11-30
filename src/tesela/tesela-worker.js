/* Tesela comparator worker (classic worker, no imports, CSP-friendly: worker-src 'self').
 *
 * Runs the real Tesela WebAssembly modules off the main thread:
 *   - tesela-dec.wasm (decode only, ~550 KB) for the comparator,
 *   - tesela.wasm (encoder + metrics, ~925 KB) only for «Codifica tu imagen».
 * Each module is fetched and compiled once per URL. The low-level calls mirror
 * Core in tesela/web/tesela-core.js (buffers come back as [u32 len][body]).
 *
 * Messages: { id, type: 'decode', wasm, url }            -> { width, height, rgba, bytes, decodeMs, fetchMs, compileMs }
 *           { id, type: 'encode', wasm, rgba, width, height, quality, effort, tune }
 *                                                          -> { tsl, encodeMs, decodeMs, decoded, metrics }
 *           { id, type: 'metrics', wasm, a, b, width, height } -> { metrics }
 */
'use strict';

const modules = new Map();

function load(url) {
  if (!modules.has(url)) {
    const p = (async () => {
      const t0 = performance.now();
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
      const bytes = await res.arrayBuffer();
      const t1 = performance.now();
      const mod = await WebAssembly.compile(bytes);
      const imports = {};
      for (const imp of WebAssembly.Module.imports(mod)) {
        (imports[imp.module] = imports[imp.module] || {})[imp.name] = () => {
          throw new Error(`unexpected import ${imp.module}.${imp.name}`);
        };
      }
      const instance = await WebAssembly.instantiate(mod, imports);
      return { ex: instance.exports, fetchMs: t1 - t0, compileMs: performance.now() - t1, bytes: bytes.byteLength };
    })();
    p.catch(() => modules.delete(url));
    modules.set(url, p);
  }
  return modules.get(url);
}

const mem = (ex) => new Uint8Array(ex.memory.buffer);

function put(ex, bytes) {
  const ptr = ex.tsl_alloc(bytes.length);
  mem(ex).set(bytes, ptr);
  return [ptr, bytes.length];
}

function take(ex, ptr) {
  if (ptr === 0) {
    const e = ex.tsl_last_error();
    let msg = 'Tesela error';
    if (e) {
      const len = new DataView(ex.memory.buffer).getUint32(e, true);
      msg = new TextDecoder().decode(mem(ex).slice(e + 4, e + len)) || msg;
      ex.tsl_free(e, len);
    }
    throw new Error(msg);
  }
  const len = new DataView(ex.memory.buffer).getUint32(ptr, true);
  const out = mem(ex).slice(ptr + 4, ptr + len);
  ex.tsl_free(ptr, len);
  return out;
}

function decode(ex, bytes) {
  const d = put(ex, bytes);
  try {
    const out = take(ex, ex.tsl_decode(d[0], d[1]));
    const dv = new DataView(out.buffer, out.byteOffset, 8);
    return { width: dv.getUint32(0, true), height: dv.getUint32(4, true), rgba: out.slice(8) };
  } finally {
    ex.tsl_free(d[0], d[1]);
  }
}

function encode(ex, rgba, w, h, q, effort, tune) {
  const r = put(ex, rgba);
  try {
    return take(ex, ex.tsl_encode(r[0], w, h, q, effort, tune));
  } finally {
    ex.tsl_free(r[0], r[1]);
  }
}

function metrics(ex, a, b, w, h) {
  const pa = put(ex, a);
  const pb = put(ex, b);
  try {
    const out = take(ex, ex.tsl_metrics(pa[0], pb[0], w, h));
    const f = new Float64Array(out.buffer, out.byteOffset, 4);
    return { psnr: f[0], psnr_y: f[1], ssim_y: f[2], ssimulacra2: f[3] };
  } finally {
    ex.tsl_free(pa[0], pa[1]);
    ex.tsl_free(pb[0], pb[1]);
  }
}

self.onmessage = async (event) => {
  const msg = event.data;
  try {
    const first = !modules.has(msg.wasm);
    const m = await load(msg.wasm);
    const timing = first ? { fetchWasmMs: m.fetchMs, compileMs: m.compileMs, wasmBytes: m.bytes } : { cached: true };
    if (msg.type === 'load') {
      self.postMessage({ id: msg.id, ok: true, ...timing });
    } else if (msg.type === 'decode') {
      const t0 = performance.now();
      const res = await fetch(msg.url);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${msg.url}`);
      const bytes = new Uint8Array(await res.arrayBuffer());
      const t1 = performance.now();
      const out = decode(m.ex, bytes);
      const decodeMs = performance.now() - t1;
      self.postMessage(
        { id: msg.id, ok: true, width: out.width, height: out.height, rgba: out.rgba, bytes: bytes.length, fetchMs: t1 - t0, decodeMs, ...timing },
        [out.rgba.buffer],
      );
    } else if (msg.type === 'encode') {
      const t0 = performance.now();
      const tsl = encode(m.ex, msg.rgba, msg.width, msg.height, msg.quality, msg.effort, msg.tune);
      const t1 = performance.now();
      const out = decode(m.ex, tsl);
      const decodeMs = performance.now() - t1;
      const met = metrics(m.ex, msg.rgba, out.rgba, msg.width, msg.height);
      self.postMessage({ id: msg.id, ok: true, tsl, encodeMs: t1 - t0, decodeMs, decoded: out.rgba, metrics: met, ...timing }, [tsl.buffer, out.rgba.buffer]);
    } else if (msg.type === 'metrics') {
      self.postMessage({ id: msg.id, ok: true, metrics: metrics(m.ex, msg.a, msg.b, msg.width, msg.height) });
    } else {
      throw new Error(`unknown message ${msg.type}`);
    }
  } catch (err) {
    self.postMessage({ id: msg.id, ok: false, error: String((err && err.message) || err) });
  }
};
