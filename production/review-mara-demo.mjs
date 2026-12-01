// Browser review of the portfolio level (src/game) on its standalone test page, production/game-test.html.
//
//   node production/build-mara-demo.mjs && node production/review-mara-demo.mjs [--only desktop|shared|mobile]
//
// Serves the repository root itself (any free port), drives headless Chromium (playwright; SwiftShader) and checks:
//   • mount: 'ready', no page errors, no 404, only the files the level needs (assets/game/**) are requested
//   • a scripted keyboard run through the whole level to the goal ('won'), sampling her position every frame:
//     no tunnelling (her body never inside solid tiles, no frame-to-frame teleport), no stuck spot
//   • restart (back at the start, coins reset), skip (at the edge, 'skipped'), pause on window blur / hidden tab /
//     focus leaving the level (keys go back to the page), Esc pauses and resumes
//   • the shared-renderer mode (the page's own WebGLRenderer, as the portfolio passes it)
//   • touch emulation on a portrait phone: the overlay shows, the buttons move and jump her
// Screenshots (deviceScaleFactor 1) go to $GAME_SHOTS or the scratch folder below.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium, devices } = playwright;

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const shots = process.env.GAME_SHOTS || '/tmp/claude-0/-home-user/8946d022-efb6-5bc6-b911-4e854715e542/scratchpad/game-shots';
fs.mkdirSync(shots, { recursive: true });
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;

// ---------------------------------------------------------------- static server (repo root)
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.glb': 'model/gltf-binary',
  '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/production/game-test.html`;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const results = [];
const ok = (name, detail = '') => { const s = `PASS ${name}${detail ? ` — ${detail}` : ''}`; results.push(s); console.log(s); };

async function open(page, query = '') {
  const errors = [], requests = [];
  page.setDefaultTimeout(600000);   // (headless SwiftShader draws the level at a few frames per second)
  page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
  page.on('crash', () => console.log('PAGE CRASHED'));
  page.on('close', () => console.log('page closed'));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console ${m.text()}`); });
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  page.on('request', (r) => requests.push(r.url()));
  await page.goto(`${base}${query}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__events?.some((e) => e.type === 'ready'), null, { timeout: 120000 });
  return { errors, requests };
}
/** The first-play card and the goal chip, as the visitor sees them (DOM state, not timing). */
const overlay = (page) => page.evaluate(() => {
  const vis = (el) => !!el && !el.hidden && !el.classList.contains('is-off') && getComputedStyle(el).display !== 'none';
  const root = document.querySelector('.mg-root'), intro = root.querySelector('.mg-intro');
  return { intro: vis(intro), goal: vis(root.querySelector('.mg-goal')), touch: root.classList.contains('is-touch'),
    keyRow: vis(intro.querySelector('.mg-keyrow')), touchRow: vis(intro.querySelector('.mg-touchrow')),
    text: intro.textContent.replace(/\s+/g, ' ').trim(), goalText: root.querySelector('.mg-goal').textContent.replace(/\s+/g, ' ').trim() };
});
async function shot(page, name) {
  // headless SwiftShader draws a few frames per second: freeze the level's loop for a still frame, then go on
  await page.evaluate(() => { window.__game?._debug.freeze(true); window.__game?._debug.flush(); });
  await page.screenshot({ path: path.join(shots, `${name}.png`), timeout: 120000 });
  await page.evaluate(() => window.__game?._debug.freeze(false));
}
const st = (page) => page.evaluate(() => {
  const g = window.__game._debug.game, p = g.player;
  return { x: p.x, y: p.y, vx: p.vx, vy: p.vy, grounded: p.grounded, state: g.state, status: window.__game.status, coins: g.stats.coinsLevel,
    liana: !!p.liana, falls: g.stats.falls };
});
async function hold(page, keys, ms) {
  for (const k of keys) await page.keyboard.down(k);
  await page.waitForTimeout(ms);
  for (const k of keys) await page.keyboard.up(k);
}

/**
 * The scripted run: a keyboard "bot" inside the page that dispatches the real key events a player would (window
 * keydown / keyup, the events the level listens to). It decides once per fixed 120 Hz step (the level's QA step hook),
 * so the run is the same on a slow headless GPU as on a phone: it holds Right and jumps at the authored take-off
 * spots, and lets go of the liana on the forward swing. Every step is checked in the page: her body never inside a
 * solid tile, no step moves her more than 0.5 tile (tunnelling), progress at least every 2.5 s of game time.
 */
/**
 * The short level's bot («Corto», src/game/level-short.js), installed on the level's fixed-step hook: it walks right,
 * jumps the step and the pool gap, waits at the edge for the gliding platform, walks onto it, rides, leaps to the
 * ledge, walks to the totem. Same checks per step as scriptedRun. `idle` s of standing first (the intro card shows).
 */
function shortBot(page, { idle = 0 } = {}) {
  return page.evaluate((idle) => new Promise((resolve) => {
    const dbg = window.__game._debug, g = dbg.game, m = g.map;
    const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true }));
    const mover = g.entities.find((e) => e.isPlatform);
    const jumps = [{ at: 13.7, hold: 0.14 }, { at: 22.3, hold: 0.30 }];
    const out = { problems: [], t: 0, steps: 0, maxStep: 0, playT: 0, waits: 0 };
    let next = 0, jumpUntil = -1, phase = 'idle', px = g.player.x, py = g.player.y, lastX = px, lastProgT = 0, wasOn = false;
    dbg.onStep((dt) => {
      const p = g.player;
      out.t += dt; out.steps++;
      if (phase !== 'idle') out.playT += dt;
      const onPlat = !!mover?.riding, jumpOn = onPlat !== wasOn; wasOn = onPlat;
      if (g.state === 'play' && !jumpOn) {
        const d = Math.hypot(p.x - px, p.y - py);
        out.maxStep = Math.max(out.maxStep, d);
        if (d > 0.5) out.problems.push(`tunnel ${d.toFixed(2)} at x ${px.toFixed(2)}`);
        for (const x of [p.x - 0.25, p.x, p.x + 0.25]) for (const y of [p.y + 0.15, p.y + 0.8, p.y + 1.4]) {
          if (m.isSolid(Math.floor(x), Math.floor(y))) { out.problems.push(`inside solid at ${p.x.toFixed(2)},${p.y.toFixed(2)}`); break; }
        }
        if (p.x > lastX + 0.5) { lastX = p.x; lastProgT = out.t; }
        if (phase !== 'wait' && phase !== 'ride' && phase !== 'idle' && out.t - lastProgT > 4.5) { out.problems.push(`stuck at ${p.x.toFixed(2)},${p.y.toFixed(2)}`); lastProgT = out.t; }
      } else lastProgT = out.t;
      if (phase === 'wait' || phase === 'ride' || phase === 'idle') lastProgT = out.t;
      px = p.x; py = p.y;
      if (g.state === 'rescue') { out.falls = (out.falls ?? 0) + (out.inRescue ? 0 : 1); out.inRescue = true; next = jumps.findIndex((q) => q.at >= g.safeGround.x - 0.01); if (next < 0) next = jumps.length; phase = 'run'; key('keydown', 'ArrowRight'); return; }
      out.inRescue = false;
      if (jumpUntil >= 0 && out.t >= jumpUntil) { key('keyup', 'Space'); jumpUntil = -1; }
      if (phase === 'idle') { if (out.t >= idle) { phase = 'run'; key('keydown', 'ArrowRight'); } return; }
      const j = jumps[next];
      if (j && p.grounded && p.x >= j.at && g.state === 'play') { key('keydown', 'Space'); jumpUntil = out.t + j.hold; next++; }
      const left = mover.x - mover.w / 2, right = mover.x + mover.w / 2;
      if (phase === 'run' && p.x > 30.4 && p.x < 31 && p.grounded) { key('keyup', 'ArrowRight'); phase = 'wait'; out.waits++; }
      if (phase === 'wait' && left < 31.15 && mover.x <= mover.px) { key('keydown', 'ArrowRight'); phase = 'board'; }
      if (phase === 'board' && p.x > left + 1.6 && p.grounded) { key('keyup', 'ArrowRight'); phase = 'ride'; }
      if (phase === 'ride' && right > 38.85) { key('keydown', 'ArrowRight'); key('keydown', 'Space'); jumpUntil = out.t + 0.25; phase = 'leap'; }
      if (phase === 'leap' && p.grounded && p.x > 40.5) phase = 'goal';
      if (g.state === 'clear' || out.t > 60) {
        key('keyup', 'ArrowRight'); key('keyup', 'Space');
        dbg.onStep(null);
        out.clearT = out.playT;
        resolve(out);
      }
    });
  }), idle);
}

function scriptedRun(page) {
  return page.evaluate(() => new Promise((resolve) => {
    const dbg = window.__game._debug, g = dbg.game, m = g.map;
    const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true }));
    const plan = [   // take-off x (reached while grounded) → hold Jump for s
      { at: 13.7, hold: 0.14 },                                                    // the one-tile step
      { at: 22.3, hold: 0.30 },                                                    // the pool gap
      { at: 31.3, hold: 0.12 }, { at: 32.4, hold: 0.12 }, { at: 33.4, hold: 0.14 },   // the carved stair
      { at: 46.7, hold: 0.26 },                                                    // off the ledge onto the liana
      { at: 66.2, hold: 0.22 }, { at: 71.2, hold: 0.22 }, { at: 76.2, hold: 0.22 },   // the three rising pillars
      { at: 83.7, hold: 0.26 },                                                    // off the summit onto the second liana
      { at: 110.2, hold: 0.20 }, { at: 116.2, hold: 0.20 },                        // the stepping stones
    ];
    const out = { samples: [], problems: [], t: 0, steps: 0, maxStep: 0 };
    let next = 0, jumpUntil = -1, released = new Set(), wasOnRope = false, lastX = g.player.x, lastProgT = 0, px = g.player.x, py = g.player.y;
    key('keydown', 'ArrowRight');
    dbg.onStep((dt) => {
      const p = g.player;
      out.t += dt; out.steps++;
      const caught = !!p.liana !== wasOnRope; wasOnRope = !!p.liana;   // (the catch snaps her onto the rope: not a tunnel)
      if (g.state === 'play' && !caught) {
        const d = Math.hypot(p.x - px, p.y - py);
        out.maxStep = Math.max(out.maxStep, d);
        if (d > 0.5) out.problems.push(`tunnel ${d.toFixed(2)} at x ${px.toFixed(2)}`);
        for (const x of [p.x - 0.25, p.x, p.x + 0.25]) for (const y of [p.y + 0.15, p.y + 0.8, p.y + 1.4]) {
          if (m.isSolid(Math.floor(x), Math.floor(y))) { out.problems.push(`inside solid at ${p.x.toFixed(2)},${p.y.toFixed(2)}`); break; }
        }
        if (p.x > lastX + 0.5) { lastX = p.x; lastProgT = out.t; }
        if (out.t - lastProgT > 2.5) { out.problems.push(`stuck at ${p.x.toFixed(2)},${p.y.toFixed(2)}`); lastProgT = out.t; }
      } else { lastProgT = out.t; }
      px = p.x; py = p.y;
      if (out.steps % 6 === 0) out.samples.push([+out.t.toFixed(2), +p.x.toFixed(2), +p.y.toFixed(2), g.state, p.liana ? 1 : 0]);
      if (jumpUntil >= 0 && out.t >= jumpUntil) { key('keyup', 'Space'); jumpUntil = -1; }
      if (g.state === 'rescue') { next = plan.findIndex((q) => q.at >= g.safeGround.x - 0.01); released.clear(); out.rescues = (out.rescues ?? 0) + 1; }
      const st = plan[next];
      if (st && p.grounded && p.x >= st.at && g.state === 'play') { key('keydown', 'Space'); jumpUntil = out.t + st.hold; next++; }
      if (p.liana && !released.has(p.liana.e) && p.liana.th > 0.35 && p.liana.w > 0) { key('keydown', 'Space'); jumpUntil = out.t + 0.2; released.add(p.liana.e); }
      if (g.state === 'clear' || out.t > 60) {
        key('keyup', 'ArrowRight'); key('keyup', 'Space');
        dbg.onStep(null);
        out.clearT = out.t;
        resolve(out);
      }
    });
  }));
}

try {
  // ============================================================ desktop, own canvas
  if (!only || only === 'desktop') {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const { errors, requests } = await open(page, '?q=low&introms=600000');
    await page.waitForFunction(() => window.__game._debug.R.renderer.info.render.frame >= 2, null, { timeout: 120000 });
    await shot(page, 'd0-ready');
    const assetReqs = requests.filter((u) => u.includes('/assets/'));
    const mine = (u) => u.includes('/assets/game/') || u.endsWith('/assets/mara/hero.glb');   // (+ the shared Mara on this page)
    assert.ok(assetReqs.every(mine), `unexpected asset requests ${assetReqs.filter((u) => !mine(u))}`);
    fs.writeFileSync(path.join(shots, 'requests.txt'), assetReqs.join('\n'));
    ok('mount desktop', `${assetReqs.length} asset files, ${errors.length} errors`);
    await page.click('#start');
    await page.waitForFunction(() => window.__game._debug.game.player.grounded && window.__game.status === 'playing');
    await page.waitForTimeout(300);
    await shot(page, 'd1-landed');
    const s0 = await st(page);
    assert.ok(Math.abs(s0.x - 4.5) < 0.6 && Math.abs(s0.y - 3) < 0.05, `landed at ${s0.x},${s0.y}`);
    ok('fromDrop lands on the start', `x ${s0.x.toFixed(2)} y ${s0.y.toFixed(2)}`);
    // the first-play card: on until the first input, then the goal chip; she does not move by herself
    await page.waitForTimeout(600);
    let o = await overlay(page);
    assert.ok(o.intro && o.keyRow && !o.touchRow && !o.goal, `intro card (keyboard variant) on landing: ${JSON.stringify(o)}`);
    assert.match(o.text, /Este nivel se juega.*mover.*saltar.*sigue bajando/);
    assert.ok(Math.abs((await st(page)).x - s0.x) < 0.01, 'no movement before the first input');
    await shot(page, 'o-d1-intro');
    await page.evaluate(() => { window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight', key: 'ArrowRight' })); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight', key: 'ArrowRight' })); });
    await page.waitForTimeout(700);
    o = await overlay(page);
    assert.ok(!o.intro && o.goal, `first input: card gone, goal chip shown: ${JSON.stringify(o)}`);
    assert.match(o.goalText, /Llega al tótem del sol.*m/);
    ok('onboarding: intro card until the first input, then the goal chip', o.goalText);
    const runP = scriptedRun(page);
    runP.catch(() => {});   // (a failure below must not be masked by this one's rejection when the browser closes)
    for (const [x, name] of [[23.5, 'd3-gap'], [49.5, 'd5-liana'], [73, 'd6a-pillars'], [86.5, 'd6b-liana2'], [100, 'd6c-stair'], [114, 'd6d-stones']]) {
      await page.waitForFunction((x) => window.__game._debug.game.player.x >= x || window.__game.status !== 'playing', x, { timeout: 900000 })
        .catch(async (e) => { throw new Error(`never reached x ${x}: ${JSON.stringify(await st(page))}`); });
      if ((await st(page)).status === 'playing') await shot(page, name);
    }
    const run = await runP;
    fs.writeFileSync(path.join(shots, 'run-path.json'), JSON.stringify(run.samples));
    assert.deepEqual(run.problems, [], 'path problems');
    await page.waitForFunction(() => window.__game.status === 'won', null, { timeout: 900000 });
    const end = await st(page);
    ok('scripted run to the goal', `${run.clearT.toFixed(1)} s of game time to the totem, ${end.coins} coins, ${end.falls} falls, `
      + `${run.steps} steps checked (max ${run.maxStep.toFixed(3)} tile/step), no tunnelling / stuck spot`);
    await page.waitForTimeout(1200);
    await shot(page, 'd6-won');
    const won = await page.evaluate(() => window.__events.find((e) => e.type === 'won')?.detail);
    assert.ok(won && won.anchors?.liana, 'won event with anchors');
    assert.ok(Math.abs((await st(page)).x - 140.6) < 0.3, 'she stops at the edge by the rope');
    assert.ok(await page.locator('.mg-win a[href="https://mara.davidpalmero.dev/"]').isVisible(), 'win panel links the full game');
    ok('won: victory at the edge, panel with the full-game link');

    await page.click('.mg-win [data-a="restart"]');
    await page.waitForTimeout(400);
    let s = await st(page);
    assert.equal(s.status, 'playing'); assert.equal(s.coins, 0); assert.ok(Math.abs(s.x - 4.5) < 0.6, `restart x ${s.x}`);
    ok('restart', 'back at the start, coins reset, playing');

    await page.keyboard.press('Escape');
    s = await st(page); assert.equal(s.status, 'paused');
    await page.waitForTimeout(200);
    await shot(page, 'd7-paused');
    await page.keyboard.press('Escape');
    s = await st(page); assert.equal(s.status, 'playing');
    ok('Esc pauses and resumes');

    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    s = await st(page); assert.equal(s.status, 'paused');
    await page.click('.mg-pause [data-a="resume"]');
    s = await st(page); assert.equal(s.status, 'playing');
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    s = await st(page); assert.equal(s.status, 'paused');
    await page.evaluate(() => { delete document.hidden; });
    ok('pause on window blur and on a hidden tab');

    await page.click('.mg-pause [data-a="resume"]');
    await page.evaluate(() => { const b = document.createElement('button'); b.id = 'outside'; b.textContent = 'fuera'; document.body.appendChild(b); });
    await page.focus('#outside');
    s = await st(page); assert.equal(s.status, 'paused');
    const prevented = await page.evaluate(() => { const e = new KeyboardEvent('keydown', { code: 'Space', key: ' ', bubbles: true, cancelable: true }); document.getElementById('outside').dispatchEvent(e); return e.defaultPrevented; });
    assert.equal(prevented, false, 'Space is left to the page while paused');
    ok('focus leaving the level pauses it; keys are left to the page');

    await page.click('.mg-pause [data-a="skip"]');
    await page.waitForTimeout(500);
    s = await st(page);
    assert.equal(s.status, 'skipped'); assert.ok(Math.abs(s.x - 140.6) < 0.05);
    await shot(page, 'd8-skipped');
    ok('skip', 'at the edge by the long liana');
    assert.deepEqual(errors, []);
    ok('desktop: no page errors');
    await ctx.close();
  }

  // ============================================================ shared renderer
  if (!only || only === 'shared') {
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 640 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const { errors } = await open(page, '?shared&auto&q=med');
    await page.waitForFunction(() => window.__game._debug.game.player.grounded && window.__game.status === 'playing');
    await page.waitForTimeout(400);
    assert.ok(await page.evaluate(() => window.__game._debug.R.shared));
    await page.keyboard.down('ArrowRight');
    await page.waitForFunction(() => window.__game._debug.game.player.x > 8);
    await page.keyboard.up('ArrowRight');
    await shot(page, 's1-shared');
    const s = await st(page); assert.ok(s.x > 8, `moved ${s.x}`);
    assert.deepEqual(errors, []);
    ok('shared renderer', `moved to x ${s.x.toFixed(1)}`);
    await page.evaluate(() => window.__game.dispose());
    ok('dispose');
    await ctx.close();
  }

  // ============================================================ phone, portrait, touch
  if (!only || only === 'mobile') {
    const ctx = await browser.newContext({ ...devices['Pixel 7'], deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const { errors } = await open(page, '?introms=600000');
    await page.tap('#start');
    await page.waitForFunction(() => window.__game._debug.game.player.grounded && window.__game.status === 'playing');
    await page.waitForTimeout(300);
    assert.ok(await page.locator('.mg-tb-jump').isVisible(), 'touch overlay visible');
    const o = await overlay(page);
    assert.ok(o.intro && o.touch && o.touchRow && !o.keyRow, `touch variant of the intro card: ${JSON.stringify(o)}`);
    const maraPx = await page.evaluate(() => Math.round(window.__game.departureFrame().height * document.getElementById('stage').clientHeight));
    assert.ok(maraPx >= 90, `Mara is ${maraPx} px tall in portrait`);
    await page.evaluate(() => window.__game._debug.holdIntro(true));
    await page.waitForTimeout(600);
    await shot(page, 'o-m1-intro');
    await page.evaluate(() => window.__game._debug.holdIntro(false));
    ok('mobile: touch variant of the intro card; portrait camera', `Mara ${maraPx} px tall`);
    await shot(page, 'm1-touch');
    const box = async (sel) => page.locator(sel).boundingBox();
    const right = await box('.mg-tb[data-act="right"]'), jump = await box('.mg-tb[data-act="jump"]');
    const cdp = await ctx.newCDPSession(page);
    const pt = (b, id) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2, id });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(right, 1)] });
    await page.waitForFunction(() => window.__game._debug.game.player.x > 12.8);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(right, 1), pt(jump, 2)] });
    await page.waitForTimeout(220);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [pt(right, 1)] });
    await page.waitForFunction(() => { const p = window.__game._debug.game.player; return p.grounded && p.y > 3.99 && p.x > 15.2; });
    await shot(page, 'm2-touch-run');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    const s = await st(page);
    assert.ok(s.x > 15.2 && s.y >= 4 - 0.01, `touch moved her onto the step: ${s.x.toFixed(2)}, ${s.y.toFixed(2)}`);
    ok('touch: ◀ ▶ and JUMP drive her', `x ${s.x.toFixed(1)} y ${s.y.toFixed(1)}`);
    await page.evaluate(() => window.__game.skip());
    await page.waitForTimeout(600);
    await shot(page, 'm3-skipped');
    assert.equal(await page.locator('.mg-tb-jump').isVisible(), false, 'touch overlay hidden after the level');
    assert.deepEqual(errors, []);
    ok('mobile: overlay hides when the level is over; no page errors');
    await ctx.close();
  }
  // ============================================================ the portfolio page (index.html): one renderer, the beats
  if (!only || only === 'page') {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 560 }, deviceScaleFactor: 1 });
    await ctx.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      window.__gl = 0;
      HTMLCanvasElement.prototype.getContext = function (type, ...a) {
        const c = get.call(this, type, ...a);
        if (c && /webgl/.test(type) && !this.__counted) { this.__counted = true; window.__gl++; }
        return c;
      };
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(900000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(base.replace('production/game-test.html', 'index.html?quality=low'), { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    const L = () => page.evaluate(() => {
      const st = document.querySelector('[data-demo-stage]'), l = st.__level, g = l?._debug.game;
      return { state: st.dataset.state, status: l?.status, x: g?.player.x, y: g?.player.y, claimed: g?.hero.claimed,
        scene: window.__adventure?.scene, adv: window.__adventure?.state, gl: window.__gl, mara: !!g?.hero.mara };
    });
    // the story's own scroll ranges (src/core/beats.js): through the fall, then the start of the level's band
    const tr = await page.evaluate(() => Object.fromEntries(window.__adventure.ranges().map(([id, a, b]) => [id, [a, b]])));
    const top = tr.nivel[0] + 2;
    for (const f of [0.35, 0.7, 0.9]) { await page.evaluate((y) => scrollTo(0, y), Math.round(tr.caida[0] + (tr.caida[1] - tr.caida[0]) * f)); await page.waitForTimeout(3000); }
    await shot(page, 'p1-caida');
    await page.evaluate((y) => scrollTo(0, y), top);
    await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level?.status === 'playing');
    let s = await L();
    assert.equal(s.gl, 1, 'one WebGL context on the page');
    assert.ok(s.claimed && s.mara, 'the level drives the shared Mara');
    const o = await overlay(page);
    assert.ok(o.intro || o.goal, `the page shows the intro card (or, after it, the goal chip): ${JSON.stringify(o)}`);
    assert.ok(Math.abs(s.x - 4.5) < 0.1 && Math.abs(s.y - 3) < 0.05, `she starts where the fall lands her: ${s.x}, ${s.y}`);
    ok('page: the fall lands on the level start, the level plays with the shared renderer and Mara', `1 WebGL context, ${s.adv}`);
    await page.focus('[data-demo-stage] canvas');
    await page.keyboard.down('ArrowRight');
    await page.waitForFunction(() => document.querySelector('[data-demo-stage]').__level._debug.game.player.x > 6);
    await page.keyboard.up('ArrowRight');
    await shot(page, 'p2-nivel');
    ok('page: the page keyboard (src/core/input.js) drives her', `x ${(await L()).x.toFixed(2)}`);
    await page.keyboard.press('Escape');
    s = await L(); assert.equal(s.status, 'paused'); assert.equal(s.state, 'paused');
    ok('page: Esc pauses (stage state paused)');
    await page.click('[data-demo-skip]');
    await page.waitForFunction(() => window.__adventure?.scene === 'liana' || window.__adventure?.scene !== 'nivel');
    await page.waitForTimeout(6000);
    s = await L();
    await shot(page, 'p3-liana');
    ok('page: skip → the story moves on', `${s.adv}, level ${s.status}, Mara held by the level: ${s.claimed}`);
    await page.evaluate((y) => scrollTo(0, y), top);
    await page.waitForFunction(() => window.__adventure?.scene === 'nivel');
    await page.waitForTimeout(6000);
    s = await L();
    assert.ok(s.claimed && Math.abs(s.x - 140.6) < 0.05, `back in the level she stands at the edge: ${JSON.stringify(s)}`);
    await shot(page, 'p4-back');
    assert.deepEqual(errors, []);
    ok('page: back in the level she is the level\'s again at the edge; no page errors');
    await ctx.close();
  }

  // ============================================================ the film's short level («Corto»): API, run, timing
  if (!only || only === 'short') {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const { errors } = await open(page, '?variant=short&q=low&introms=600000');
    await page.click('#start');
    await page.waitForFunction(() => window.__game._debug.game.player.grounded && window.__game.status === 'playing');
    const mover = await page.evaluate(() => window.__game._debug.game.entities.some((e) => e.isPlatform));
    assert.ok(mover, 'the gliding stone platform is in the level');
    const run = await shortBot(page);
    assert.deepEqual(run.problems, [], 'path problems');
    await page.waitForFunction(() => window.__game.status === 'won');
    const end = await st(page);
    ok('short: scripted run to the totem', `${run.clearT.toFixed(1)} s of game time (bot, walking; ${run.waits} wait for the platform, ${run.falls ?? 0} falls), `
      + `${end.coins} coins, ${run.steps} steps checked (max ${run.maxStep.toFixed(3)} tile/step)`);
    fs.writeFileSync(path.join(shots, 'short-run.json'), JSON.stringify({ clearT: run.clearT, steps: run.steps, coins: end.coins }));
    await page.waitForFunction(() => !document.querySelector('.mg-win').hidden);
    assert.ok(await page.locator('.mg-win a[href="https://mara.davidpalmero.dev/"]').isVisible(), 'win: full-game link');
    assert.ok(await page.locator('.mg-win [data-a="finish"]').isVisible(), 'win: «Seguir la historia»');
    await shot(page, 'short-won');
    await page.click('.mg-win [data-a="finish"]');
    assert.ok(await page.evaluate(() => window.__events.some((e) => e.type === 'finish')), 'finish event');
    ok('short: win panel → full game link + «Seguir la historia» (finish)');
    assert.deepEqual(errors, []);
    await ctx.close();

    // the film's API (src/game/mount.js): mountLevel on «Jugar», onSkip, destroy releases everything
    const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page2 = await ctx2.newPage();
    page2.setDefaultTimeout(600000);
    const errors2 = [];
    page2.on('pageerror', (e) => errors2.push(e.message));
    page2.on('response', (r) => { if (r.status() >= 400) errors2.push(`${r.status()} ${r.url()}`); });
    await page2.goto(`${base}?mount&variant=short&q=low`);
    await page2.waitForSelector('#start');
    assert.equal(await page2.evaluate(() => document.querySelectorAll('canvas').length), 0, 'no canvas before «Jugar»');
    await page2.click('#start');
    await page2.waitForFunction(() => window.__game?.status === 'playing');
    assert.ok(await page2.evaluate(() => document.activeElement?.closest('#stage') != null), 'focus in the level');
    await page2.click('.mg-bar [data-a="skip"]');
    await page2.waitForFunction(() => window.__skipped === true);
    await page2.evaluate(() => window.__handle.destroy());
    const left = await page2.evaluate(() => ({ canvases: document.querySelectorAll('canvas').length, hud: !!document.querySelector('.mg-root'), status: window.__handle.status }));
    assert.deepEqual(left, { canvases: 0, hud: false, status: 'destroyed' });
    assert.deepEqual(errors2, []);
    ok('short: mountLevel(container, {variant:"short", onFinish, onSkip}) → «Salir del juego» calls onSkip; destroy() leaves nothing');
    await ctx2.close();
  }

  // ============================================================ recordings of the short level (frame-stepped, 30 fps)
  if (only === 'record') {
    const rec = process.env.GAME_REC || '/tmp/claude-0/-home-user/8946d022-efb6-5bc6-b911-4e854715e542/scratchpad/juego';
    for (const [name, size] of [['short-1280x720', { viewport: { width: 1280, height: 720 } }], ['short-390x844', { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } }]]) {
      if (process.env.REC_ONLY && !name.includes(process.env.REC_ONLY)) continue;
      const ctx = await browser.newContext({ ...size, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await open(page, '?variant=short&q=low&introms=600000');
      await page.evaluate(() => { document.getElementById('log').style.display = 'none'; });
      if (size.isMobile) await page.tap('#start'); else await page.click('#start');
      await page.waitForFunction(() => window.__game._debug.game.player.grounded && window.__game.status === 'playing');
      await page.evaluate(() => window.__game._debug.freeze(true));   // from here every frame is stepped by hand
      const dir = path.join(rec, `${name}-frames`);
      fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
      const botP = shortBot(page, { idle: 1.0 });
      let n = 0, wonAt = -1;
      for (;;) {
        const state = await page.evaluate(() => { window.__game.update(1 / 30); window.__game._debug.flush(); return window.__game.status; });
        await page.screenshot({ path: path.join(dir, `${String(n).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 88, timeout: 600000 });
        n++;
        if (state === 'won' && wonAt < 0) wonAt = n;
        if ((wonAt > 0 && n - wonAt > 75) || n > 30 * 40) break;
      }
      await botP;
      const mp4 = path.join(rec, `${name}.mp4`);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', path.join(dir, '%04d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', mp4]);
      ok(`recording ${name}`, `${n} frames → ${mp4}`);
      await ctx.close();
    }
  }

  // ============================================================ beauty shots, high tier (each part of the level)
  if (only === 'beauty') {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const { errors } = await open(page, '?q=high&notoolbar');
    await page.click('#start');
    await page.waitForFunction(() => window.__game._debug.game.player.grounded, null, { timeout: 300000 });
    for (const [x, y, name] of [[6, 3, 'h1-start'], [24, 4, 'h2-gap'], [40, 7, 'h3-ledge'], [46.5, 7, 'h4-liana'], [72, 9, 'h5-pillars'], [84, 13, 'h6-liana2'], [114, 8, 'h7-stones'], [131, 7, 'h8-goal']]) {
      await page.evaluate(([x, y]) => { window.__game._debug.freeze(true); window.__game._debug.place(x, y); }, [x, y]);
      await shot(page, name);
    }
    await page.evaluate(() => window.__game.skip());
    await page.waitForTimeout(3000);
    await shot(page, 'h6-edge');
    assert.deepEqual(errors, []);
    ok('beauty shots (high tier)');
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
console.log(`\n${results.length} checks passed. Screenshots: ${shots}`);
