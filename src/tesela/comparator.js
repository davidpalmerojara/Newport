// Tesela vs WebP comparator (davidpalmero.dev).
//
//   import { mountComparator } from './src/tesela/comparator.js';
//   const cmp = await mountComparator(el, { manifestUrl: 'assets/tesela-compare/manifest.json' });
//
// Self-contained: no dependencies, works without the adventure. Every number comes from the manifest
// built by production/tesela/build-compare.mjs with the real codec (or, for «Codifica tu imagen», from
// files made and measured live in this browser). The Tesela side is decoded live with the real decoder
// (tesela-dec.wasm in a worker); if WebAssembly fails, a pre-decoded lossless copy is shown and the UI
// says so. Styles: tesela.css (classes .tc-*). Strings: ES/EN, following <html lang> (portfolio.js).

const ZMIN = 1;
const ZMAX = 8;
const OWN_MAX_PIXELS = 2_000_000;
const OWN_QUALITY = 82;
const MODES = ['equalSize', 'equalQuality'];

// ---------------------------------------------------------------- i18n
const STR = {
  equalSize: ['Mismo tamaño', 'Same size'],
  equalQuality: ['Misma calidad', 'Same quality'],
  mode: ['Criterio de comparación', 'Comparison rule'],
  imagePick: ['Imagen', 'Image'],
  view: ['Vista', 'View'],
  split: ['Dividir', 'Split'],
  toggle: ['Alternar', 'Toggle'],
  stage: ['Comparación de Tesela (izquierda) y WebP (derecha)', 'Comparison of Tesela (left) and WebP (right)'],
  stageToggle: ['Comparación alterna de Tesela y WebP', 'Toggle comparison of Tesela and WebP'],
  stageHelp: [
    'Arrastra la divisoria o usa las flechas sobre ella. Con la imagen enfocada: + y − amplían, 0 restablece, las flechas mueven la imagen ampliada. Ctrl + rueda o pellizco para ampliar.',
    'Drag the divider or use the arrow keys on it. With the image focused: + and − zoom, 0 resets, arrow keys pan the zoomed image. Ctrl + wheel or pinch to zoom.',
  ],
  divider: ['Divisoria entre Tesela y WebP', 'Divider between Tesela and WebP'],
  dividerValue: ['{n} % de Tesela a la vista', '{n}% of Tesela visible'],
  zoomIn: ['Acercar', 'Zoom in'],
  zoomOut: ['Alejar', 'Zoom out'],
  zoomReset: ['Ver entera', 'Fit'],
  zoomLevel: ['Ampliación', 'Zoom'],
  showWebp: ['Ver WebP', 'Show WebP'],
  showTesela: ['Ver Tesela', 'Show Tesela'],
  decoding: ['Decodificando el .tsl en tu navegador…', 'Decoding the .tsl in your browser…'],
  decodedLive: ['decodificado en tu navegador · {ms}', 'decoded in your browser · {ms}'],
  decodedAgain: ['{ms} · la primera vez, {first}', '{ms} · first time, {first}'],
  redecode: ['Decodificar otra vez', 'Decode again'],
  redecodeShort: ['Repetir', 'Again'],
  decodedLiveTitle: [
    'Tiempo de tsl_decode en un worker. La primera vez, además: descargar el decodificador {fetch} y compilarlo {compile}.',
    'tsl_decode time in a worker. The first time, also: downloading the decoder {fetch} and compiling it {compile}.',
  ],
  fallback: [
    'WebAssembly no disponible: se muestra la decodificación hecha al generar la página (WebP sin pérdida, píxel a píxel igual)',
    'WebAssembly unavailable: showing the decode made when the page was built (lossless WebP, pixel-identical)',
  ],
  waiting: ['El .tsl se decodificará al llegar aquí', 'The .tsl will be decoded when you get here'],
  error: ['No se pudo cargar la comparación.', 'The comparison could not be loaded.'],
  headEqualSize: [
    'Con el mismo peso ({tb} frente a {wb}), Tesela puntúa {ts} en SSIMULACRA2 y WebP {ws}.',
    'At the same weight ({tb} versus {wb}), Tesela scores {ts} on SSIMULACRA2 and WebP {ws}.',
  ],
  nextLarger: [
    'La siguiente WebP, q{q}, ya pesa {b} ({p}) y puntúa {s}.',
    'The next WebP, q{q}, already weighs {b} ({p}) and scores {s}.',
  ],
  headEqualQuality: [
    'Para llegar a la calidad de Tesela (SSIMULACRA2 {ts}), la WebP más pequeña necesita {wb}: {pct} que los {tb} de Tesela.',
    'To reach Tesela’s quality (SSIMULACRA2 {ts}), the smallest WebP needs {wb}: {pct} than Tesela’s {tb}.',
  ],
  more: ['un {n} % más', '{n}% more'],
  less: ['un {n} % menos', '{n}% less'],
  noEqualQuality: [
    'Ninguna WebP probada alcanza la calidad de Tesela (SSIMULACRA2 {ts}).',
    'No WebP tried reaches Tesela’s quality (SSIMULACRA2 {ts}).',
  ],
  ruleLabel: ['Regla', 'Rule'],
  figures: ['Cifras de los dos archivos', 'Figures for both files'],
  moreFigures: ['Parámetros y más cifras', 'Parameters and more figures'],
  metric: ['Medida', 'Measure'],
  weight: ['Peso', 'Size'],
  details: ['Detalles y método', 'Details and method'],
  byBrowser: ['lo hace tu navegador', 'done by your browser'],
  ssimHelp: [
    'Similitud estructural del brillo, de 0 a 1: 1 es idéntica.',
    'Structural similarity of brightness, 0 to 1: 1 is identical.',
  ],
  caveatRange: [
    'Es una sola imagen. En {n} conjuntos completos, a igual SSIMULACRA2, Tesela ocupa de media entre un {lo} % y un {hi} % menos que WebP (BD-rate).',
    'This is a single image. On {n} full test sets, at equal SSIMULACRA2, Tesela averages {lo}% to {hi}% fewer bytes than WebP (BD-rate).',
  ],
  setsList: [
    'Por conjunto (README de Tesela): {rows}.',
    'Per set (Tesela README): {rows}.',
  ],
  file: ['Archivo', 'File'],
  params: ['Parámetros', 'Parameters'],
  dims: ['Dimensiones', 'Dimensions'],
  decodeHere: ['Decodificar aquí', 'Decode here'],
  effort: ['esfuerzo', 'effort'],
  method: ['método', 'method'],
  s2: ['SSIMULACRA2', 'SSIMULACRA2'],
  s2Help: [
    'De 0 a 100: cuánto se parece a la original según un modelo de la visión humana. 90 ≈ indistinguible, 80 ≈ alta calidad, 70 ≈ media, 50 ≈ baja.',
    '0 to 100: how close it looks to the original according to a model of human vision. 90 ≈ indistinguishable, 80 ≈ high quality, 70 ≈ medium, 50 ≈ low.',
  ],
  psnr: ['PSNR', 'PSNR'],
  psnrHelp: [
    'Error medio por píxel, en decibelios: más alto es más fiel, pero no siempre coincide con lo que ve el ojo.',
    'Average per-pixel error, in decibels: higher is more faithful, but it does not always match what the eye sees.',
  ],
  ssim: ['SSIM-Y', 'SSIM-Y'],
  measured: [
    'Métricas medidas con el propio código de Tesela (tsl_metrics) contra la fuente sin pérdida. La WebP se decodificó con {webpdec} para medirla.',
    'Metrics measured with Tesela’s own code (tsl_metrics) against the lossless source. The WebP was decoded with {webpdec} to measure it.',
  ],
  caveat: [
    'Es una sola imagen. En conjuntos completos, a igual SSIMULACRA2, Tesela ocupa de media frente a WebP {rows} (BD-rate).',
    'This is a single image. On full test sets, at equal SSIMULACRA2, Tesela’s average size versus WebP is {rows} (BD-rate).',
  ],
  caveatRow: ['{p} en {set}', '{p} on {set}'],
  and: [' y ', ' and '],
  readme: ['Resultados en el README de Tesela', 'Results in the Tesela README'],
  tool: ['Comparador completo', 'Full comparator'],
  github: ['Código en GitHub', 'Code on GitHub'],
  downloads: ['Descargar', 'Download'],
  original: ['original sin pérdida', 'lossless original'],
  credit: ['Imagen', 'Image'],
  ownOpen: ['Codifica tu imagen', 'Encode your image'],
  ownIntro: [
    'Se procesa en tu navegador; no se sube nada. Máximo 2 MP (las mayores se reducen). Tesela codifica en un solo hilo: unos 3–6 s por megapíxel en fotos, bastante más en imágenes sintéticas (render o capturas). La WebP la hace el codificador de tu navegador (canvas.toBlob), no libwebp con método 6, así que la comparación es orientativa.',
    'Processed in your browser; nothing is uploaded. Up to 2 MP (larger images are scaled down). Tesela encodes on one thread: about 3–6 s per megapixel for photos, considerably more for synthetic images (renders, screenshots). The WebP comes from your browser’s encoder (canvas.toBlob), not libwebp method 6, so the comparison is indicative.',
  ],
  ownPick: ['Elegir imagen', 'Choose image'],
  ownDrop: ['o suéltala aquí', 'or drop it here'],
  ownLoading: ['Descargando el codificador de Tesela ({kb})…', 'Downloading the Tesela encoder ({kb})…'],
  ownEncoding: ['Codificando con Tesela… {t} s de unos {eta} s', 'Encoding with Tesela… {t} s of about {eta} s'],
  ownWebp: ['Probando WebP del navegador: {i} de {n}', 'Trying the browser’s WebP: {i} of {n}'],
  ownDone: ['Listo: tu imagen está en el comparador.', 'Done: your image is in the comparator.'],
  ownScaled: ['Reducida a {w}×{h}.', 'Scaled down to {w}×{h}.'],
  ownNoWebp: ['Tu navegador no codifica WebP en canvas; no hay con qué comparar.', 'Your browser cannot encode WebP from a canvas; there is nothing to compare with.'],
  ownError: ['No se pudo codificar: {e}', 'Could not encode: {e}'],
  ownTitle: ['Tu imagen', 'Your image'],
  browserWebp: ['WebP del navegador (canvas.toBlob)', 'Browser WebP (canvas.toBlob)'],
  ownMeasured: [
    'Métricas medidas aquí con el código de Tesela (tsl_metrics) contra tu imagen tal como la decodifica tu navegador (sin transparencia, sobre blanco).',
    'Metrics measured here with Tesela’s code (tsl_metrics) against your image as your browser decodes it (no transparency, on white).',
  ],
  ownRule: [
    'Calidades probadas: 0,00 a 1,00 en pasos de 0,05; archivos reales, medidos aquí con tsl_metrics.',
    'Qualities tried: 0.00 to 1.00 in steps of 0.05; real files, measured here with tsl_metrics.',
  ],
};
const lang = () => ((document.documentElement.lang || 'es').toLowerCase().startsWith('en') ? 'en' : 'es');
function t(key, vars = {}) {
  const pair = STR[key];
  let s = pair ? pair[lang() === 'en' ? 1 : 0] : key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}
const L = (obj) => (obj && typeof obj === 'object' ? obj[lang()] ?? obj.es : obj ?? '');
const nf = (opts) => new Intl.NumberFormat(lang() === 'en' ? 'en-GB' : 'es-ES', opts);
const fmt = (n, d = 1) => nf({ minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const kb = (b) => `${fmt(b / 1000, 1)} KB`;
const bytes = (b) => `${nf({ useGrouping: true }).format(b)} B`;
const ms = (v) => `${v < 10 ? fmt(v, 1) : Math.round(v)} ms`;
const pctAbs = (p, d) => fmt(Math.abs(p), d ?? (Math.abs(p) >= 10 ? 0 : 1));
const signed = (p, d) => `${p > 0 ? '+' : '−'}${pctAbs(p, d)}${lang() === 'en' ? '%' : ' %'}`;

// ---------------------------------------------------------------- tiny DOM helper
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
  return el;
}

let uid = 0;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- worker client
function createWorkerClient(url) {
  let worker;
  let seq = 0;
  const pending = new Map();
  const ensure = () => {
    if (!worker) {
      worker = new Worker(url);
      worker.onmessage = (e) => {
        const p = pending.get(e.data.id);
        if (!p) return;
        pending.delete(e.data.id);
        e.data.ok ? p.resolve(e.data) : p.reject(new Error(e.data.error));
      };
      worker.onerror = (e) => {
        for (const p of pending.values()) p.reject(new Error(e.message || 'worker error'));
        pending.clear();
        worker.terminate();
        worker = undefined;
      };
    }
    return worker;
  };
  return {
    call(msg, transfer = []) {
      return new Promise((resolve, reject) => {
        const id = ++seq;
        pending.set(id, { resolve, reject });
        try {
          ensure().postMessage({ ...msg, id }, transfer);
        } catch (err) {
          pending.delete(id);
          reject(err);
        }
      });
    },
    terminate() {
      worker?.terminate();
      worker = undefined;
    },
  };
}

// ---------------------------------------------------------------- component
export async function mountComparator(el, options = {}) {
  const manifestUrl = new URL(options.manifestUrl || el.dataset.manifest || 'assets/tesela-compare/manifest.json', document.baseURI);
  const res = (p) => new URL(p, manifestUrl).href;
  const id = `tc${++uid}`;
  const state = {
    manifest: null,
    images: [],
    image: null,
    mode: MODES.includes(options.mode) ? options.mode : 'equalSize',
    view: options.view === 'toggle' ? 'toggle' : 'split',
    split: 50,
    showing: 'tesela',
    zoom: 1,
    tx: 0,
    ty: 0,
    decoded: new Map(), // image id -> { status, node, decodeMs, fetchWasmMs, compileMs, fallback }
    visible: options.lazy === false,
    interacted: false,
  };
  const decodeClient = createWorkerClient(options.workerUrl || res('tesela-worker.js'));
  let encodeClient;
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  el.classList.add('tc');
  el.setAttribute('data-state', 'loading');
  try {
    const r = await fetch(manifestUrl);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    state.manifest = await r.json();
  } catch (err) {
    el.setAttribute('data-state', 'error');
    el.append(h('p', { class: 'tc-error', role: 'alert' }, t('error')));
    throw err;
  }
  const M = state.manifest;
  state.images = M.images.slice();
  state.image = state.images.find((i) => i.id === options.image) || state.images[0];

  // ------------------------------------------------------------ build DOM
  const imageGroup = h('div', { class: 'tc-seg tc-images', role: 'group' });
  const modeGroup = h('div', { class: 'tc-seg tc-modes', role: 'group' });
  const modeBtns = Object.fromEntries(
    MODES.map((m) => [m, h('button', { type: 'button', class: 'tc-seg-btn', 'data-mode': m, onclick: () => api.setMode(m) })]),
  );
  modeGroup.append(...Object.values(modeBtns));
  // «Alternar» lives in the image's control chip (pressed = one image at a time, tap to flip).
  const viewBtn = h('button', { type: 'button', class: 'tc-zbtn tc-viewbtn', 'data-view': 'toggle', onclick: () => api.setView(state.view === 'toggle' ? 'split' : 'toggle') });

  const webpImg = h('img', { class: 'tc-media', alt: '', decoding: 'async', draggable: 'false' });
  const teselaHolder = h('div', { class: 'tc-media tc-tesela-media' });
  const webpLayer = h('div', { class: 'tc-layer tc-layer-webp' }, webpImg);
  const teselaLayer = h('div', { class: 'tc-layer tc-layer-tesela' }, teselaHolder);
  const busy = h('div', { class: 'tc-busy', 'aria-hidden': 'true' }, h('span', { class: 'tc-busy-dot' }), h('span', { class: 'tc-busy-text' }));
  const grip = h('span', { class: 'tc-grip', 'aria-hidden': 'true' });
  const divider = h('div', { class: 'tc-divider', role: 'slider', tabindex: '0', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-orientation': 'horizontal' }, grip);
  const labelT = h('span', { class: 'tc-label tc-label-tesela' });
  const labelW = h('span', { class: 'tc-label tc-label-webp' });
  const zoomOut = h('button', { type: 'button', class: 'tc-zbtn', 'data-zoom': 'out', onclick: () => zoomBy(0.5) }, h('span', { 'aria-hidden': 'true' }, '−'));
  const zoomIn = h('button', { type: 'button', class: 'tc-zbtn', 'data-zoom': 'in', onclick: () => zoomBy(2) }, h('span', { 'aria-hidden': 'true' }, '+'));
  const zoomOutput = h('output', { class: 'tc-zlevel', 'aria-live': 'polite' });
  const zoomReset = h('button', { type: 'button', class: 'tc-zbtn tc-zreset', 'data-zoom': 'reset', onclick: () => setZoom(1) });
  const zoomBar = h('div', { class: 'tc-zoom', role: 'group' }, zoomOut, zoomOutput, zoomIn, zoomReset, h('span', { class: 'tc-zsep', 'aria-hidden': 'true' }), viewBtn);
  const toggleBtn = h('button', { type: 'button', class: 'tc-flip', onclick: () => flip() });
  const live = h('p', { class: 'tc-live', role: 'status' });
  const redecodeBtn = h('button', { type: 'button', class: 'tc-redecode', hidden: true, onclick: () => redecode() });
  const liveBar = h('div', { class: 'tc-livebar' }, live, redecodeBtn);
  const helpId = `${id}-help`;
  const help = h('p', { class: 'tc-sr', id: helpId });
  const stage = h(
    'div',
    { class: 'tc-stage', tabindex: '0', role: 'group', 'aria-describedby': helpId },
    webpLayer,
    teselaLayer,
    busy,
    divider,
    labelT,
    labelW,
    toggleBtn,
    zoomBar,
  );
  const frame = h('div', { class: 'tc-frame' }, stage, liveBar, help);
  // Phones get a native <select> for the image (CSS shows one or the other), so the
  // mode and image switches fit on one row.
  const imageSelect = h('select', { class: 'tc-image-select', onchange: (e) => api.setImage(e.target.value) });
  const toolbar = h('div', { class: 'tc-toolbar' }, modeGroup, imageGroup, imageSelect);
  const headline = h('p', { class: 'tc-headline' });
  const subline = h('p', { class: 'tc-subline' });
  // Main figures stay visible; parameters, rules, metric explanations, downloads and the per-set
  // README figures sit in «Detalles y método» (collapsed) so the block stays short on phones.
  const table = h('table', { class: 'tc-table' });
  const moreSummary = h('summary', { class: 'tc-more-summary' });
  const moreTable = h('table', { class: 'tc-table tc-table-more' });
  const rule = h('p', { class: 'tc-rule' });
  const glossary = h('dl', { class: 'tc-glossary' });
  const measured = h('p', { class: 'tc-note' });
  const sets = h('p', { class: 'tc-note tc-sets' });
  const downloads = h('p', { class: 'tc-downloads' });
  const more = h('details', { class: 'tc-more' }, moreSummary, h('div', { class: 'tc-more-body' }, moreTable, rule, glossary, measured, sets, downloads));
  const caveat = h('p', { class: 'tc-caveat' });
  const links = h('div', { class: 'tc-links' });
  const facts = h('div', { class: 'tc-facts' }, headline, subline, table, more, caveat, links);
  const own = buildOwnPanel();
  // Keep keyboard focus if it was on the static fallback being replaced (QA M3).
  const hadFocus = el.contains(document.activeElement);
  el.replaceChildren(toolbar, frame, facts);
  if (hadFocus) stage.focus({ preventScroll: true });

  // ------------------------------------------------------------ helpers
  const current = () => state.image;
  const webpFor = (img = current()) => img.modes[state.mode]?.webp || null;
  const otherFallbackMode = () => (state.mode === 'equalQuality' && !current().modes.equalQuality?.webp ? 'equalSize' : state.mode);

  function geometry() {
    const r = stage.getBoundingClientRect();
    const img = current();
    const base = r.width / img.width;
    return { w: r.width, h: r.height, base, s: base * state.zoom, iw: img.width, ih: img.height };
  }
  function clampPan() {
    const g = geometry();
    const minX = Math.min(0, g.w - g.iw * g.s);
    const minY = Math.min(0, g.h - g.ih * g.s);
    state.tx = Math.min(0, Math.max(minX, state.tx));
    state.ty = Math.min(0, Math.max(minY, state.ty));
  }
  function applyTransform() {
    clampPan();
    const g = geometry();
    const wpx = `${g.iw * g.s}px`;
    const hpx = `${g.ih * g.s}px`;
    for (const m of [webpImg, teselaHolder]) {
      m.style.width = wpx;
      m.style.height = hpx;
      m.style.transform = `translate(${state.tx}px, ${state.ty}px)`;
    }
    // Pixel-exact when one source pixel covers 2+ device pixels.
    stage.classList.toggle('is-pixelated', g.s * (window.devicePixelRatio || 1) >= 2);
    stage.classList.toggle('is-zoomed', state.zoom > 1.001);
    zoomOutput.textContent = `${fmt(state.zoom, state.zoom % 1 ? 1 : 0)}×`;
    zoomOut.disabled = state.zoom <= ZMIN + 1e-6;
    zoomIn.disabled = state.zoom >= ZMAX - 1e-6;
    zoomReset.disabled = state.zoom <= ZMIN + 1e-6;
  }
  function setZoom(z, cx, cy) {
    const g = geometry();
    const nz = Math.min(ZMAX, Math.max(ZMIN, z));
    if (cx == null) {
      cx = g.w / 2;
      cy = g.h / 2;
    }
    const u = (cx - state.tx) / g.s;
    const v = (cy - state.ty) / g.s;
    state.zoom = nz;
    const s = g.base * nz;
    state.tx = cx - u * s;
    state.ty = cy - v * s;
    applyTransform();
    emit('zoom', { zoom: state.zoom });
  }
  const zoomBy = (f, cx, cy) => setZoom(state.zoom * f, cx, cy);

  function applySplit() {
    const s = state.view === 'toggle' ? (state.showing === 'tesela' ? 100 : 0) : state.split;
    stage.style.setProperty('--tc-split', `${s}%`);
    const n = Math.round(state.split);
    divider.setAttribute('aria-valuenow', String(n));
    divider.setAttribute('aria-valuetext', t('dividerValue', { n }));
    labelT.classList.toggle('is-faded', state.view === 'split' && state.split < 18);
    labelW.classList.toggle('is-faded', state.view === 'split' && state.split > 82);
  }
  function setSplit(v, user = true) {
    state.split = Math.min(100, Math.max(0, v));
    if (user) state.interacted = true;
    applySplit();
    emit('split', { split: state.split });
  }
  function flip() {
    state.showing = state.showing === 'tesela' ? 'webp' : 'tesela';
    state.interacted = true;
    applySplit();
    renderText();
    emit('flip', { showing: state.showing });
  }

  function emit(type, detail) {
    options.onEvent?.(type, detail);
    el.dispatchEvent(new CustomEvent(`tesela-compare:${type}`, { detail, bubbles: true }));
  }

  // ------------------------------------------------------------ decoding
  async function ensureDecoded(img) {
    let d = state.decoded.get(img.id);
    if (d) return d.promise;
    d = { status: 'loading' };
    state.decoded.set(img.id, d);
    d.promise = (async () => {
      if (img.custom) return d; // already filled by the encoder
      try {
        if (typeof WebAssembly !== 'object' || options.forceFallback) throw new Error('WebAssembly unavailable');
        const out = await decodeClient.call({ type: 'decode', wasm: res(M.tesela.decoder.file), url: res(img.tesela.file) });
        if (out.width !== img.width || out.height !== img.height) throw new Error('dimensions differ from manifest');
        if (out.bytes !== img.tesela.bytes) throw new Error('.tsl size differs from manifest');
        d.node = rgbaToCanvas(out.rgba, out.width, out.height);
        Object.assign(d, { status: 'live', decodeMs: out.decodeMs, fetchWasmMs: out.fetchWasmMs, compileMs: out.compileMs });
      } catch (err) {
        console.warn('[tesela-compare] live decode failed, using the pre-decoded fallback:', err);
        const im = new Image();
        im.alt = '';
        im.decoding = 'async';
        im.src = res(img.tesela.fallback.file);
        try {
          await im.decode();
          d.node = im;
          d.status = 'fallback';
        } catch {
          d.status = 'error';
        }
      }
      if (current() === img) showTesela();
      return d;
    })();
    if (current() === img) showTesela();
    return d.promise;
  }
  // Decodes the current .tsl again (same file, warm decoder) and shows the new time next to the first one.
  async function redecode() {
    const img = current();
    const d = state.decoded.get(img.id);
    if (!d || d.status !== 'live' || img.custom) return;
    redecodeBtn.disabled = true;
    try {
      const out = await decodeClient.call({ type: 'decode', wasm: res(M.tesela.decoder.file), url: res(img.tesela.file) });
      d.firstMs ??= d.decodeMs;
      d.decodeMs = out.decodeMs;
      emit('redecode', { ms: out.decodeMs });
    } catch (err) {
      console.warn('[tesela-compare] decode again failed:', err);
    } finally {
      redecodeBtn.disabled = false;
      renderText();
    }
  }
  function rgbaToCanvas(rgba, w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const data = rgba instanceof Uint8ClampedArray ? rgba : new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, rgba.byteLength);
    c.getContext('2d').putImageData(new ImageData(data, w, h), 0, 0);
    c.setAttribute('aria-hidden', 'true');
    return c;
  }
  function showTesela() {
    const d = state.decoded.get(current().id);
    const status = d?.status || (state.visible ? 'loading' : 'waiting');
    el.setAttribute('data-tesela', status);
    teselaHolder.replaceChildren(...(d?.node && d.status !== 'loading' ? [d.node] : []));
    if (d && (d.status === 'live' || d.status === 'fallback') && !state.introDone) intro();
    renderText();
  }
  function intro() {
    state.introDone = true;
    if (reducedMotion() || state.interacted || state.view !== 'split') return;
    const start = performance.now();
    const step = (now) => {
      if (state.interacted) return;
      const k = Math.min(1, (now - start) / 1100);
      setSplit(50 + Math.sin(k * Math.PI * 2) * 9 * (1 - k), false);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ------------------------------------------------------------ text rendering (language-aware)
  function renderText() {
    const img = current();
    const T = img.tesela;
    const mode = otherFallbackMode();
    const W = img.modes[mode]?.webp;
    const isOwn = !!img.custom;
    el.setAttribute('data-mode', state.mode);
    el.setAttribute('data-view', state.view);
    el.setAttribute('data-image', img.id);
    // toolbar
    imageGroup.setAttribute('aria-label', t('imagePick'));
    // Reuse the buttons so focus survives a re-render.
    const btns = state.images.map((i) => {
      let b = imageGroup.querySelector(`[data-image="${i.id}"]`);
      if (!b) b = h('button', { type: 'button', class: 'tc-seg-btn', 'data-image': i.id, onclick: () => api.setImage(i.id) });
      b.textContent = L(i.short || i.title);
      b.title = L(i.title);
      b.setAttribute('aria-pressed', String(i === img));
      return b;
    });
    if (btns.some((b, k) => imageGroup.children[k] !== b) || imageGroup.children.length !== btns.length) imageGroup.replaceChildren(...btns);
    imageGroup.hidden = state.images.length < 2;
    imageSelect.hidden = state.images.length < 2;
    imageSelect.setAttribute('aria-label', t('imagePick'));
    const opts = state.images.map((i) => {
      const o = imageSelect.querySelector(`option[value="${i.id}"]`) || h('option', { value: i.id });
      o.textContent = L(i.short || i.title);
      return o;
    });
    if (opts.some((o, k) => imageSelect.options[k] !== o) || imageSelect.options.length !== opts.length) imageSelect.replaceChildren(...opts);
    imageSelect.value = img.id;
    modeGroup.setAttribute('aria-label', t('mode'));
    for (const m of MODES) {
      modeBtns[m].textContent = t(m);
      modeBtns[m].setAttribute('aria-pressed', String(state.mode === m));
    }
    viewBtn.textContent = t('toggle');
    viewBtn.setAttribute('aria-pressed', String(state.view === 'toggle'));
    // stage
    stage.setAttribute('aria-label', `${t(state.view === 'split' ? 'stage' : 'stageToggle')}: ${L(img.title)}. ${L(img.alt)}`);
    help.textContent = t('stageHelp');
    divider.setAttribute('aria-label', t('divider'));
    divider.hidden = state.view !== 'split';
    toggleBtn.hidden = state.view !== 'toggle';
    toggleBtn.textContent = state.showing === 'tesela' ? t('showWebp') : t('showTesela');
    zoomBar.setAttribute('aria-label', t('zoomLevel'));
    zoomIn.setAttribute('aria-label', t('zoomIn'));
    zoomOut.setAttribute('aria-label', t('zoomOut'));
    zoomReset.textContent = t('zoomReset');
    const qW = W ? (isOwn ? `q${fmt(W.quality, 2)}` : `q${W.quality}`) : '';
    labelT.textContent = `Tesela · ${kb(T.bytes)} · q${T.quality}`;
    labelW.textContent = W ? `WebP · ${kb(W.bytes)} · ${qW}` : 'WebP · —';
    labelT.hidden = state.view === 'toggle' && state.showing !== 'tesela';
    labelW.hidden = state.view === 'toggle' && state.showing !== 'webp';
    const d = state.decoded.get(img.id);
    const status = d?.status || (state.visible ? 'loading' : 'waiting');
    busy.querySelector('.tc-busy-text').textContent = status === 'waiting' ? t('waiting') : status === 'error' ? t('error') : t('decoding');
    busy.hidden = !(status === 'loading' || status === 'waiting' || status === 'error');
    if (status === 'live') {
      const shown = d.firstMs != null ? t('decodedAgain', { ms: ms(d.decodeMs), first: ms(d.firstMs) }) : ms(d.decodeMs);
      live.textContent = t('decodedLive', { ms: shown });
      live.title = d.fetchWasmMs != null ? t('decodedLiveTitle', { fetch: ms(d.fetchWasmMs), compile: ms(d.compileMs) }) : '';
    } else if (status === 'fallback') {
      live.textContent = t('fallback');
      live.title = '';
    } else live.textContent = status === 'error' ? t('error') : '';
    live.setAttribute('data-status', status);
    redecodeBtn.hidden = status !== 'live' || !!img.custom;
    redecodeBtn.replaceChildren(h('span', { class: 'tc-long' }, t('redecode')), h('span', { class: 'tc-short', 'aria-hidden': 'true' }, t('redecodeShort')));
    redecodeBtn.setAttribute('aria-label', t('redecode'));
    applySplit();

    // facts
    const ts = fmt(T.metrics.ssimulacra2, 1);
    if (state.mode === 'equalSize' || !img.modes.equalQuality?.webp) {
      if (state.mode === 'equalQuality') {
        headline.textContent = t('noEqualQuality', { ts });
      } else {
        headline.textContent = t('headEqualSize', { tb: kb(T.bytes), wb: kb(W.bytes), ts, ws: fmt(W.metrics.ssimulacra2, 1) });
      }
      const nl = img.modes.equalSize.nextLarger;
      subline.textContent = state.mode === 'equalSize' && nl
        ? t('nextLarger', { q: isOwn ? fmt(nl.quality, 2) : nl.quality, b: kb(nl.bytes), p: signed(((nl.bytes - T.bytes) / T.bytes) * 100), s: fmt(nl.metrics.ssimulacra2, 1) })
        : '';
    } else {
      const p = ((W.bytes - T.bytes) / T.bytes) * 100;
      const pct = p >= 0 ? t('more', { n: pctAbs(p) }) : t('less', { n: pctAbs(p) });
      headline.textContent = t('headEqualQuality', { ts, wb: kb(W.bytes), tb: kb(T.bytes), pct });
      subline.textContent = '';
    }
    subline.hidden = !subline.textContent;
    const ruleText = isOwn ? t('ownRule') : L(M.rules[mode]);
    const tParams = `q${T.quality} · ${t('effort')} ${T.effort} · ${T.tune}${T.formatVersion ? ` · v${T.formatVersion}` : ''}${T.chroma ? ` · ${T.chroma}` : ''}`;
    const wParams = W ? (isOwn ? `${qW} · ${t('browserWebp')}` : `q${W.quality} · ${t('method')} ${W.method} · libwebp ${M.webp.libwebp}`) : '—';
    const wm = W?.metrics;
    const sizeCell = (F) => [h('strong', {}, kb(F.bytes)), h('span', { class: 'tc-bytes' }, bytes(F.bytes))];
    fillTable(table, t('figures'), [
      [t('weight'), sizeCell(T), W ? sizeCell(W) : '—'],
      [t('s2'), fmt(T.metrics.ssimulacra2, 2), wm ? fmt(wm.ssimulacra2, 2) : '—'],
      [t('psnr'), `${fmt(T.metrics.psnr, 2)} dB`, wm ? `${fmt(wm.psnr, 2)} dB` : '—'],
    ], true);
    fillTable(moreTable, t('moreFigures'), [
      [t('params'), tParams, wParams],
      [t('ssim'), fmt(T.metrics.ssim_y, 4), wm ? fmt(wm.ssim_y, 4) : '—'],
      [t('dims'), `${img.width}×${img.height}`, W ? `${img.width}×${img.height}` : '—'],
      [t('decodeHere'), status === 'live' ? ms(d.decodeMs) : '—', t('byBrowser')],
    ], false);
    moreSummary.textContent = t('details');
    rule.replaceChildren(h('strong', {}, `${t('ruleLabel')}: `), ruleText);
    glossary.replaceChildren(
      h('dt', {}, t('s2')),
      h('dd', {}, t('s2Help')),
      h('dt', {}, t('psnr')),
      h('dd', {}, t('psnrHelp')),
      h('dt', {}, t('ssim')),
      h('dd', {}, t('ssimHelp')),
    );
    measured.textContent = isOwn ? t('ownMeasured') : t('measured', { webpdec: `libwebp ${M.webp.libwebp}` });
    // downloads
    const dl = [];
    const link = (href, text, name) => h('a', { href, download: name || true }, text);
    if (isOwn) {
      if (img.tesela.url) dl.push(link(img.tesela.url, `.tsl · ${bytes(T.bytes)}`, 'tu-imagen.tsl'));
      if (W?.url) dl.push(link(W.url, `.webp · ${bytes(W.bytes)}`, 'tu-imagen.webp'));
    } else {
      dl.push(link(res(T.file), `${T.file.split('/').pop()} · ${bytes(T.bytes)}`));
      if (W) dl.push(link(res(W.file), `${W.file.split('/').pop()} · ${bytes(W.bytes)}`));
      dl.push(link(res(img.original.file), `${t('original')} · ${bytes(img.original.bytes)}`));
    }
    downloads.replaceChildren(h('span', { class: 'tc-dl-label' }, `${t('downloads')}:`), ...dl.flatMap((a, i) => (i ? [' · ', a] : [a])));
    if (!isOwn && img.credit) downloads.append(h('span', { class: 'tc-credit' }, `${t('credit')}: ${img.credit}.`));
    // caveat: one image; README BD-rate range visible, every set in the details
    const parts = M.readme.rows.map((r) =>
      t('caveatRow', { p: signed(r.tesela, 1), set: r.set.split(' / ')[lang() === 'en' ? 1 : 0] || r.set }),
    );
    const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}${t('and')}${parts.at(-1)}` : parts.join('');
    sets.textContent = t('setsList', { rows: list });
    const vals = M.readme.rows.map((r) => r.tesela);
    const readmeLink = h('a', { href: M.readme.url, target: '_blank', rel: 'noreferrer' }, t('readme'));
    if (vals.every((v) => v < 0)) {
      caveat.replaceChildren(t('caveatRange', { lo: pctAbs(Math.max(...vals), 1), hi: pctAbs(Math.min(...vals), 1), n: vals.length }), ' ', readmeLink);
    } else {
      caveat.replaceChildren(t('caveat', { rows: list }), ' ', readmeLink);
    }
    links.replaceChildren(
      h('a', { class: 'tc-link', href: M.links.tool, target: '_blank', rel: 'noreferrer' }, t('tool')),
      h('a', { class: 'tc-link', href: M.links.github, target: '_blank', rel: 'noreferrer' }, t('github')),
      own.root,
    );
    own.render();
  }

  function fillTable(tbl, caption, rows) {
    tbl.setAttribute('aria-label', caption);
    const kids = [];
    kids.push(
      h('thead', {},
        h('tr', {},
          h('th', { scope: 'col' }, h('span', { class: 'tc-sr' }, t('metric'))),
          h('th', { scope: 'col', class: 'tc-col-tesela' }, 'Tesela'),
          h('th', { scope: 'col', class: 'tc-col-webp' }, 'WebP'),
        ),
      ),
    );
    kids.push(h('tbody', {}, rows.map(([k, a, b]) => h('tr', {}, h('th', { scope: 'row' }, k), h('td', {}, a), h('td', {}, b)))));
    tbl.replaceChildren(...kids);
  }

  // ------------------------------------------------------------ image / mode switching
  function showWebp() {
    const W = webpFor() || current().modes.equalSize.webp;
    const src = W.url || res(W.file);
    if (webpImg.getAttribute('src') !== src) webpImg.src = src;
  }
  function refresh() {
    showWebp();
    showTesela();
    applyTransform();
  }

  // ------------------------------------------------------------ input: divider
  const splitFromX = (clientX) => {
    const r = stage.getBoundingClientRect();
    return ((clientX - r.left) / r.width) * 100;
  };
  on(divider, 'keydown', (e) => {
    const big = e.shiftKey ? 10 : 2;
    const map = { ArrowLeft: -big, ArrowDown: -big, ArrowRight: big, ArrowUp: big, PageDown: -10, PageUp: 10 };
    if (e.key in map) setSplit(Math.round(state.split) + map[e.key]);
    else if (e.key === 'Home') setSplit(0);
    else if (e.key === 'End') setSplit(100);
    else return;
    e.preventDefault();
    e.stopPropagation();
  });

  // ------------------------------------------------------------ input: stage pointer (divider drag, pan, pinch, tap)
  const pointers = new Map();
  let gesture = null;
  on(stage, 'pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('button, .tc-zoom')) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      stage.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic or already-released pointer: keep going without capture */
    }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      gesture = { type: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: state.zoom };
      return;
    }
    const onDivider = !!e.target.closest('.tc-divider');
    if (state.view === 'split' && (onDivider || state.zoom <= 1.001)) {
      gesture = { type: 'divider', x0: e.clientX, y0: e.clientY, moved: false };
      if (!onDivider && e.pointerType !== 'touch') setSplit(splitFromX(e.clientX));
      if (onDivider) divider.focus({ preventScroll: true });
    } else {
      gesture = { type: 'pan', x0: e.clientX, y0: e.clientY, tx0: state.tx, ty0: state.ty, moved: false };
    }
  });
  on(stage, 'pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return;
    if (gesture.type === 'pinch' && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const r = stage.getBoundingClientRect();
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      setZoom(gesture.z0 * (d / gesture.d0), (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      state.interacted = true;
    } else if (gesture.type === 'divider') {
      if (Math.abs(e.clientX - gesture.x0) > 3) gesture.moved = true;
      if (gesture.moved || e.pointerType !== 'touch') setSplit(splitFromX(e.clientX));
    } else if (gesture.type === 'pan') {
      const dx = e.clientX - gesture.x0;
      const dy = e.clientY - gesture.y0;
      if (Math.hypot(dx, dy) > 4) gesture.moved = true;
      state.tx = gesture.tx0 + dx;
      state.ty = gesture.ty0 + dy;
      applyTransform();
    }
  });
  const end = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (gesture?.type === 'divider' && e.type === 'pointerup' && !gesture.moved && e.pointerType === 'touch') setSplit(splitFromX(e.clientX));
    if (gesture?.type === 'pan' && e.type === 'pointerup' && !gesture.moved && state.view === 'toggle') flip();
    if (pointers.size < 2 && gesture?.type === 'pinch') {
      // continue as pan with the remaining finger
      const rest = [...pointers.values()][0];
      gesture = rest ? { type: 'pan', x0: rest.x, y0: rest.y, tx0: state.tx, ty0: state.ty, moved: true } : null;
      return;
    }
    if (!pointers.size) gesture = null;
  };
  on(stage, 'pointerup', end);
  on(stage, 'pointercancel', end);
  on(stage, 'lostpointercapture', end);
  on(
    stage,
    'wheel',
    (e) => {
      // Plain wheel scrolls the page until the user has zoomed in; Ctrl/⌘ + wheel (and trackpad pinch) zooms.
      if (!(e.ctrlKey || e.metaKey || state.zoom > 1.001)) return;
      e.preventDefault();
      const r = stage.getBoundingClientRect();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomBy(Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0025)), e.clientX - r.left, e.clientY - r.top);
      state.interacted = true;
    },
    { passive: false },
  );
  on(stage, 'keydown', (e) => {
    if (e.target !== stage) return;
    const step = 40;
    if (e.key === '+' || e.key === '=') zoomBy(2);
    else if (e.key === '-' || e.key === '_') zoomBy(0.5);
    else if (e.key === '0') setZoom(1);
    else if ((e.key === ' ' || e.key === 'Enter' || e.key === 't') && state.view === 'toggle') flip();
    else if (e.key.startsWith('Arrow') && state.zoom > 1.001) {
      state.tx += e.key === 'ArrowLeft' ? step : e.key === 'ArrowRight' ? -step : 0;
      state.ty += e.key === 'ArrowUp' ? step : e.key === 'ArrowDown' ? -step : 0;
      applyTransform();
    } else if (e.key.startsWith('Arrow') && state.view === 'split' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      setSplit(Math.round(state.split) + (e.key === 'ArrowLeft' ? -2 : 2));
    } else return;
    e.preventDefault();
  });

  // ------------------------------------------------------------ layout, language, visibility
  const ro = new ResizeObserver(() => applyTransform());
  ro.observe(stage);
  cleanups.push(() => ro.disconnect());
  const mo = new MutationObserver(() => renderText());
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  cleanups.push(() => mo.disconnect());
  const startDecoding = () => {
    state.visible = true;
    ensureDecoded(current());
  };
  if (state.visible || !('IntersectionObserver' in window)) startDecoding();
  else {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          io.disconnect();
          startDecoding();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    cleanups.push(() => io.disconnect());
  }
  function setStageRatio() {
    const img = current();
    stage.style.aspectRatio = `${img.width} / ${img.height}`;
    el.style.setProperty('--tc-ratio', String(img.width / img.height));
  }

  // ------------------------------------------------------------ «Codifica tu imagen»
  function buildOwnPanel() {
    const fileInput = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/avif', class: 'tc-sr', id: `${id}-file` });
    const openBtn = h('button', { type: 'button', class: 'tc-own-open', 'aria-expanded': 'false', 'aria-controls': `${id}-own` });
    const intro = h('p', { class: 'tc-own-intro' });
    const pick = h('label', { class: 'tc-own-pick', for: `${id}-file` });
    const dropText = h('span', { class: 'tc-own-drop-text' });
    const status = h('p', { class: 'tc-own-status', role: 'status', 'aria-live': 'polite' });
    const drop = h('div', { class: 'tc-own-drop' }, fileInput, pick, dropText);
    const body = h('div', { class: 'tc-own-body', id: `${id}-own`, hidden: true }, intro, drop, status);
    const root = h('div', { class: 'tc-own' }, openBtn, body);
    let statusMsg = null;
    let busyOwn = false;
    openBtn.addEventListener('click', () => {
      const open = body.hidden;
      body.hidden = !open;
      openBtn.setAttribute('aria-expanded', String(open));
      // Nothing is downloaded until a file is chosen: the 925 KB encoder is fetched by run().
    });
    fileInput.addEventListener('change', () => fileInput.files[0] && run(fileInput.files[0]));
    drop.addEventListener('dragover', (e) => {
      e.preventDefault();
      drop.classList.add('is-over');
    });
    drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
    drop.addEventListener('drop', (e) => {
      e.preventDefault();
      drop.classList.remove('is-over');
      const f = e.dataTransfer?.files?.[0];
      if (f) run(f);
    });
    const say = (key, vars) => {
      statusMsg = [key, vars];
      render();
    };
    function render() {
      openBtn.textContent = t('ownOpen');
      intro.textContent = t('ownIntro');
      pick.textContent = t('ownPick');
      dropText.textContent = t('ownDrop');
      status.textContent = statusMsg ? t(statusMsg[0], statusMsg[1]) + (statusMsg[2] ? ` ${statusMsg[2]}` : '') : '';
      fileInput.disabled = busyOwn;
    }
    async function run(file) {
      if (busyOwn) return;
      busyOwn = true;
      encodeClient ||= createWorkerClient(options.workerUrl || res('tesela-worker.js'));
      const enc = encodeClient;
      let timer;
      try {
        const bmp = await createImageBitmap(file);
        let w = bmp.width;
        let hgt = bmp.height;
        const scale = Math.min(1, Math.sqrt(OWN_MAX_PIXELS / (w * hgt)));
        w = Math.max(1, Math.round(w * scale));
        hgt = Math.max(1, Math.round(hgt * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = hgt;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, w, hgt);
        ctx.drawImage(bmp, 0, 0, w, hgt);
        bmp.close?.();
        const src = new Uint8Array(ctx.getImageData(0, 0, w, hgt).data.buffer);
        const scaledNote = scale < 1 ? t('ownScaled', { w, h: hgt }) : '';
        const encUrl = res(M.tesela.encoder.web);
        say('ownLoading', { kb: `${Math.round(M.tesela.encoder.bytes / 1000)} KB` });
        await enc.call({ type: 'load', wasm: encUrl });
        const eta = Math.max(2, Math.round(((w * hgt) / 1e6) * 4.5));
        const t0 = performance.now();
        const tick = () => {
          say('ownEncoding', { t: Math.round((performance.now() - t0) / 1000), eta });
          statusMsg[2] = scaledNote;
          render();
        };
        tick();
        timer = setInterval(tick, 500);
        const encoded = await enc.call({ type: 'encode', wasm: encUrl, rgba: src.slice(), width: w, height: hgt, quality: OWN_QUALITY, effort: 4, tune: 0 });
        clearInterval(timer);
        // WebP from the browser's own encoder: real files at q = 0.00 … 1.00 (step 0.05), each decoded and measured.
        const qs = Array.from({ length: 21 }, (_, i) => Math.round(i * 5) / 100);
        const rows = [];
        for (let i = 0; i < qs.length; i++) {
          say('ownWebp', { i: i + 1, n: qs.length });
          const blob = await new Promise((r) => c.toBlob(r, 'image/webp', qs[i]));
          if (!blob || blob.type !== 'image/webp') throw Object.assign(new Error('nowebp'), { code: 'nowebp' });
          const back = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
          const c2 = document.createElement('canvas');
          c2.width = w;
          c2.height = hgt;
          const x2 = c2.getContext('2d', { willReadFrequently: true });
          x2.drawImage(back, 0, 0);
          back.close?.();
          const out = new Uint8Array(x2.getImageData(0, 0, w, hgt).data.buffer);
          const m = await enc.call({ type: 'metrics', wasm: encUrl, a: src, b: out, width: w, height: hgt });
          rows.push({ quality: qs[i], bytes: blob.size, blob, metrics: m.metrics });
        }
        const tBytes = encoded.tsl.length;
        const sizeC = rows.filter((r) => r.bytes <= tBytes);
        const eqSize = sizeC.length ? sizeC.reduce((a, b) => (b.quality > a.quality ? b : a)) : rows.reduce((a, b) => (b.bytes < a.bytes ? b : a));
        const qualC = rows.filter((r) => r.metrics.ssimulacra2 >= encoded.metrics.ssimulacra2);
        const eqQual = qualC.length ? qualC.reduce((a, b) => (b.bytes < a.bytes ? b : a)) : null;
        const above = rows.filter((r) => r.bytes > tBytes).reduce((a, b) => (!a || b.bytes < a.bytes ? b : a), null);
        const toW = (r) => r && { url: URL.createObjectURL(r.blob), bytes: r.bytes, quality: r.quality, metrics: r.metrics };
        const old = state.images.find((i) => i.id === 'own');
        if (old) {
          for (const m of MODES) if (old.modes[m]?.webp?.url) URL.revokeObjectURL(old.modes[m].webp.url);
          if (old.tesela.url) URL.revokeObjectURL(old.tesela.url);
        }
        const entry = {
          id: 'own',
          custom: true,
          title: { es: STR.ownTitle[0], en: STR.ownTitle[1] },
          alt: { es: '', en: '' },
          width: w,
          height: hgt,
          tesela: {
            bytes: tBytes,
            quality: OWN_QUALITY,
            effort: 4,
            tune: 'balanced',
            metrics: encoded.metrics,
            url: URL.createObjectURL(new Blob([encoded.tsl], { type: 'application/octet-stream' })),
          },
          modes: {
            equalSize: { webp: toW(eqSize), nextLarger: above && { quality: above.quality, bytes: above.bytes, metrics: above.metrics } },
            equalQuality: { webp: toW(eqQual) },
          },
        };
        state.images = state.images.filter((i) => i.id !== 'own').concat(entry);
        state.decoded.set('own', {
          status: 'live',
          node: rgbaToCanvas(encoded.decoded, w, hgt),
          decodeMs: encoded.decodeMs,
          promise: Promise.resolve(),
        });
        say('ownDone');
        statusMsg[2] = `Tesela ${ms(encoded.encodeMs)}. ${scaledNote}`.trim();
        api.setImage('own');
      } catch (err) {
        clearInterval(timer);
        if (err.code === 'nowebp') say('ownNoWebp');
        else say('ownError', { e: err.message || String(err) });
      } finally {
        busyOwn = false;
        render();
      }
    }
    return { root, render };
  }

  // ------------------------------------------------------------ public API
  const api = {
    el,
    get state() {
      return { image: current().id, mode: state.mode, view: state.view, split: state.split, zoom: state.zoom, showing: state.showing, tesela: state.decoded.get(current().id)?.status || 'waiting' };
    },
    manifest: M,
    setMode(m) {
      if (!MODES.includes(m)) return;
      state.mode = m;
      showWebp();
      renderText();
      emit('mode', { mode: m });
    },
    setView(v) {
      state.view = v === 'toggle' ? 'toggle' : 'split';
      state.showing = 'tesela';
      renderText();
      emit('view', { view: state.view });
    },
    setImage(imageId) {
      const img = state.images.find((i) => i.id === imageId);
      if (!img) return;
      state.image = img;
      state.zoom = 1;
      state.tx = state.ty = 0;
      setStageRatio();
      refresh();
      if (state.visible) ensureDecoded(img);
      emit('image', { image: img.id });
    },
    setSplit: (v) => setSplit(v),
    setZoom: (z) => setZoom(z),
    /** Starts decoding now (e.g. when the adventure reaches the «comparador» beat). */
    activate: startDecoding,
    whenDecoded: () => ensureDecoded(current()),
    destroy() {
      cleanups.forEach((f) => f());
      decodeClient.terminate();
      encodeClient?.terminate();
      el.replaceChildren();
      el.classList.remove('tc');
    },
  };
  setStageRatio();
  refresh();
  el.setAttribute('data-state', 'ready');
  emit('ready', { images: state.images.map((i) => i.id) });
  return api;
}

/** Mounts every [data-tesela-compare] element (used by tesela.html and the test page). */
export function autoMount(root = document) {
  return Promise.all([...root.querySelectorAll('[data-tesela-compare]')].map((el) => mountComparator(el, { manifestUrl: el.dataset.teselaCompare || undefined })));
}
