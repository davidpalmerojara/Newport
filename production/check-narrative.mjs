// Regression check for the story timeline (QA M1): sweep scrollY from the top to
// the bottom at 1440×900 and 390×844 and assert the narrative state only moves
// forward (never back to the hero, never skipping backwards between beats), and
// that each film shot (src/film) only moves forward too; then sweep back up and
// assert the frames only move backwards (scroll back = the film in reverse).
// Serves the working tree (or dist/ with --dist). Usage: node production/check-narrative.mjs [--dist]
import path from 'node:path';
import { launch, serve, repo, DESKTOP, MOBILE } from './qa/lib.mjs';

const ORDER = [
  /^hero\.intro$/, /^hero\.explore$/, /^caida$/, /^nivel\./, /^liana$/, /^tesela\./, /^visor$/, /^mosaico$/,
  /^comparador$/, /^pantalla$/, /^taller$/, /^taller\.cerrar$/, /^cierre$/,
];
const rank = state => ORDER.findIndex(re => re.test(state ?? ''));

const server = await serve({ root: process.argv.includes('--dist') ? path.join(repo, 'dist') : repo, csp: false });
const browser = await launch();
const failures = [];
for (const [name, device] of [['desktop', DESKTOP], ['mobile', MOBILE]]) {
  const context = await browser.newContext(device);
  const page = await context.newPage();
  await page.goto(server.base, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__adventure?.state, null, { timeout: 30000 });
  // Let late layout (fonts, the comparator) settle before sweeping.
  await page.evaluate(() => document.querySelector('#comparador')?.scrollIntoView());
  await page.waitForTimeout(2500);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(800);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  let best = -1;
  let last = null;
  const frames = {};
  const films = () => page.evaluate(() => window.__adventure.films?.() ?? {});
  for (let y = 0; y <= max + 1; y += 90) {
    await page.evaluate(top => scrollTo(0, top), Math.min(y, max));
    await page.waitForTimeout(110);
    const state = await page.evaluate(() => window.__adventure.state);
    const r = rank(state);
    if (r < 0) failures.push(`${name} y=${y}: unknown state ${state}`);
    else if (r < best) failures.push(`${name} y=${y}: went back from ${last} to ${state}`);
    if (r > best) best = r;
    last = state;
    // P01 opens with a rest loop (ping-pong): the film is monotonic after it.
    for (const [shot, f] of Object.entries(await films())) {
      if (state === 'hero.intro') continue;
      if (frames[shot] !== undefined && f.frame < frames[shot]) failures.push(`${name} y=${y}: ${shot} went back from frame ${frames[shot]} to ${f.frame}`);
      frames[shot] = Math.max(frames[shot] ?? 0, f.frame);
    }
  }
  const seen = Object.keys(frames);
  if (!seen.includes('shot1') || !seen.includes('shot2')) failures.push(`${name}: film shots seen: ${seen.join(', ') || 'none'}`);
  // Back up: each shot plays in reverse, exactly (never forwards).
  const back = {};
  for (let y = max; y >= 0; y -= 180) {
    await page.evaluate(top => scrollTo(0, top), y);
    await page.waitForTimeout(110);
    const state = await page.evaluate(() => window.__adventure.state);
    for (const [shot, f] of Object.entries(await films())) {
      if (state === 'hero.intro') continue;
      if (back[shot] !== undefined && f.frame > back[shot]) failures.push(`${name} y=${y} (up): ${shot} went forward from frame ${back[shot]} to ${f.frame}`);
      back[shot] = Math.min(back[shot] ?? Infinity, f.frame);
    }
  }
  console.log(`${name}: frames reached ${JSON.stringify(frames)}; back up to ${JSON.stringify(back)}`);
  console.log(`${name}: swept 0–${max}px, last state ${last}`);
  await context.close();
}
await browser.close();
await server.close();
if (failures.length) {
  console.error(failures.slice(0, 20).join('\n'));
  process.exit(1);
}
console.log('Narrative timeline: monotonic at desktop and 390 (no return to the hero).');
