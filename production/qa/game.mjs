// QA 3 — the level on the home page (P03, docs/DIRECCION.md): it is an offer, not a toll. Nothing of the engine
// loads before «Jugar el nivel»; «Seguir la historia ↓» goes on without it; «Jugar» mounts the short level
// (src/game/mount.js) with the keyboard inside it (Space / arrows never scroll the page while playing, the wheel
// always does); Esc pauses; scrolling it out of view pauses it; «Salir del juego» and the win panel's «Seguir la
// historia ↓» unmount it and the story goes on at the Mara Vey card; the win panel links the full game. The level's own mechanics
// are covered by production/review-mara-demo.mjs (am-juego).
import { serve, launch, DESKTOP, MOBILE, recorder, watch, shot, settle, adv, waitState } from './lib.mjs';

const r = recorder('game');
const srv = await serve();
const browser = await launch();
const FULL = 'https://mara.davidpalmero.dev/';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
const want = n => !only || only.includes(n);

const STAGE = '[data-demo-stage]';
const player = page => page.evaluate(s => {
  const p = document.querySelector(s).__level?.game?._debug?.game?.player;
  return p ? { x: +p.x.toFixed(2), y: +p.y.toFixed(2), grounded: !!p.grounded } : null;
}, STAGE);
const status = page => page.evaluate(s => document.querySelector(s).__level?.status ?? 'none', STAGE);
const engineLoaded = page => page.evaluate(() => performance.getEntriesByType('resource').some(e => /three|\/game\/|level-short|mount-/.test(e.name)));

const open = new Set();
async function closeAll() { for (const c of open) await c.close().catch(() => {}); open.clear(); }
async function openLevel(ctxOpts = DESKTOP, { play = true } = {}) {
  await closeAll();
  const ctx = await browser.newContext(ctxOpts);
  open.add(ctx);
  const page = await ctx.newPage();
  page.setDefaultTimeout(180000);
  const w = watch(page);
  await page.goto(`${srv.base}#mara-vey`, { waitUntil: 'load' });
  await waitState(page, ['nivel.listo'], 60000).catch(() => {});
  await settle(page, 800);
  r.check(!(await engineLoaded(page)), 'arriving at #mara-vey loads neither three.js nor the engine before «Jugar»');
  if (!play) return { ctx, page, w };
  await page.click('[data-demo-start]');
  await page.waitForFunction(s => document.querySelector(s).__level?.status === 'playing', STAGE, { timeout: 180000 }).catch(() => {});
  return { ctx, page, w };
}

if (want('continue')) await r.step('«Seguir la historia ↓» without playing', async () => {
  const { ctx, page } = await openLevel(DESKTOP, { play: false });
  await page.click('.demo-continue');
  const s = await waitState(page, ['nivel.ficha'], 60000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.ficha', '«Seguir la historia ↓» leads to the Mara Vey card', s);
  await settle(page, 1500);
  r.check(!(await engineLoaded(page)), 'continuing without playing never loads the level');
  await ctx.close();
});

if (want('desktop')) await r.step('desktop: play, pause, scroll, exit', async () => {
  const { ctx, page, w } = await openLevel();
  let s = await waitState(page, ['nivel.jugando'], 60000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.jugando', '«Jugar el nivel» mounts the short level and it plays (nivel.jugando)', `${s}, status ${await status(page)}`);
  const variant = await page.evaluate(() => performance.getEntriesByType('resource').some(e => /level-short/.test(e.name)) || !performance.getEntriesByType('resource').some(e => /\/level-[A-Z0-9]+\.js/.test(e.name)));
  r.check(variant, 'it is the short variant (the long level is not downloaded)');
  const inside = await page.evaluate(s2 => document.querySelector(s2).contains(document.activeElement), STAGE);
  r.check(inside, 'the keyboard focus is inside the level while playing');
  const bar = await page.evaluate(s2 => [...document.querySelectorAll(`${s2} .mg-bar [data-a]`)].filter(b => b.offsetParent).map(b => b.dataset.a), STAGE);
  for (const a of ['pause', 'restart', 'skip']) r.check(bar.includes(a), `toolbar control visible while playing: ${a}`, bar.join(', '));
  await page.waitForFunction(s2 => document.querySelector(s2).__level?.game?._debug?.game?.player?.grounded, STAGE, { timeout: 60000 }).catch(() => {});
  const p0 = await player(page);
  const y0 = await page.evaluate(() => scrollY);
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(([s2, x0]) => document.querySelector(s2).__level.game._debug.game.player.x > x0 + 1.5, [STAGE, p0?.x ?? 0], { timeout: 120000 }).catch(() => {});
  await page.keyboard.up('ArrowRight');
  const p1 = await player(page);
  r.check(p1 && p0 && p1.x > p0.x + 1, 'ArrowRight moves Mara right', `x ${p0?.x} → ${p1?.x}`);
  for (const k of ['Space', 'ArrowDown', 'ArrowUp']) { await page.keyboard.press(k); await page.waitForTimeout(200); }
  await page.waitForTimeout(800);
  const y1 = await page.evaluate(() => scrollY);
  r.check(Math.abs(y1 - y0) < 2, 'Space / arrows do not scroll the page while playing', `scrollY ${y0} → ${y1}`);
  // Esc pauses
  await page.keyboard.press('Escape');
  s = await waitState(page, ['nivel.pausa'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.pausa', 'Esc pauses (nivel.pausa)', s);
  await shot(page, 'game-paused', { timeout: 120000 }).catch(() => {});
  await page.click(`${STAGE} .mg-pause [data-a="resume"]`);
  s = await waitState(page, ['nivel.jugando'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.jugando', '«Continuar» resumes', s);
  // the wheel always scrolls the page; out of view the level pauses by itself
  const box = await page.locator(STAGE).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const yw = await page.evaluate(() => scrollY);
  for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(60); }
  await page.waitForTimeout(1500);
  const yw2 = await page.evaluate(() => scrollY);
  r.check(yw2 > yw + 400, 'the wheel scrolls the page while playing (the game never blocks the scroll)', `${yw} → ${yw2}`);
  const st = await status(page);
  r.check(st === 'paused', 'scrolled out of view, the level pauses by itself', st);
  // back to it, then «Salir del juego»: unmounted, the story goes on at P05
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), yw);
  await settle(page, 800);
  // paused by itself: its own pause panel offers «Continuar»
  await page.click(`${STAGE} .mg-pause [data-a="resume"]`);
  s = await waitState(page, ['nivel.jugando'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.jugando', 'back in view, «Continuar» on the pause panel resumes', s);
  await page.click(`${STAGE} .mg-bar [data-a="skip"]`);
  s = await waitState(page, ['nivel.ficha'], 60000).catch(async () => (await adv(page)).state);
  const card = await page.evaluate(() => Math.round(100 * document.getElementById('p-mara-vey').getBoundingClientRect().top / innerHeight));
  r.check(s === 'nivel.ficha' && card >= 0 && card < 50, '«Salir del juego» goes on at the Mara Vey card', `${s}, card top at ${card} % of the viewport`);
  const gone = await page.evaluate(s2 => ({ handle: document.querySelector(s2).__level?.status ?? null, canvases: document.querySelectorAll(`${s2} canvas`).length }), STAGE);
  r.check((gone.handle === null || gone.handle === 'destroyed') && gone.canvases === 0, '«Salir del juego» unmounts the level', JSON.stringify(gone));
  r.check(w.errors.length === 0, 'desktop game: no page errors', w.errors.slice(0, 5).join(' | '));
  if (w.csp.length) r.fail('game UI breaks the production CSP', [...new Set(w.csp)].slice(0, 4).join(' | '));
  await ctx.close();
});

if (want('win')) await r.step('win → full-game link, «Seguir la historia ↓»', async () => {
  const { ctx, page, w } = await openLevel();
  await waitState(page, ['nivel.jugando'], 60000).catch(() => {});
  const goal = await page.evaluate(s => document.querySelector(s).__level.game.anchors?.goal ?? null, STAGE);
  r.info('goal anchor', goal);
  if (goal) await page.evaluate(([s, g]) => document.querySelector(s).__level.game._debug.place(g.x - 3, g.y + 0.2), [STAGE, goal]);
  await page.evaluate(s => document.querySelector(s).__level.focus(), STAGE);
  await page.keyboard.down('ArrowRight');
  const s = await waitState(page, ['nivel.ganado'], 240000).catch(async () => (await adv(page)).state);
  await page.keyboard.up('ArrowRight');
  r.check(s === 'nivel.ganado', 'reaching the totem wins (nivel.ganado)', s);
  await page.waitForTimeout(1500);
  const panel = await page.evaluate(st => {
    const p = document.querySelector(`${st} .mg-win`);
    return { visible: Boolean(p && !p.hidden && p.offsetParent), links: [...(p?.querySelectorAll('a[href]') ?? [])].map(a => a.href), story: Boolean(p?.querySelector('[data-a="finish"]')) };
  }, STAGE);
  r.check(panel.visible, 'win panel is shown');
  r.check(panel.links.includes(FULL), 'win: link to the full game', panel.links.join(' | '));
  r.check(panel.story, 'win: «Seguir la historia ↓» is offered');
  await shot(page, 'game-won', { timeout: 120000 }).catch(() => {});
  await page.click(`${STAGE} .mg-win [data-a="finish"]`);
  const after = await waitState(page, ['nivel.ficha'], 60000).catch(async () => (await adv(page)).state);
  r.check(after === 'nivel.ficha', '«Seguir la historia ↓» goes on at the Mara Vey card and unmounts the level', `${after}, ${await status(page)}`);
  r.check(w.errors.length === 0, 'win: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

if (want('mobile')) await r.step('mobile', async () => {
  const { ctx, page, w } = await openLevel(MOBILE);
  const s = await waitState(page, ['nivel.jugando'], 60000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.jugando', 'mobile: the level starts', s);
  const touch = await page.evaluate(st => [...document.querySelectorAll(`${st} button`)].filter(b => b.offsetParent).map(b => { const q = b.getBoundingClientRect(); return { t: (b.innerText || b.getAttribute('aria-label') || b.dataset.a || '').trim().slice(0, 12), w: Math.round(q.width), h: Math.round(q.height), inView: q.top >= 0 && q.bottom <= innerHeight }; }), STAGE);
  r.info('mobile: level buttons', JSON.stringify(touch));
  r.check(touch.length > 0 && touch.every(t => t.inView), 'mobile: the level controls are on screen', JSON.stringify(touch));
  await page.evaluate(st => document.querySelector(st).__level.pause(), STAGE);
  await settle(page, 800);
  await shot(page, 'game-mobile', { timeout: 120000 }).catch(() => {});
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  r.check(overflow <= 0, 'mobile: no horizontal overflow', `${overflow}px`);
  r.check(w.errors.length === 0, 'mobile game: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

await closeAll();
r.save();
await browser.close();
await srv.close();
process.exitCode = r.items.some(i => i.status === 'FAIL') ? 1 : 0;
