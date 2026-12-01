// QA 5 — accessibility: axe-core (WCAG 2.2 AA tags) on the home page in default (adventure), reduced-motion and
// no-JS modes and on tesela / credits / privacy / mara-vey; keyboard-only walk (Tab order, visible focus, skip link,
// no traps, focus never on hidden things); headings outline; landmarks; alt texts; lang switching ES/EN (alt and
// aria-label follow); contrast of text over 3D / posters sampled from pixels.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, DESKTOP, MOBILE, recorder, shot, settle, repo, watch } from './lib.mjs';

const r = recorder('a11y');
const AXE = fs.readFileSync(path.join(repo, 'node_modules/axe-core/axe.min.js'), 'utf8');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const srv = await serve();
const browser = await launch();
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
const want = name => !only || only.includes(name);

async function axe(page, label, { include } = {}) {
  await page.evaluate(AXE);
  const res = await page.evaluate(async ({ tags, include }) => {
    // eslint-disable-next-line no-undef
    const out = await axe.run(include ? { include } : document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations', 'incomplete'] });
    const map = v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 6).map(n => `${n.target.join(' ')}${n.failureSummary ? ` :: ${n.failureSummary.split('\n').slice(1, 2).join(' ').trim()}` : ''}`), count: v.nodes.length });
    return { violations: out.violations.map(map), incomplete: out.incomplete.filter(v => v.id === 'color-contrast').map(map) };
  }, { tags: TAGS, include });
  const serious = res.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
  const other = res.violations.filter(v => !(v.impact === 'serious' || v.impact === 'critical'));
  r.check(serious.length === 0, `axe ${label}: no serious/critical violations`, serious.map(v => `${v.id} (${v.impact}, ${v.count}): ${v.nodes.join(' ; ')}`).join(' || '));
  if (other.length) r.warn(`axe ${label}: moderate/minor`, other.map(v => `${v.id} (${v.impact}, ${v.count}): ${v.nodes.slice(0, 3).join(' ; ')}`).join(' || '));
  if (res.incomplete.length) r.info(`axe ${label}: contrast needs review (text over images)`, res.incomplete.map(v => `${v.count} nodes: ${v.nodes.slice(0, 4).join(' ; ')}`).join(' '));
  return res;
}

const axePage = async (ctxOpts, url, label, prep) => {
  const ctx = await browser.newContext({ ...DESKTOP, bypassCSP: true, ...ctxOpts });
  const page = await ctx.newPage();
  await page.goto(srv.base + url, { waitUntil: 'load' });
  if (prep) await prep(page);
  await settle(page, 600);
  const res = await axe(page, label);
  await ctx.close();
  return res;
};

if (want('axe')) {
  await r.step('axe: home, adventure (top)', () => axePage({}, '', 'home (adventure, top)', p => p.waitForSelector('.hero-art[data-rendering]', { timeout: 90000 }).catch(() => {})));
  await r.step('axe: home, adventure at #contacto', () => axePage({}, '#contacto', 'home (adventure, #contacto)', async p => { await p.waitForFunction(() => document.documentElement.dataset.adventure?.startsWith('cierre'), null, { timeout: 90000 }).catch(() => {}); }));
  await r.step('axe: home, reduced motion', () => axePage({ reducedMotion: 'reduce' }, '', 'home (reduced motion)'));
  await r.step('axe: home, EN', () => axePage({ reducedMotion: 'reduce' }, '?lang=en', 'home (EN, reduced motion)'));
  await r.step('axe: home, mobile', () => axePage({ ...MOBILE, reducedMotion: 'reduce' }, '', 'home (mobile 390, reduced motion)'));
  // No-JS: the served HTML, scripts removed, then axe injected through the devtools protocol.
  await r.step('axe: home, no JS', async () => {
    const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: false, bypassCSP: true });
    const page = await ctx.newPage();
    await page.goto(srv.base, { waitUntil: 'load' });
    const html = await page.content();
    await ctx.close();
    const ctx2 = await browser.newContext({ ...DESKTOP, bypassCSP: true });
    const p2 = await ctx2.newPage();
    await p2.route('**/*.js', route => route.abort());
    await p2.goto(srv.base + '404-qa-blank', { waitUntil: 'load' }).catch(() => {});
    await p2.setContent(html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '').replace('<head>', `<head><base href="${srv.base}">`), { waitUntil: 'load' });
    // Stylesheets arrive after setContent's first style pass: let the buttons' colour transitions end.
    await p2.waitForTimeout(800);
    await axe(p2, 'home (no JS)');
    await ctx2.close();
  });
  for (const p of ['tesela.html', 'credits.html', 'privacy.html', 'mara-vey.html']) {
    await r.step(`axe: ${p}`, () => axePage({ reducedMotion: 'reduce' }, p, p, async page => {
      if (p === 'tesela.html') await page.waitForFunction(() => document.querySelector('.tc-root, [data-tesela-compare] .tc-figure, .tc-stage'), null, { timeout: 30000 }).catch(() => {});
    }));
  }
}

if (want('structure')) await r.step('headings, landmarks, alt texts', async () => {
  const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(srv.base, { waitUntil: 'load' });
  const s = await page.evaluate(() => {
    const visible = el => !el.closest('[hidden]');
    return {
      headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible).map(h => `${h.tagName}:${h.textContent.replace(/\s+/g, ' ').trim()}`),
      landmarks: {
        header: document.querySelectorAll('body > header, [role=banner]').length,
        nav: document.querySelectorAll('nav').length,
        main: document.querySelectorAll('main').length,
        footer: document.querySelectorAll('body > footer, [role=contentinfo]').length,
      },
      imgsNoAlt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src),
      imgsAlt: [...document.querySelectorAll('img')].map(i => [i.getAttribute('src').split('/').pop(), i.alt, !!i.closest('[aria-hidden=true],[role=img]')]),
      sectionsUnlabelled: [...document.querySelectorAll('main > section')].filter(s => !s.getAttribute('aria-labelledby') && !s.getAttribute('aria-label')).map(s => s.id),
      skip: document.querySelector('a.skip-link')?.getAttribute('href'),
    };
  });
  r.check(s.headings.filter(h => h.startsWith('H1')).length === 1, 'one h1', s.headings[0]);
  let jumps = [];
  for (let i = 1; i < s.headings.length; i++) {
    const a = +s.headings[i - 1][1], b = +s.headings[i][1];
    if (b > a + 1) jumps.push(`${s.headings[i - 1]} → ${s.headings[i]}`);
  }
  r.check(jumps.length === 0, 'heading levels do not skip', jumps.join(' ; '));
  r.info('heading outline', s.headings.join(' | '));
  r.check(s.landmarks.header === 1 && s.landmarks.main === 1 && s.landmarks.footer === 1 && s.landmarks.nav >= 1, 'landmarks header/nav/main/footer', s.landmarks);
  r.check(s.imgsNoAlt.length === 0, 'every <img> has alt', s.imgsNoAlt.join(', '));
  r.info('alt texts', s.imgsAlt.map(([f, a, dec]) => `${f}: "${a}"${dec ? ' (inside aria-hidden / role=img)' : ''}`).join(' | '));
  r.check(s.sectionsUnlabelled.length === 0, 'every main section is labelled', s.sectionsUnlabelled.join(', '));
  r.check(s.skip === '#main', 'skip link targets #main', s.skip);
  await ctx.close();
});

if (want('lang')) await r.step('language switch ES ⇄ EN (button)', async () => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(srv.base, { waitUntil: 'load' });
  await page.click('.languages [data-lang="en"]');
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  const en = await page.evaluate(() => ({
    pressed: document.querySelector('[data-lang="en"]').getAttribute('aria-pressed'),
    url: location.search,
    labels: [...document.querySelectorAll('[aria-label]')].map(e => e.getAttribute('aria-label')),
    alts: [...document.querySelectorAll('img[alt]')].map(i => i.alt).filter(Boolean),
    title: document.title,
  }));
  r.check(en.pressed === 'true', 'EN button aria-pressed=true');
  const spanish = [...en.labels, ...en.alts].filter(t => /\b(el|la|los|las|del|en|de|entre|con|navegación|idioma|inicio|izquierda|derecha|ruinas|escalera)\b/i.test(t) && !/\b(the|of|and|with)\b/i.test(t));
  r.check(spanish.length === 0, 'EN: no Spanish aria-label / alt left', spanish.join(' | '));
  r.info('EN document title', en.title);
  await page.click('.languages [data-lang="es"]');
  await page.waitForFunction(() => document.documentElement.lang === 'es');
  r.pass('back to ES');
  await ctx.close();
});

// ---------------------------------------------------------------- keyboard walk
async function keyboardWalk(label, ctxOpts, maxTabs = 90) {
  const ctx = await browser.newContext({ ...DESKTOP, ...ctxOpts });
  const page = await ctx.newPage();
  const w = watch(page);
  await page.goto(srv.base, { waitUntil: 'load' });
  if (!ctxOpts.reducedMotion) await page.waitForSelector('.hero-art[data-rendering]', { timeout: 90000 }).catch(() => {});
  await settle(page, 500);
  const seq = [];
  const problems = [];
  for (let i = 0; i < maxTabs; i++) {
    await page.keyboard.press('Tab');
    // focus scrolls smoothly (scroll-behavior: smooth): wait until the page stops moving
    let last = -1;
    for (let k = 0; k < 30; k++) {
      await page.waitForTimeout(ctxOpts.reducedMotion ? 60 : 150);
      const y = await page.evaluate(() => scrollY);
      if (y === last) break;
      last = y;
    }
    const f = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return { tag: 'BODY' };
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const label = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || el.tagName).replace(/\s+/g, ' ').trim().slice(0, 40);
      const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
      const ring = cs.boxShadow && cs.boxShadow !== 'none';
      // some widgets draw the ring on a child (the comparator's divider grip)
      const childRing = [...el.querySelectorAll('*')].some(c => { const k = getComputedStyle(c); return (k.outlineStyle !== 'none' && parseFloat(k.outlineWidth) > 0) || (k.boxShadow && k.boxShadow !== 'none' && /focus|grip/.test(c.className)); });
      const hiddenAncestor = el.closest('[hidden], [aria-hidden="true"], [inert]');
      return {
        tag: el.tagName, label, id: el.id, cls: el.className?.baseVal ?? el.className,
        focusVisible: el.matches(':focus-visible'), indicator: outline || ring || childRing || /underline/.test(cs.textDecorationLine),
        outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
        inView: rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth,
        covered: (() => { const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2; const top = document.elementFromPoint(x, y); return top && top !== el && !el.contains(top) && !top.contains(el) ? (top.className || top.tagName) : null; })(),
        size: [Math.round(rect.width), Math.round(rect.height)],
        hiddenAncestor: hiddenAncestor ? (hiddenAncestor.className || hiddenAncestor.tagName) : null,
        visibility: cs.visibility, opacity: cs.opacity,
        state: document.documentElement.dataset.adventure ?? null,
        y: Math.round(scrollY),
      };
    });
    seq.push(f);
    if (f.tag === 'BODY') { if (i > 0) problems.push(`#${i + 1} focus fell back to <body> (after "${seq[i - 1]?.label}")`); continue; }
    if (!f.inView) problems.push(`#${i + 1} ${f.tag} "${f.label}" focused but off-screen (y=${f.y})`);
    if (!f.indicator) problems.push(`#${i + 1} ${f.tag} "${f.label}" has no visible focus indicator (outline ${f.outline})`);
    if (f.hiddenAncestor) problems.push(`#${i + 1} ${f.tag} "${f.label}" focusable inside hidden/aria-hidden ${f.hiddenAncestor}`);
    if (f.covered && f.inView) problems.push(`#${i + 1} ${f.tag} "${f.label}" covered by ${f.covered}`);
    if (f.size[0] * f.size[1] === 0) problems.push(`#${i + 1} ${f.tag} "${f.label}" zero-size`);
    if (+f.opacity === 0 || f.visibility === 'hidden') problems.push(`#${i + 1} ${f.tag} "${f.label}" invisible (opacity ${f.opacity}, ${f.visibility})`);
    if (i > 6 && seq.slice(-6).every(s => s.label === f.label && s.tag === f.tag)) { problems.push(`trap: focus stuck on ${f.tag} "${f.label}"`); break; }
    if (f.label === 'Volver arriba' || f.label === 'Back to top') break;
  }
  const order = seq.map(s => (s.tag === 'BODY' ? '∅' : `${s.label}`)).join(' › ');
  r.info(`keyboard order (${label})`, order);
  r.check(seq[0]?.cls?.includes?.('skip-link'), `${label}: first Tab lands on the skip link`, seq[0]?.label);
  const reached = seq.some(s => /Volver arriba|Back to top/.test(s.label ?? ''));
  r.check(reached, `${label}: Tab reaches the footer (no trap)`, `${seq.length} stops`);
  for (const want of ['Mara Vey', 'Tesela', 'Experiencia', 'Contacto', 'davidpalmerojara@gmail.com', 'LinkedIn', 'GitHub', 'Jugar el nivel']) {
    r.check(seq.some(s => s.label?.includes(want)), `${label}: reachable by Tab — ${want}`);
  }
  const uniq = [...new Set(problems)];
  r.check(uniq.length === 0, `${label}: every focus stop visible, indicated, not covered`, uniq.slice(0, 14).join(' ; '));
  const stateTrail = [...new Set(seq.map(s => s.state).filter(Boolean))];
  if (stateTrail.length) r.info(`${label}: adventure states visited while tabbing`, stateTrail.join(' → '));
  if (w.errors.length) r.warn(`${label}: page errors`, w.errors.slice(0, 5).join(' | '));
  await ctx.close();
  return seq;
}
if (want('keyboard')) {
  await r.step('keyboard walk (reduced motion)', () => keyboardWalk('keyboard, reduced motion', { reducedMotion: 'reduce' }));
  await r.step('keyboard walk (adventure)', () => keyboardWalk('keyboard, adventure', {}));
}

// skip link actually moves focus into main
if (want('keyboard')) await r.step('skip link', async () => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(srv.base, { waitUntil: 'load' });
  await page.keyboard.press('Tab');
  const visible = await page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 20; });
  await shot(page, 'a11y-skip-link', { clip: { x: 0, y: 0, width: 600, height: 120 } });
  r.check(visible, 'skip link becomes visible when focused');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const where = await page.evaluate(() => document.querySelector('main').contains(document.activeElement) ? 'main' : document.activeElement.tagName + ' ' + document.activeElement.className);
  r.check(where === 'main', 'after the skip link, the next Tab is inside <main>', where);
  await ctx.close();
});

// ---------------------------------------------------------------- contrast over pixels
// For text that sits on 3D / posters: hide the text (color transparent), screenshot its box, and compare every
// background pixel with the text colour. Reports the 5th percentile (worst readable part) and the share below 4.5:1.
async function sampleContrast(page, selectors, label) {
  const out = [];
  for (const sel of selectors) {
    const handles = await page.$$(sel);
    for (const [k, h] of handles.slice(0, 2).entries()) {
      // the text's own line boxes (a block element can be much wider than its text)
      const box = await h.evaluate(el => {
        const range = document.createRange(); range.selectNodeContents(el);
        const rects = [...range.getClientRects()].filter(q => q.width > 1 && q.height > 1);
        if (!rects.length) return null;
        const x = Math.min(...rects.map(q => q.left)), y = Math.min(...rects.map(q => q.top));
        return { x, y, width: Math.max(...rects.map(q => q.right)) - x, height: Math.max(...rects.map(q => q.bottom)) - y };
      });
      if (!box || box.width < 4 || box.height < 4 || box.y + box.height < 0 || box.y > (page.viewportSize().height)) continue;
      const info = await h.evaluate(el => { const cs = getComputedStyle(el); return { color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, text: el.innerText.trim().slice(0, 30) }; });
      if (!info.text) continue;
      // (transition: none — a colour transition, e.g. on .button, would otherwise still paint the text in the shot)
      await h.evaluate(el => { el.dataset.qaColor = el.style.color; [el, ...el.querySelectorAll('*')].forEach(c => { c.style.setProperty('transition', 'none', 'important'); c.style.setProperty('color', 'transparent', 'important'); }); el.style.setProperty('text-shadow', 'none', 'important'); });
      const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.min(box.width, page.viewportSize().width - Math.max(0, box.x)), height: Math.min(box.height, page.viewportSize().height - Math.max(0, box.y)) };
      const png = await page.screenshot({ clip, timeout: 120000 });
      await h.evaluate(el => { el.style.removeProperty('text-shadow'); [el, ...el.querySelectorAll('*')].forEach(c => { c.style.removeProperty('color'); c.style.removeProperty('transition'); }); });
      const stats = await page.evaluate(async ({ b64, color }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const L = (r, g2, b) => 0.2126 * lin(r) + 0.7152 * lin(g2) + 0.0722 * lin(b);
        const [tr, tg, tb] = color.match(/[\d.]+/g).map(Number);
        const lt = L(tr, tg, tb);
        const ratios = [];
        for (let i = 0; i < d.length; i += 4 * 3) { const lb = L(d[i], d[i + 1], d[i + 2]); ratios.push((Math.max(lt, lb) + 0.05) / (Math.min(lt, lb) + 0.05)); }
        ratios.sort((a, b) => a - b);
        return { p5: ratios[Math.floor(ratios.length * 0.05)], median: ratios[ratios.length >> 1], below: ratios.filter(x => x < 4.5).length / ratios.length };
      }, { b64: png.toString('base64'), color: info.color });
      const large = info.size >= 24 || (info.size >= 18.66 && info.weight >= 700);
      const need = large ? 3 : 4.5;
      out.push({ sel: `${sel}${handles.length > 1 ? `[${k}]` : ''}`, text: info.text, ...stats, need });
      const ok = stats.p5 >= need;
      const detail = `"${info.text}" p5 ${stats.p5.toFixed(2)}:1, median ${stats.median.toFixed(2)}:1, ${(stats.below * 100).toFixed(0)}% of pixels < 4.5 (needs ${need})`;
      if (ok) r.pass(`contrast ${label}: ${sel}`, detail);
      else r.warn(`contrast ${label}: ${sel}`, detail);
    }
  }
  return out;
}

if (want('contrast')) await r.step('contrast of text over 3D / posters', async () => {
  for (const [mode, opts] of [['desktop', {}], ['mobile', MOBILE]]) {
    const ctx = await browser.newContext({ ...DESKTOP, ...opts });
    const page = await ctx.newPage();
    await page.goto(srv.base, { waitUntil: 'load' });
    await page.waitForSelector('#inicio .film-stage[data-film-ready]', { timeout: 90000 }).catch(() => {});
    await settle(page, 2500);
    await sampleContrast(page, ['.hero-copy .role', '.hero-copy h1', '.hero-specialty', '.hero-work', '.hero-actions a', '.hero-bottom a, .hero-bottom span'], `${mode} hero`);
    for (const [hash, sels] of [
      ['#experiencia', ['#experiencia h2', '#experiencia h3', '#experiencia .job-text', '#experiencia dd']],
      ['#contacto', ['#contact', '#contacto .email', '#contacto .contact-links a', '#contacto .contact-location']],
    ]) {
      await page.evaluate(h => { const a = document.createElement('a'); a.href = h; document.body.append(a); a.click(); a.remove(); }, hash);
      await settle(page, 3500);
      await sampleContrast(page, sels, `${mode} ${hash}`);
    }
    await ctx.close();
  }
});

r.save();
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
