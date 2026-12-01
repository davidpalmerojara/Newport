// QA 7 — SEO and content: title / meta / OG / Twitter / JSON-LD / hreflang / sitemap / robots, and the professional
// facts present as HTML (read with JavaScript disabled, so nothing depends on the canvas), in ES and EN.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, DESKTOP, recorder } from './lib.mjs';

const r = recorder('seo');
const srv = await serve();
const dist = srv.root;
const browser = await launch({ webgl: false });

await r.step('head metadata (index.html)', async () => {
  const page = await (await browser.newContext({ ...DESKTOP, javaScriptEnabled: false })).newPage();
  await page.goto(srv.base, { waitUntil: 'load' });
  const head = await page.evaluate(() => {
    const meta = n => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute('content') ?? null;
    return {
      lang: document.documentElement.lang,
      title: document.title,
      description: meta('description'),
      robots: meta('robots'),
      canonical: document.querySelector('link[rel=canonical]')?.href ?? null,
      hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => [l.hreflang, l.href]),
      og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')].map(m => [m.getAttribute('property'), m.content])),
      tw: Object.fromEntries([...document.querySelectorAll('meta[name^="twitter:"]')].map(m => [m.name, m.content])),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
      viewport: meta('viewport'),
      h1: [...document.querySelectorAll('h1')].map(h => h.textContent.replace(/\s+/g, ' ').trim()),
    };
  });
  r.check(head.lang === 'es', 'html lang="es"', head.lang);
  r.check(/David Palmero/.test(head.title) && head.title.length <= 65, 'title', `${head.title} (${head.title.length} chars)`);
  r.check(head.description && head.description.length >= 70 && head.description.length <= 170, 'meta description length 70–170', `${head.description?.length} chars`);
  r.check(/index/.test(head.robots ?? 'index'), 'robots meta allows indexing', head.robots);
  r.check(head.canonical === 'https://davidpalmero.dev/', 'canonical', head.canonical);
  const hl = Object.fromEntries(head.hreflang);
  r.check(hl.es && hl.en && hl['x-default'], 'hreflang es / en / x-default', head.hreflang.map(x => x.join('=')).join(' '));
  for (const k of ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:locale']) r.check(head.og[k], `OG ${k}`, head.og[k]);
  for (const k of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) r.check(head.tw[k], `Twitter ${k}`, head.tw[k]);
  const ogImage = head.og['og:image']?.replace('https://davidpalmero.dev/', '');
  const ogPath = ogImage && path.join(dist, ogImage);
  if (ogPath && fs.existsSync(ogPath)) {
    const buf = fs.readFileSync(ogPath);
    // JPEG SOF0/2 dimensions
    let w = 0, h = 0;
    for (let i = 2; i < buf.length;) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1], len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xc3) { h = buf.readUInt16BE(i + 5); w = buf.readUInt16BE(i + 7); break; }
      i += 2 + len;
    }
    r.check(w === +head.og['og:image:width'] && h === +head.og['og:image:height'], 'og:image exists in dist with the declared size', `${ogImage} ${w}×${h}, ${(buf.length / 1024).toFixed(0)} KB`);
  } else r.fail('og:image exists in dist', ogImage);
  for (const [i, text] of head.ld.entries()) {
    try {
      const data = [].concat(JSON.parse(text));
      const person = data.find(d => d['@type'] === 'Person');
      r.check(person && person.name && person.jobTitle && person.sameAs?.length, `JSON-LD #${i} parses; Person has name / jobTitle / sameAs`, person && `${person.name} — ${person.jobTitle}; worksFor ${person.worksFor?.name}; alumniOf ${person.alumniOf?.map(a => a.name).join(', ')}`);
      if (person) {
        r.check(person.jobTitle === 'Desarrollador web full stack', 'JSON-LD jobTitle matches the visible role', person.jobTitle);
        r.check(person.sameAs.includes('https://www.linkedin.com/in/davidpalmerojara/') && person.sameAs.includes('https://github.com/davidpalmerojara'), 'JSON-LD sameAs LinkedIn + GitHub');
      }
    } catch (error) { r.fail(`JSON-LD #${i} parses`, String(error)); }
  }
  r.check(head.h1.length === 1, 'exactly one h1', head.h1.join(' | '));
  r.check(/width=device-width/.test(head.viewport ?? ''), 'viewport meta');
});

await r.step('sitemap and robots', async () => {
  const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
  r.check(/Sitemap:\s*https:\/\/davidpalmero\.dev\/sitemap\.xml/.test(robots) && !/Disallow:\s*\/\s*$/m.test(robots), 'robots.txt allows crawling and points at the sitemap');
  const xml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
  const missing = locs.filter(u => { const p = new URL(u).pathname.slice(1) || 'index.html'; return !fs.existsSync(path.join(dist, p)); });
  r.check(locs.length >= 3 && missing.length === 0, 'sitemap URLs exist in dist', `${locs.length} URLs${missing.length ? `; missing ${missing}` : ''}`);
  r.check(lastmods.every(d => !Number.isNaN(Date.parse(d)) && Date.parse(d) <= Date.now() + 864e5), 'sitemap lastmod dates valid, not in the future', lastmods.join(' '));
  r.check(!/paxl|picklet/.test(xml), 'sitemap does not list the old Paxl / Picklet pages');
  // pages in the sitemap should be indexable (no noindex) and canonical to themselves
  for (const u of locs) {
    const p = new URL(u).pathname.slice(1) || 'index.html';
    const html = fs.readFileSync(path.join(dist, p), 'utf8');
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    r.soft(!/noindex/.test(html) && (canon === u || !canon), `sitemap page ${p}: indexable, canonical = loc`, canon ?? '(no canonical)');
  }
});

async function facts(lang) {
  const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: lang === 'en' });
  const page = await ctx.newPage();
  await page.goto(`${srv.base}${lang === 'en' ? '?lang=en' : ''}`, { waitUntil: 'load' });
  if (lang === 'en') await page.waitForFunction(() => document.documentElement.lang === 'en', null, { timeout: 10000 }).catch(() => {});
  const data = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    text: document.querySelector('main').innerText.replace(/\s+/g, ' '),
    all: document.body.innerText.replace(/\s+/g, ' '),
    links: [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href'), text: a.innerText.trim(), download: a.getAttribute('download') })),
  }));
  await ctx.close();
  return data;
}

await r.step('professional facts in HTML (no JS)', async () => {
  const { text, all, links } = await facts('es');
  const has = (re, name) => r.check(re.test(all), `HTML (no JS) has ${name}`);
  has(/David\s+Palmero/, 'name');
  has(/Desarrollador web full stack/, 'role «Desarrollador web full stack»');
  has(/SYLTEC[\s\S]{0,40}2025|2025[\s\S]{0,40}SYLTEC/, 'SYLTEC since 2025');
  has(/42 Madrid/, '42 Madrid');
  has(/CFGS/, 'CFGS');
  has(/Desarrollo de Aplicaciones Web/, 'DAW spelled out');
  const href = re => links.some(l => re.test(l.href));
  r.check(href(/^output\/pdf\/david-palmero-jara-cv-es\.pdf$/), 'CV ES link');
  r.check(href(/linkedin\.com\/in\/davidpalmerojara/), 'LinkedIn link');
  r.check(href(/github\.com\/davidpalmerojara/), 'GitHub link');
  r.check(href(/^mailto:davidpalmerojara@gmail\.com$/), 'email (mailto) link');
  r.check(!/\b(IA|AI)\b|inteligencia artificial|machine learning|\bLLM/i.test(text), 'home page claims no AI experience');
  r.check(!/\bPaxl\b|\bPicklet\b/i.test(all) && !links.some(l => /paxl|picklet/i.test(l.href)), 'Paxl / Picklet not presented on the home page');
  const metrics = text.match(/[^.]*\b\d+(?:[.,]\d+)?\s?(?:%|x|×|usuarios|users|clientes|clients|proyectos)\b[^.]*/gi) ?? [];
  if (metrics.length) r.warn('numbers that look like metrics on the home page (review that they are real)', metrics.slice(0, 6).join(' | '));
  else r.pass('no metric-like claims on the home page');
});

await r.step('professional facts in EN', async () => {
  const { lang, all, links } = await facts('en');
  r.check(lang === 'en', '?lang=en switches <html lang> to en', lang);
  r.check(/Full stack web developer/i.test(all), 'EN role');
  r.check(/At SYLTEC since 2025/.test(all), 'EN SYLTEC since 2025');
  r.check(/Vocational Degree in Web Application Development/.test(all), 'EN CFGS DAW');
  const cv = links.filter(l => /output\/pdf/.test(l.href));
  r.check(cv.length > 0 && cv.every(l => /cv-en\.pdf$/.test(l.href)), 'EN CV links point at the English PDF', cv.map(l => l.href).join(', '));
  const stray = (all.match(/\b(Saltar al contenido|Explorar proyectos|Descargar CV|Experiencia profesional|¿Hablamos\?|Cruza las ruinas|Del arco al mosaico|Jugar el nivel|Seguir la historia|Este nivel se juega|Flechas para moverte)\b/g) ?? []);
  r.check(stray.length === 0, 'no Spanish UI strings left in EN', stray.join(', '));
});

await r.step('other pages metadata', async () => {
  const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const p of ['tesela.html', 'mara-vey.html', 'credits.html', 'privacy.html']) {
    await page.goto(srv.base + p, { waitUntil: 'load' });
    const info = await page.evaluate(() => ({
      title: document.title, desc: document.querySelector('meta[name=description]')?.content,
      canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
      h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang,
    }));
    r.check(info.title && info.desc && info.h1 === 1 && info.lang, `${p}: title, description, one h1, lang`, `${info.title} | h1×${info.h1} | canonical ${info.canonical}`);
  }
  await ctx.close();
});

r.save();
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
