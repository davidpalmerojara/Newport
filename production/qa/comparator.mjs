// QA 4 — the honest comparator on the home page (#comparador): the figures shown equal
// assets/tesela-compare/manifest.json (both criteria, every image), the .tsl decodes in the browser, the divider works
// from the keyboard, and it fits a phone.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, DESKTOP, MOBILE, recorder, watch, shot, settle } from './lib.mjs';

const r = recorder('comparator');
const srv = await serve();
const manifest = JSON.parse(fs.readFileSync(path.join(srv.root, 'assets/tesela-compare/manifest.json'), 'utf8'));
const browser = await launch();

const es = (n, d) => n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true });
const kb = b => `${es(b / 1000, 1)} KB`;
// es-ES does not group 4-digit numbers; the comparator does (66.743 B) — accept both
const bytes = b => [`${b.toLocaleString('es-ES')} B`, `${String(b).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} B`];

async function open(ctxOpts) {
  const ctx = await browser.newContext({ ...DESKTOP, ...ctxOpts });
  const page = await ctx.newPage();
  page.setDefaultTimeout(120000);
  const w = watch(page);
  await page.goto(`${srv.base}#tesela`, { waitUntil: 'load' });
  await page.waitForSelector('#comparador .tc-stage', { timeout: 120000 });
  return { ctx, page, w };
}
const waitLive = page => page.waitForFunction(() => /decodificad|decoded/i.test(document.querySelector('#comparador .tc-live')?.innerText ?? ''), null, { timeout: 180000 });

await r.step('figures match the manifest', async () => {
  const { ctx, page, w } = await open({});
  await waitLive(page).catch(() => {});
  const live = await page.locator('#comparador .tc-live').innerText().catch(() => '');
  r.check(/decodificad/i.test(live), 'the .tsl decodes in the browser', live.trim());
  const ms = live.match(/([\d.,]+)\s*ms/);
  if (ms) r.info('decode time (SwiftShader box, cold)', `${ms[1]} ms`);
  // the Tesela side shows decoded pixels (a canvas or a blob image), not the WebP
  const side = await page.evaluate(() => {
    const holder = document.querySelector('#comparador .tc-tesela-media');
    const c = holder?.querySelector('canvas');
    const img = holder?.querySelector('img');
    if (c) {
      const g = c.getContext('2d');
      const d = g.getImageData(0, 0, Math.min(64, c.width), Math.min(64, c.height)).data;
      let sum = 0; for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
      return { kind: 'canvas', w: c.width, h: c.height, nonBlank: sum > 0 };
    }
    if (img) return { kind: 'img', src: img.src.slice(0, 60), w: img.naturalWidth };
    return { kind: 'none' };
  });
  r.check(side.kind !== 'none' && (side.nonBlank !== false) && !/webp-q/.test(side.src ?? ''), 'the Tesela side shows the decode (not the WebP)', side);
  const shown = [];
  for (const [i, img] of manifest.images.entries()) {
    if (i > 0) {
      // desktop: buttons in the image group; phones: <select>
      const btn = page.locator('#comparador .tc-toolbar button', { hasText: img.short.es });
      if (await btn.count()) await btn.first().click(); else await page.selectOption('#comparador .tc-image-select', img.id);
      await settle(page, 500);
      await waitLive(page).catch(() => {});
    }
    for (const mode of ['equalSize', 'equalQuality']) {
      const label = mode === 'equalSize' ? 'Mismo tamaño' : 'Misma calidad';
      await page.locator('#comparador .tc-toolbar button', { hasText: label }).first().click();
      await settle(page, 400);
      const text = await page.locator('#comparador .tc-facts').innerText();
      const flat = text.replace(/\s+/g, ' ');
      const t = img.tesela, wp = img.modes[mode].webp;
      const want = [
        [kb(t.bytes), 'Tesela KB'], [bytes(t.bytes), 'Tesela bytes'], [es(t.metrics.ssimulacra2, 2), 'Tesela SSIMULACRA2'], [`${es(t.metrics.psnr, 2)} dB`, 'Tesela PSNR'],
        [kb(wp.bytes), 'WebP KB'], [bytes(wp.bytes), 'WebP bytes'], [es(wp.metrics.ssimulacra2, 2), 'WebP SSIMULACRA2'], [`${es(wp.metrics.psnr, 2)} dB`, 'WebP PSNR'],
      ];
      const missing = want.filter(([v]) => ![].concat(v).some(x => flat.includes(x))).map(([v, n]) => `${n} ${[].concat(v)[0]}`);
      r.check(missing.length === 0, `${img.id} / ${mode}: page figures = manifest`, missing.length ? `missing ${missing.join(', ')} in: ${flat.slice(0, 300)}` : `${kb(t.bytes)} vs ${kb(wp.bytes)}, S2 ${es(t.metrics.ssimulacra2, 2)} vs ${es(wp.metrics.ssimulacra2, 2)}`);
      const labels = await page.locator('#comparador .tc-label-webp, #comparador .tc-label-tesela').allInnerTexts();
      r.check(labels.join(' ').includes(`q${wp.quality}`) && labels.join(' ').includes(`q${t.quality}`), `${img.id} / ${mode}: image labels show q${t.quality} / q${wp.quality}`, labels.join(' | '));
      // the WebP file shown is the manifest's
      const src = await page.evaluate(() => document.querySelector('#comparador .tc-layer-webp img')?.getAttribute('src') ?? '');
      r.check(src.endsWith(wp.file), `${img.id} / ${mode}: the WebP displayed is ${wp.file}`, src);
      shown.push(`${img.id}/${mode}`);
    }
  }
  // static no-JS block = manifest default image
  const def = manifest.images[0];
  const html = fs.readFileSync(path.join(srv.root, 'index.html'), 'utf8');
  const vals = [...(html.match(/<!-- tesela-compare:static -->([\s\S]*?)<!-- \/tesela-compare:static -->/)?.[1] ?? '').matchAll(/<data value="([^"]+)"/g)].map(m => +m[1]);
  const exp = [def.modes.equalSize.webp.bytes, def.tesela.bytes, +def.modes.equalSize.webp.metrics.ssimulacra2.toFixed(2), +def.tesela.metrics.ssimulacra2.toFixed(2)];
  r.check(JSON.stringify(vals) === JSON.stringify(exp), 'no-JS block in index.html = manifest', `${vals} vs ${exp}`);
  r.check(/una sola imagen|one image/i.test(await page.locator('#comparador').innerText()), 'the «one image» caveat with the README BD-rate is visible');
  r.check(w.errors.length === 0, 'comparator: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

await r.step('keyboard divider', async () => {
  const { ctx, page } = await open({});
  const slider = page.locator('#comparador [role="slider"]');
  await slider.focus();
  const v = async () => +(await slider.getAttribute('aria-valuenow'));
  // settle the initial sweep
  await page.waitForTimeout(2500);
  await page.keyboard.press('Home');
  const v0 = await v();
  await page.keyboard.press('ArrowRight');
  const v1 = await v();
  await page.keyboard.press('Shift+ArrowRight');
  const v2 = await v();
  await page.keyboard.press('PageDown');
  const v3 = await v();
  await page.keyboard.press('End');
  const v4 = await v();
  r.check(v0 === 0 && v1 === 2 && v2 === 12 && v4 === 100, 'slider: Home 0, → +2, Shift+→ +10, End 100', `${v0}, ${v1}, ${v2}, PgDn ${v3}, ${v4}`);
  const label = await slider.getAttribute('aria-valuetext');
  const name = await page.evaluate(() => { const s = document.querySelector('#comparador [role=slider]'); return s.getAttribute('aria-label') || s.getAttribute('aria-labelledby'); });
  r.check(!!label && !!name, 'slider has an accessible name and aria-valuetext', `name ${name}, valuetext ${label}`);
  const y0 = await page.evaluate(() => scrollY);
  await page.keyboard.press('ArrowLeft');
  r.check(Math.abs((await page.evaluate(() => scrollY)) - y0) < 2, 'arrow keys on the slider do not scroll the page');
  // zoom from the keyboard on the image
  await page.focus('#comparador .tc-stage');
  await page.keyboard.press('+');
  await page.waitForTimeout(300);
  const z = await page.locator('#comparador .tc-zlevel').innerText();
  r.check(/2/.test(z), '«+» on the focused image zooms in', z);
  await page.keyboard.press('0');
  await shot(page, 'comparator-desktop', { timeout: 120000 }).catch(() => {});
  await ctx.close();
});

await r.step('mobile', async () => {
  const { ctx, page, w } = await open(MOBILE);
  await waitLive(page).catch(() => {});
  const m = await page.evaluate(() => {
    const el = document.querySelector('#comparador');
    const stage = el.querySelector('.tc-stage').getBoundingClientRect();
    const select = el.querySelector('.tc-image-select');
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      compWidth: Math.round(el.getBoundingClientRect().width), stageH: Math.round(stage.height), vh: innerHeight,
      select: select && getComputedStyle(select).display !== 'none',
      tooWide: [...el.querySelectorAll('*')].filter(n => n.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(n).position !== 'absolute').slice(0, 5).map(n => n.className),
    };
  });
  r.check(m.overflow <= 0 && m.tooWide.length === 0, 'mobile: no horizontal overflow', JSON.stringify(m));
  r.check(m.select, 'mobile: image picker is a <select>');
  r.check(m.stageH <= m.vh * 0.62, 'mobile: the image stays under ~60svh', `${m.stageH}px of ${m.vh}`);
  const slider = page.locator('#comparador [role="slider"]');
  const box = await slider.boundingBox();
  r.check(box && box.width >= 24 && box.height >= 24, 'mobile: divider grip is a usable touch target', box && `${Math.round(box.width)}×${Math.round(box.height)}`);
  await page.locator('#comparador .tc-stage').scrollIntoViewIfNeeded();
  await shot(page, 'comparator-mobile', { timeout: 120000 }).catch(() => {});
  r.check(w.errors.length === 0, 'mobile comparator: no errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

r.save();
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
