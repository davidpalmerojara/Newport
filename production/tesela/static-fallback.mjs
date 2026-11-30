// Writes the no-JavaScript fallback of the comparator into tesela.html (between the
// <!-- tesela-compare:static --> markers) from the manifest's default image, so the
// static numbers can never drift from the files. Called by build-compare.mjs;
// `node production/tesela/static-fallback.mjs --check` fails if tesela.html is stale.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const START = '<!-- tesela-compare:static -->';
const END = '<!-- /tesela-compare:static -->';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const es2 = (n) => n.toFixed(2).replace('.', ',');

export function staticFallback(manifest, base = 'assets/tesela-compare/') {
  const img = manifest.images[0];
  const T = img.tesela;
  const W = img.modes.equalSize.webp;
  const lib = manifest.webp.libwebp.split('.').slice(0, 2).join('.');
  const pad = '          ';
  return `${START}
${pad}<figure class="tc-static">
${pad}  <img
${pad}    src="${base}${W.file}"
${pad}    width="${img.width}"
${pad}    height="${img.height}"
${pad}    alt="${esc(img.alt.es)} (WebP)"
${pad}  />
${pad}  <figcaption>
${pad}    <span
${pad}      data-es="WebP (libwebp ${lib}, método ${W.method}, calidad ${W.quality}) con el mismo peso que el archivo de Tesela (calidad ${T.quality}):"
${pad}      data-en="WebP (libwebp ${lib}, method ${W.method}, quality ${W.quality}) with the same weight as the Tesela file (quality ${T.quality}):"
${pad}      >WebP (libwebp ${lib}, método ${W.method}, calidad ${W.quality}) con el mismo peso que el archivo de Tesela (calidad ${T.quality}):</span
${pad}    >
${pad}    <data value="${W.bytes}">${W.bytes} B</data> /
${pad}    <data value="${T.bytes}">${T.bytes} B</data>. SSIMULACRA2:
${pad}    <data value="${W.metrics.ssimulacra2.toFixed(2)}">${es2(W.metrics.ssimulacra2)}</data> (WebP) /
${pad}    <data value="${T.metrics.ssimulacra2.toFixed(2)}">${es2(T.metrics.ssimulacra2)}</data> (Tesela).
${pad}    <span
${pad}      data-es="Sin JavaScript el navegador no puede decodificar el .tsl."
${pad}      data-en="Without JavaScript the browser cannot decode the .tsl."
${pad}      >Sin JavaScript el navegador no puede decodificar el .tsl.</span
${pad}    >
${pad}    <a href="${base}${T.fallback.file}"
${pad}      ><span data-es="Ver la decodificación de Tesela" data-en="See Tesela’s decode"
${pad}        >Ver la decodificación de Tesela</span
${pad}      ></a
${pad}    >
${pad}    ·
${pad}    <a href="${base}${T.file}" download
${pad}      ><span data-es="Descargar el .tsl" data-en="Download the .tsl">Descargar el .tsl</span></a
${pad}    >
${pad}  </figcaption>
${pad}</figure>
${pad}${END}`;
}

export function updatePage(manifest, { check = false, file = path.join(root, 'tesela.html') } = {}) {
  const html = fs.readFileSync(file, 'utf8');
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a < 0 || b < a) throw new Error(`${path.basename(file)} has no ${START} … ${END} block`);
  const next = html.slice(0, a) + staticFallback(manifest) + html.slice(b + END.length);
  if (check) return next === html;
  fs.writeFileSync(file, next);
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/tesela-compare/manifest.json'), 'utf8'));
  const check = process.argv.includes('--check');
  const ok = updatePage(manifest, { check });
  if (check && !ok) {
    console.error('tesela.html static fallback is stale: run node production/tesela/static-fallback.mjs');
    process.exit(1);
  }
  console.log(check ? 'tesela.html static fallback matches the manifest.' : 'Updated the static fallback in tesela.html.');
}
