// QA 8 — visual review: screenshots of every beat at 15 / 50 / 85 % of its scroll range, desktop and mobile, plus
// automatic flags for frames a human should look at first: near-uniform frames (empty / black), a live canvas whose
// slot is mostly black, text boxes covered by the overlay canvas. The screenshots are for a human review
// (docs/QA.md lists the issues found); file names: vis-<profile>-<nn>-<beat>-<progress>.png
//
//   node production/qa/visual.mjs [desktop|mobile]
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, DESKTOP, MOBILE, recorder, watch, shot, settle, adv, ranges, SHOTS } from './lib.mjs';

const r = recorder('visual');
const srv = await serve();
const browser = await launch();
const which = process.argv[2] ? [process.argv[2]] : ['desktop', 'mobile'];
const index = [];

async function stats(page, file) {
  const b64 = fs.readFileSync(file).toString('base64');
  return page.evaluate(async b64 => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const w = 96, h = Math.round(96 * img.height / img.width);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let s = 0, s2 = 0, dark = 0;
    for (let i = 0; i < d.length; i += 4) { const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; s += l; s2 += l * l; if (l < 12) dark++; }
    const n = d.length / 4;
    return { mean: +(s / n).toFixed(1), sd: +Math.sqrt(s2 / n - (s / n) ** 2).toFixed(1), dark: +(dark / n).toFixed(2) };
  }, b64);
}

for (const profile of which) {
  await r.step(`visual ${profile}`, async () => {
    const opts = profile === 'mobile' ? MOBILE : DESKTOP;
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.setDefaultTimeout(180000);
    const w = watch(page);
    await page.goto(srv.base, { waitUntil: 'load' });
    await page.waitForSelector('.hero-art[data-rendering]', { timeout: 180000 }).catch(() => r.warn(`${profile}: hero never live`));
    await settle(page, 2500);
    const tr = await ranges(page);
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    let n = 0;
    const take = async (id, f, y) => {
      const name = `vis-${profile}-${String(n++).padStart(2, '0')}-${id}-${f}`;
      let s = await adv(page);
      if (s.state === 'nivel.jugando') { await page.evaluate(() => document.querySelector('[data-demo-stage]').__level?.pause()); await settle(page, 800); s = await adv(page); }
      const file = await shot(page, name, { timeout: 180000 }).catch(() => null);
      if (!file) { r.warn(`${profile}: screenshot timed out`, name); return; }
      const st = await stats(page, file);
      const covered = await page.evaluate(() => {
        const ov = document.querySelector('canvas.mara-entry');
        if (!ov || !ov.isConnected || getComputedStyle(ov).display === 'none' || +getComputedStyle(ov).opacity === 0) return [];
        const o = ov.getBoundingClientRect();
        if (o.width === 0) return [];
        return [...document.querySelectorAll('main h2, main p, main a.button')].filter(el => {
          const rr = el.getBoundingClientRect();
          return rr.width > 0 && rr.bottom > 0 && rr.top < innerHeight && rr.top < o.bottom && rr.bottom > o.top && rr.left < o.right && rr.right > o.left;
        }).map(el => el.innerText.trim().slice(0, 30));
      });
      index.push({ name, beat: id, progress: f, y, state: s.state, scene: s.scene, ...st, covered });
      if (st.sd < 6) r.warn(`${profile}: near-uniform frame (empty?)`, `${name} mean ${st.mean} sd ${st.sd}`);
      if (st.dark > 0.6) r.warn(`${profile}: mostly black frame`, `${name} ${Math.round(st.dark * 100)}% black`);
      if (covered.length) r.warn(`${profile}: the overlay canvas covers text`, `${name}: ${covered.join(' | ')}`);
    };
    await take('hero', 'top', 0);
    for (const [id, [a, b0]] of Object.entries(tr)) {
      const b = Math.min(b0, max);
      for (const f of (b - a > 200 ? [0.15, 0.5, 0.85] : [0.5])) {
        const y = Math.round(a + (b - a) * f);
        const cur = await page.evaluate(() => scrollY);
        const V = opts.viewport.height;
        for (let s = cur; s < y; s = Math.min(y, s + V * 0.6)) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), s); await page.waitForTimeout(120); }
        await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
        await settle(page, 2500);
        await take(id, f, y);
      }
    }
    r.info(`${profile}: frames`, index.filter(i => i.name.includes(profile)).map(i => `${i.name.replace(`vis-${profile}-`, '')} [${i.state}] sd ${i.sd}`).join(' | '));
    r.check(w.errors.filter(e => !/Content Security Policy/.test(e)).length === 0, `${profile}: no page errors`, w.errors.filter(e => !/Content Security Policy/.test(e)).slice(0, 4).join(' | '));
    await ctx.close();
  });
}
fs.writeFileSync(path.join(SHOTS, 'visual-index.json'), JSON.stringify(index, null, 2));
r.save({ index });
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
