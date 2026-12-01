// QA 3 — the playable level «El umbral» on the home page: start, keyboard play (Space / arrows do not scroll the page
// while playing), Esc pauses, restart, skip (→ the Mara Vey card, nivel.ficha), focus loss pauses, touch controls on
// mobile, win → full-game link (https://mara.davidpalmero.dev/).
import { serve, launch, DESKTOP, MOBILE, recorder, watch, shot, settle, adv, waitState } from './lib.mjs';

const r = recorder('game');
const srv = await serve();
const browser = await launch();
const FULL = 'https://mara.davidpalmero.dev/';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
const want = n => !only || only.includes(n);

const player = page => page.evaluate(() => {
  const L = document.querySelector('[data-demo-stage]').__level;
  const p = L?._debug?.game?.player;
  return p ? { x: +p.x.toFixed(2), y: +p.y.toFixed(2), grounded: !!p.grounded, status: L.status, coins: L.stats?.coins ?? null } : null;
});
const focusInfo = page => page.evaluate(() => { const a = document.activeElement; return `${a.tagName}${a.className ? '.' + String(a.className).split(' ')[0] : ''} "${(a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 30)}"`; });
const stageState = page => page.evaluate(() => document.querySelector('[data-demo-stage]').dataset.state);

// A failed step must not leave its level running (it would starve the next one of CPU).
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
  // The level is opt-in (DIRECCION §2.2): nothing of the engine loads until «Jugar el nivel».
  const before = await page.evaluate(() => performance.getEntriesByType('resource').some(e => /three|\/game\//.test(e.name)));
  r.check(!before, 'arriving at #mara-vey loads neither three.js nor the engine until «Jugar»');
  if (!play) return { ctx, page, w };
  await page.click('[data-demo-start]');
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]')?.__level, null, { timeout: 180000 });
  return { ctx, page, w };
}

if (want('desktop')) await r.step('desktop keyboard play', async () => {
  const { ctx, page, w } = await openLevel();
  let s = await waitState(page, ['nivel.jugando', 'nivel.listo'], 120000).catch(async () => (await adv(page)).state);
  r.info('arriving by #mara-vey', `state ${s}, focus ${await focusInfo(page)}`);
  if (s !== 'nivel.jugando') {
    await page.click('[data-demo-start]');
    s = await waitState(page, ['nivel.jugando'], 60000).catch(async () => (await adv(page)).state);
  }
  r.check(s === 'nivel.jugando', 'the level starts (nivel.jugando)', s);
  const focusCanvas = await page.evaluate(() => document.activeElement === document.querySelector('[data-demo-stage] canvas'));
  r.check(focusCanvas, 'the level canvas has the keyboard focus while playing', await focusInfo(page));
  const visibleButtons = await page.evaluate(() => [...document.querySelectorAll('.mara-demo-keys button, .mara-demo-keys a')].filter(b => !b.hidden && b.offsetParent).map(b => b.innerText.trim()));
  for (const b of ['Pausa', 'Reiniciar', 'Saltar el juego']) r.check(visibleButtons.some(v => v.startsWith(b)), `control visible while playing: ${b}`, visibleButtons.join(', '));
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.grounded, null, { timeout: 60000 }).catch(() => {});
  const p0 = await player(page);
  const y0 = await page.evaluate(() => scrollY);
  // hold Right (the game steps at a few fps on SwiftShader: wait on game state, not time)
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(x0 => document.querySelector('[data-demo-stage]').__level._debug.game.player.x > x0 + 1.5, p0.x, { timeout: 120000 }).catch(() => {});
  await page.keyboard.up('ArrowRight');
  const p1 = await player(page);
  r.check(p1.x > p0.x + 1, 'ArrowRight moves Mara right', `x ${p0.x} → ${p1.x}`);
  await page.keyboard.down('Space');
  await page.waitForFunction(() => !document.querySelector('[data-demo-stage]').__level._debug.game.player.grounded, null, { timeout: 60000 }).catch(() => {});
  const air = await player(page);
  await page.keyboard.up('Space');
  r.check(!air.grounded, 'Space makes her jump', `grounded ${air.grounded}, y ${air.y}`);
  for (const k of ['Space', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'KeyW', 'KeyS']) { await page.keyboard.press(k); await page.waitForTimeout(200); }
  await page.waitForTimeout(1200); // (scroll-behavior: smooth would still be moving)
  const y1 = await page.evaluate(() => scrollY);
  r.check(Math.abs(y1 - y0) < 2, 'Space / arrows do not scroll the page while playing', `scrollY ${y0} → ${y1}`);
  await settle(page, 300);
  // Esc pauses and returns focus to «Continuar la prueba»
  await page.keyboard.press('Escape');
  s = await waitState(page, ['nivel.pausa'], 30000).catch(async () => (await adv(page)).state);
  const fEsc = await focusInfo(page);
  r.check(s === 'nivel.pausa', 'Esc pauses', s);
  r.check(/Continuar la prueba/.test(fEsc), 'after Esc, focus is on «Continuar la prueba»', fEsc);
  await shot(page, 'game-paused', { timeout: 120000 }).catch(() => {});
  const pauseVisible = await page.evaluate(() => { const b = document.querySelector('[data-demo-pause]'); return !b.hidden && !!b.offsetParent; });
  if (pauseVisible) r.warn('«Pausa» button still shown while already paused', 'it does nothing then; hide it or turn it into «Continuar»');
  // a paused game gives Space back to the page
  await page.evaluate(() => document.activeElement.blur());
  const yb = await page.evaluate(() => scrollY);
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(1200);
  const ya = await page.evaluate(() => scrollY);
  r.check(ya > yb, 'paused: the keyboard scrolls the page again', `${yb} → ${ya}`);
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), yb);
  await settle(page, 1500);
  // resume
  await page.click('[data-demo-start]', { timeout: 20000 });
  s = await waitState(page, ['nivel.jugando'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.jugando', '«Continuar la prueba» resumes', s);
  // focus loss (window blur) pauses
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  s = await waitState(page, ['nivel.pausa'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.pausa', 'window blur pauses the game', s);
  await page.click('[data-demo-start]');
  await waitState(page, ['nivel.jugando'], 30000).catch(() => {});
  // Tab out of the stage pauses
  await page.evaluate(() => document.querySelector('[data-demo-stage] canvas').focus());
  await page.focus('a.skip-link').catch(() => page.evaluate(() => document.querySelector('.brand').focus()));
  s = await waitState(page, ['nivel.pausa'], 30000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.pausa', 'focus leaving the stage pauses the game', s);
  // restart
  await page.click('[data-demo-start]');
  await waitState(page, ['nivel.jugando'], 30000).catch(() => {});
  await page.click('[data-demo-restart]');
  await page.waitForTimeout(500);
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.x < 6, null, { timeout: 60000 }).catch(() => {});
  const pr = await player(page);
  s = (await adv(page)).state;
  r.check(pr.x < 6 && s === 'nivel.jugando', '«Reiniciar» puts her back at the start, playing', `x ${pr.x}, ${s}, focus ${await focusInfo(page)}`);
  // KeyR shortcut
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.x > 7, null, { timeout: 120000 }).catch(() => {});
  await page.keyboard.up('ArrowRight');
  await page.keyboard.press('KeyR');
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.x < 6, null, { timeout: 60000 }).catch(() => {});
  r.check((await player(page)).x < 6, 'R restarts', JSON.stringify(await player(page)));
  // scroll past the level (the liana takes Mara) and come back: can the visitor play again?
  await page.evaluate(() => document.querySelector('[data-demo-stage] canvas').blur());
  const tr = await page.evaluate(() => Object.fromEntries(window.__adventure.ranges().map(([id, a, b]) => [id, [a, b]])));
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), Math.round((tr.liana[0] + tr.liana[1]) / 2));
  await waitState(page, ['liana'], 60000).catch(() => {});
  await settle(page, 1000);
  await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), tr.nivel[0] + 2);
  const back = await waitState(page, ['nivel.pausa', 'nivel.listo', 'nivel.jugando'], 60000).catch(async () => (await adv(page)).state);
  await settle(page, 1500);
  let resumed = back === 'nivel.jugando';
  if (!resumed) {
    resumed = await page.click('[data-demo-start]', { timeout: 15000 }).then(() => waitState(page, ['nivel.jugando'], 30000)).then(() => true, () => false);
  }
  const why = await page.evaluate(() => { const b = document.querySelector('[data-demo-start]'); const r2 = b.getBoundingClientRect(); const top = document.elementFromPoint(r2.left + r2.width / 2, r2.top + r2.height / 2); return { stage: document.querySelector('[data-demo-stage]').dataset.state, status: document.querySelector('[data-demo-stage]').__level.status, display: getComputedStyle(b).display, covered: top && top !== b && !b.contains(top) ? top.className || top.tagName : null, rect: [Math.round(r2.top), Math.round(r2.height)] }; });
  r.check(resumed, 'after scrolling on to the liana and back, the level can be played again', `${back}; ${JSON.stringify(why)}`);
  if (!resumed) await shot(page, 'game-back-from-liana', { timeout: 120000 }).catch(() => {});
  // skip → the Mara Vey card (nivel.ficha), then the story continues by scrolling
  await page.click('[data-demo-skip]');
  s = await waitState(page, ['nivel.saltado', 'nivel.ficha'], 60000).catch(async () => (await adv(page)).state);
  r.check(['nivel.saltado', 'nivel.ficha'].includes(s), '«Saltar el juego» → nivel.saltado / the Mara Vey card', s);
  const after = await waitState(page, ['nivel.ficha', 'liana', 'tesela.llegada'], 90000).catch(async () => (await adv(page)).state);
  r.check(['nivel.ficha', 'liana', 'tesela.llegada'].includes(after), 'after skipping, the story continues at the Mara Vey card', after);
  r.check(w.errors.length === 0, 'desktop game: no page errors', w.errors.slice(0, 5).join(' | '));
  if (w.csp.length) r.fail('game UI breaks the production CSP (style-src \'self\'): injected <style> and style="" attributes are blocked', [...new Set(w.csp)].length + ' distinct violations');
  await ctx.close();
});

if (want('continue')) await r.step('«Seguir la historia ↓» without playing', async () => {
  const { ctx, page } = await openLevel(DESKTOP, { play: false });
  await waitState(page, ['nivel.listo'], 120000).catch(() => {});
  await page.click('.demo-continue');
  const s = await waitState(page, ['nivel.ficha'], 60000).catch(async () => (await adv(page)).state);
  r.check(s === 'nivel.ficha', '«Seguir la historia ↓» leads to the Mara Vey card', s);
  const loaded = await page.evaluate(() => Boolean(document.querySelector('[data-demo-stage]').__level));
  r.check(!loaded, 'continuing without playing never loads the level', String(loaded));
  await ctx.close();
});

if (want('win')) await r.step('win → full-game link', async () => {
  const { ctx, page, w } = await openLevel();
  await waitState(page, ['nivel.jugando', 'nivel.listo'], 120000).catch(() => {});
  if ((await adv(page)).state !== 'nivel.jugando') await page.click('[data-demo-start]');
  await waitState(page, ['nivel.jugando'], 60000).catch(() => {});
  const goal = await page.evaluate(() => document.querySelector('[data-demo-stage]').__level.anchors?.goal ?? null);
  r.info('goal anchor', goal);
  await page.evaluate(g => document.querySelector('[data-demo-stage]').__level._debug.place((g?.x ?? 134.5) - 3, (g?.y ?? 7) + 0.2), goal);
  await page.evaluate(() => document.querySelector('[data-demo-stage] canvas').focus());
  await page.keyboard.down('ArrowRight');
  const s = await waitState(page, ['nivel.ganado'], 240000).catch(async () => (await adv(page)).state);
  await page.keyboard.up('ArrowRight');
  r.check(s === 'nivel.ganado', 'reaching the totem wins (nivel.ganado)', s);
  await page.waitForTimeout(1500);
  const panel = await page.evaluate(() => {
    const c = document.querySelector('[data-demo-complete]');
    const links = [...document.querySelectorAll('[data-demo-stage] a[href]')].filter(a => a.offsetParent).map(a => ({ href: a.href, text: a.innerText.trim() }));
    return { visible: !c.hidden && !!c.offsetParent, links, focus: document.activeElement.href ?? document.activeElement.tagName };
  });
  r.check(panel.visible, 'win panel «Has llegado al tótem» is shown');
  r.check(panel.links.some(l => l.href === FULL), 'win: link to the full game present', panel.links.map(l => `${l.text} → ${l.href}`).join(' | '));
  r.check(panel.focus === FULL, 'win: focus moves to the full-game link', panel.focus);
  await shot(page, 'game-won', { timeout: 120000 }).catch(() => {});
  r.check(w.errors.length === 0, 'win: no page errors', w.errors.slice(0, 4).join(' | '));
  await ctx.close();
});

if (want('mobile')) await r.step('mobile touch controls', async () => {
  const { ctx, page, w } = await openLevel(MOBILE);
  let s = await waitState(page, ['nivel.jugando', 'nivel.listo'], 120000).catch(async () => (await adv(page)).state);
  if (s !== 'nivel.jugando') { await page.tap('[data-demo-start]'); s = await waitState(page, ['nivel.jugando'], 60000).catch(async () => (await adv(page)).state); }
  r.check(s === 'nivel.jugando', 'mobile: the level starts', s);
  const touch = await page.evaluate(() => [...document.querySelectorAll('[data-demo-control]')].map(b => { const r2 = b.getBoundingClientRect(); return { c: b.dataset.demoControl, visible: !!b.offsetParent && r2.width > 0, w: Math.round(r2.width), h: Math.round(r2.height), inView: r2.top >= 0 && r2.bottom <= innerHeight }; }));
  r.check(touch.length === 3 && touch.every(t => t.visible && t.inView), 'mobile: ← → Saltar buttons visible on screen', JSON.stringify(touch));
  r.check(touch.every(t => t.w >= 44 && t.h >= 44), 'mobile: touch targets ≥ 44×44', touch.map(t => `${t.c} ${t.w}×${t.h}`).join(', '));
  await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.grounded, null, { timeout: 60000 }).catch(() => {});
  const p0 = await player(page);
  const cdp = await ctx.newCDPSession(page);
  const box = await page.locator('[data-demo-control="right"]').boundingBox();
  const pt = { x: box.x + box.width / 2, y: box.y + box.height / 2, id: 1 };
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] });
  await page.waitForFunction(x0 => document.querySelector('[data-demo-stage]').__level._debug.game.player.x > x0 + 1, p0.x, { timeout: 120000 }).catch(() => {});
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  const p1 = await player(page);
  r.check(p1.x > p0.x + 0.5, 'mobile: holding → moves her right', `x ${p0.x} → ${p1.x}`);
  const jb = await page.locator('[data-demo-control="jump"]').boundingBox();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: jb.x + jb.width / 2, y: jb.y + jb.height / 2, id: 2 }] });
  await page.waitForFunction(() => !document.querySelector('[data-demo-stage]').__level._debug.game.player.grounded, null, { timeout: 60000 }).catch(() => {});
  const pj = await player(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  r.check(!pj.grounded, 'mobile: «Saltar» jumps', JSON.stringify(pj));
  await page.evaluate(() => document.querySelector('[data-demo-stage]').__level.pause());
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
