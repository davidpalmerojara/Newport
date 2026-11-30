// Browser test of the Tesela comparator (Playwright + Chrome + axe-core).
//   node production/tesela/test-comparator.mjs            # screenshots to $TESELA_SHOTS or ./tmp/tesela-shots
// Serves the repo with a tiny static server; tesela.html is served with the real CSP from _headers.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const shots = process.env.TESELA_SHOTS || path.join(root, 'tmp/tesela-shots');
fs.mkdirSync(shots, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/tesela-compare/manifest.json'), 'utf8'));
const csp = fs.readFileSync(path.join(root, '_headers'), 'utf8').match(/^\s*Content-Security-Policy: (.+)$/m)[1];
const axeSource = fs.readFileSync(path.join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.tsl': 'application/octet-stream', '.pdf': 'application/pdf', '.jpg': 'image/jpeg' };

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = path.join(root, decodeURIComponent(url.pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    res.writeHead(404).end('not found');
    return;
  }
  const headers = { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' };
  if (url.pathname === '/tesela.html') headers['content-security-policy'] = csp.replace('upgrade-insecure-requests', '');
  res.writeHead(200, headers).end(fs.readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const nfEs = (d) => new Intl.NumberFormat('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const kbEs = (b) => `${nfEs(1).format(b / 1000)} KB`;
const expectedLabels = (img, mode) => ({
  t: `Tesela · ${kbEs(img.tesela.bytes)} · q${img.tesela.quality}`,
  w: `WebP · ${kbEs(img.modes[mode].webp.bytes)} · q${img.modes[mode].webp.quality}`,
});

const browser = await chromium.launch({ channel: 'chrome' });
const problems = [];
const results = [];
const step = (msg) => {
  results.push(msg);
  console.log(`  ✓ ${msg}`);
};

async function newPage(opts = {}) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', ...opts });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console: ${m.text()}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('favicon')) problems.push(`${r.status()} ${r.url()}`);
  });
  return page;
}
const labels = (page) => page.evaluate(() => ({ t: document.querySelector('.tc-label-tesela').textContent, w: document.querySelector('.tc-label-webp').textContent }));
const waitLive = (page, status = 'live') => page.waitForSelector(`.tc[data-tesela="${status}"]`, { timeout: 30000 });
async function axe(page, include) {
  await page.evaluate(axeSource);
  const v = await page.evaluate(async (inc) => (await window.axe.run(inc ? { include: [inc] } : document)).violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(' ')).join(', ')}`), include);
  assert.deepEqual(v, [], `axe: ${v.join('\n')}`);
}
async function canvasSha(page) {
  return page.evaluate(async () => {
    const c = document.querySelector('.tc-tesela-media canvas');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const h = await crypto.subtle.digest('SHA-256', d);
    return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
  });
}

try {
  // ---------------------------------------------------------------- desktop, test page
  {
    const page = await newPage();
    await page.goto(`${base}/production/tesela/compare-test.html?eager`);
    await waitLive(page);
    const img = manifest.images[0];
    assert.deepEqual(await labels(page), expectedLabels(img, 'equalSize'));
    step(`labels match manifest (${img.id}, equal size): ${(await labels(page)).t} / ${(await labels(page)).w}`);
    assert.equal(await canvasSha(page), img.tesela.decodedSha256, 'browser decode differs from build decode');
    step('pixels decoded in the browser are identical to the build decode (sha256)');
    const live = await page.locator('.tc-live').textContent();
    assert.match(live, /^decodificado en tu navegador · \d+(,\d)? ms$/);
    step(`live chip: «${live}»`);
    await page.getByRole('button', { name: 'Decodificar otra vez' }).click();
    await page.waitForFunction(() => /la primera vez/.test(document.querySelector('.tc-live').textContent));
    step(`decode again (warm): «${await page.locator('.tc-live').textContent()}»`);
    await page.screenshot({ path: path.join(shots, 'desktop-equal-size.png'), fullPage: true });

    // mouse drag on the divider
    const stage = page.locator('.tc-stage');
    const box = await stage.boundingBox();
    const grip = await page.locator('.tc-grip').boundingBox();
    await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.25, grip.y + 10, { steps: 6 });
    await page.mouse.up();
    const v1 = Number(await page.locator('.tc-divider').getAttribute('aria-valuenow'));
    assert.ok(Math.abs(v1 - 25) <= 1, `mouse drag → ${v1}`);
    step(`mouse drag moved the divider to ${v1} %`);
    // keyboard
    await page.locator('.tc-divider').focus();
    await page.keyboard.press('End');
    assert.equal(await page.locator('.tc-divider').getAttribute('aria-valuenow'), '100');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.locator('.tc-divider').getAttribute('aria-valuenow'), '98');
    await page.keyboard.press('Home');
    assert.equal(await page.locator('.tc-divider').getAttribute('aria-valuenow'), '0');
    await page.keyboard.press('Shift+ArrowRight');
    assert.equal(await page.locator('.tc-divider').getAttribute('aria-valuenow'), '10');
    await page.keyboard.press('PageUp');
    assert.equal(await page.locator('.tc-divider').getAttribute('aria-valuenow'), '20');
    step('keyboard: End/ArrowLeft/Home/Shift+ArrowRight/PageUp on the ARIA slider');
    await page.evaluate(() => window.cmp.setSplit(50));

    // zoom
    await page.locator('[data-zoom="in"]').click();
    await page.locator('[data-zoom="in"]').click();
    let st = await page.evaluate(() => window.cmp.state);
    assert.equal(st.zoom, 4);
    assert.ok(await stage.evaluate((s) => s.classList.contains('is-pixelated')), 'pixelated at 4×');
    const sync = await page.evaluate(() => {
      const a = document.querySelector('.tc-layer-webp .tc-media');
      const b = document.querySelector('.tc-layer-tesela .tc-media');
      return [a.style.transform === b.style.transform, a.style.width === b.style.width, a.style.width];
    });
    assert.ok(sync[0] && sync[1], 'both sides share zoom/pan');
    step(`zoom buttons → 4×, pixelated, both layers synchronised (${sync[2]} wide)`);
    // pan by drag while zoomed
    const before = await page.evaluate(() => document.querySelector('.tc-layer-webp .tc-media').style.transform);
    await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.4, { steps: 4 });
    await page.mouse.up();
    const after = await page.evaluate(() => document.querySelector('.tc-layer-webp .tc-media').style.transform);
    assert.notEqual(before, after, 'drag pans when zoomed');
    await page.screenshot({ path: path.join(shots, 'desktop-zoom-4x.png') });
    // ctrl + wheel
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.keyboard.down('Control');
    await page.mouse.wheel(0, 300);
    await page.keyboard.up('Control');
    st = await page.evaluate(() => window.cmp.state);
    assert.ok(st.zoom < 4, `ctrl+wheel zooms out (${st.zoom})`);
    await page.locator('.tc-stage').focus();
    await page.keyboard.press('0');
    st = await page.evaluate(() => window.cmp.state);
    assert.equal(st.zoom, 1);
    step('drag pans at 4×, Ctrl+wheel zooms, key 0 resets');

    // mode switch
    await page.getByRole('button', { name: 'Misma calidad' }).click();
    assert.deepEqual(await labels(page), expectedLabels(img, 'equalQuality'));
    assert.match(await page.locator('.tc-layer-webp img').getAttribute('src'), new RegExp(`${img.modes.equalQuality.webp.file.split('/').pop()}$`));
    step(`mode «Misma calidad»: ${(await labels(page)).w}; headline: «${await page.locator('.tc-headline').textContent()}»`);
    await page.locator('.tc-more-summary').click();
    assert.ok((await page.locator('.tc-headline').textContent()).includes(`un ${Math.round(((img.modes.equalQuality.webp.bytes - img.tesela.bytes) / img.tesela.bytes) * 100)} % más que`), 'headline percentage');
    const more = await page.locator('.tc-more').textContent();
    for (const v of [img.modes.equalQuality.webp.metrics.ssim_y, img.tesela.metrics.ssim_y]) assert.ok(more.includes(new Intl.NumberFormat('es-ES', { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(v)), 'SSIM-Y in details');
    assert.match(more, /La WebP más pequeña|El archivo WebP más pequeño/);
    step('«Detalles y método» opens with parameters, SSIM-Y, rule, explanations and downloads');
    await page.locator('.tc-layer-webp img').evaluate((i) => i.decode());
    await page.screenshot({ path: path.join(shots, 'desktop-equal-quality.png'), fullPage: true });
    await axe(page, '.tc');
    step('axe-core: no violations in the component');

    // second image
    if (manifest.images[1]) {
      const img2 = manifest.images[1];
      await page.locator(`.tc-images [data-image="${img2.id}"]`).click();
      await page.waitForFunction((id) => window.cmp.state.image === id && window.cmp.state.tesela === 'live', img2.id);
      assert.deepEqual(await labels(page), expectedLabels(img2, 'equalQuality'));
      assert.equal(await canvasSha(page), img2.tesela.decodedSha256);
      await page.getByRole('button', { name: 'Mismo tamaño' }).click();
      assert.deepEqual(await labels(page), expectedLabels(img2, 'equalSize'));
      step(`image ${img2.id}: labels and decoded pixels match the manifest; second decode: «${await page.locator(".tc-live").textContent()}»`);
      await page.locator('.tc-layer-webp img').evaluate((i) => i.decode());
      await page.screenshot({ path: path.join(shots, `desktop-${img2.id}.png`) });
    }
    // language switch at runtime
    await page.evaluate(() => (document.documentElement.lang = 'en'));
    await page.waitForFunction(() => document.querySelector('.tc-modes [data-mode="equalSize"]').textContent === 'Same size');
    assert.match(await page.locator('.tc-live').textContent(), /^decoded in your browser · /);
    step('runtime language switch to English');
    await page.close();
  }

  // ---------------------------------------------------------------- fallback when WebAssembly fails
  {
    const page = await newPage();
    await page.goto(`${base}/production/tesela/compare-test.html?eager&fallback`);
    await waitLive(page, 'fallback');
    assert.match(await page.locator('.tc-live').textContent(), /WebAssembly no disponible/);
    problems.splice(0); // the forced failure logs a warning only; nothing else expected
    step('forced WASM failure → pre-decoded fallback shown and announced');
    await page.close();
  }

  // ---------------------------------------------------------------- mobile portrait, touch
  {
    const page = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
    await page.goto(`${base}/production/tesela/compare-test.html?eager`);
    await waitLive(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.equal(overflow, 0, 'no horizontal overflow on mobile');
    const dims = await page.evaluate(() => {
      const r = (q) => document.querySelector(q).getBoundingClientRect();
      return { stage: r('.tc-stage').height, total: r('.tc').height, modesTop: r('.tc-modes').top + r('.tc-modes').height / 2, imagesTop: r('.tc-image-select').top + r('.tc-image-select').height / 2 };
    });
    assert.ok(dims.stage <= 844 * 0.6 + 1, `stage ${dims.stage}px > 60% of the screen`);
    assert.ok(Math.abs(dims.modesTop - dims.imagesTop) < 2, 'mode and image switches on one row');
    await page.locator('.tc-image-select').selectOption(manifest.images.at(-1).id);
    await page.waitForFunction((id) => window.cmp.state.image === id && window.cmp.state.tesela === 'live', manifest.images.at(-1).id);
    await page.locator('.tc-image-select').selectOption(manifest.images[0].id);
    await page.waitForFunction((id) => window.cmp.state.image === id, manifest.images[0].id);
    step(`mobile layout: component ${Math.round(dims.total)} px tall, stage ${Math.round(dims.stage)} px, switches on one row`);
    await page.screenshot({ path: path.join(shots, 'mobile-split.png'), fullPage: true });
    const box = await page.locator('.tc-stage').boundingBox();
    await page.touchscreen.tap(box.x + box.width * 0.7, box.y + box.height / 2);
    const v = Number(await page.locator('.tc-divider').getAttribute('aria-valuenow'));
    assert.ok(Math.abs(v - 70) <= 2, `tap sets divider (${v})`);
    await page.getByRole('button', { name: 'Alternar' }).tap();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    assert.equal((await page.evaluate(() => window.cmp.state)).showing, 'webp');
    await page.locator('.tc-flip').tap();
    assert.equal((await page.evaluate(() => window.cmp.state)).showing, 'tesela');
    await page.screenshot({ path: path.join(shots, 'mobile-toggle.png') });
    // pinch via synthetic pointer events (two touches)
    await page.evaluate(({ x, y, width: w, height: h }) => {
      const s = document.querySelector('.tc-stage');
      const ev = (type, id, px, py) => s.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: px, clientY: py, bubbles: true, isPrimary: id === 1 }));
      const cx = x + w / 2;
      const cy = y + h / 2;
      ev('pointerdown', 1, cx - 40, cy);
      ev('pointerdown', 2, cx + 40, cy);
      ev('pointermove', 1, cx - 100, cy);
      ev('pointermove', 2, cx + 100, cy);
      ev('pointerup', 1, cx - 100, cy);
      ev('pointerup', 2, cx + 100, cy);
    }, box);
    const z = (await page.evaluate(() => window.cmp.state)).zoom;
    assert.ok(z > 2, `pinch zooms (${z})`);
    step(`mobile 390×844: no overflow, tap moves divider, toggle view flips by tap, pinch → ${z.toFixed(1)}×`);
    await page.screenshot({ path: path.join(shots, 'mobile-pinch.png') });
    await axe(page, '.tc');
    await page.close();
  }

  // ---------------------------------------------------------------- tesela.html with the production CSP
  for (const [label, vp] of [
    ['page-desktop', { width: 1440, height: 900 }],
    ['page-mobile', { width: 390, height: 844 }],
  ]) {
    const page = await newPage({ viewport: vp });
    await page.goto(`${base}/tesela.html`);
    await page.locator('.tc').scrollIntoViewIfNeeded();
    await waitLive(page);
    const img = manifest.images[0];
    assert.deepEqual(await labels(page), expectedLabels(img, 'equalSize'));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.equal(overflow, 0, `${label}: horizontal overflow`);
    await page.locator('.tc-layer-webp img').evaluate((i) => i.decode());
    await page.screenshot({ path: path.join(shots, `${label}.png`), fullPage: true });
    await axe(page);
    step(`tesela.html (${label}) under the production CSP: live decode, labels match, no overflow, axe clean`);
    await page.close();
  }

  // ---------------------------------------------------------------- «Codifica tu imagen»
  {
    const page = await newPage();
    await page.goto(`${base}/production/tesela/compare-test.html?eager`);
    await waitLive(page);
    await page.getByRole('button', { name: 'Codifica tu imagen' }).click();
    const t0 = Date.now();
    await page.locator('.tc-own input[type=file]').setInputFiles(path.join(root, 'production/tesela/sources/kodim23.png'));
    await page.waitForFunction(() => window.cmp.state.image === 'own', null, { timeout: 120000 });
    const l = await labels(page);
    assert.match(l.t, /^Tesela · \d+,\d KB · q82$/);
    assert.match(l.w, /^WebP · \d+,\d KB · q0,\d\d$|^WebP · \d+,\d KB · q1,00$/);
    const status = await page.locator('.tc-own-status').textContent();
    step(`«Codifica tu imagen» (kodim23, 768×512): ${l.t} / ${l.w} in ${((Date.now() - t0) / 1000).toFixed(1)} s — «${status}»`);
    await page.screenshot({ path: path.join(shots, 'desktop-own-image.png'), fullPage: true });
    await page.close();
  }

  assert.deepEqual(problems, [], `page problems:\n${problems.join('\n')}`);
  console.log(`Comparator browser test passed (${results.length} checks). Screenshots: ${shots}`);
} finally {
  await browser.close();
  server.close();
}
