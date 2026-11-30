import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const base = process.env.PORTFOLIO_REVIEW_URL || 'http://localhost:5501';
const output = new URL('../tmp/review-demo/', import.meta.url);
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
const save = (page, name) => page.screenshot({ path: fileURLToPath(new URL(`${name}.jpg`, output)) });
const scrollToDescent = (page, fraction) => page.evaluate(fraction => {
  const stage = document.querySelector('[data-demo-stage]').getBoundingClientRect();
  const chapter = document.querySelector('.cinema').getBoundingClientRect();
  const header = document.querySelector('.site-header').offsetHeight;
  const start = stage.bottom + scrollY - header - stage.height * .89;
  const end = chapter.top + scrollY - header;
  scrollTo({ top: start + (end - start) * fraction, behavior: 'instant' });
}, fraction);

const showMosaic = page => page.evaluate(() => {
  const chapter = document.querySelector('.cinema');
  const sticky = chapter.querySelector('.cinema-sticky');
  const header = document.querySelector('.site-header').offsetHeight;
  scrollTo({ top: chapter.getBoundingClientRect().top + scrollY - header + (chapter.offsetHeight - sticky.offsetHeight) * .99, behavior: 'instant' });
});

try {
  const desktop = await browser.newPage({ viewport: { width: 1160, height: 820 }, deviceScaleFactor: .65 });
  const errors = [];
  const gameRequests = [];
  desktop.on('pageerror', error => errors.push(error.message));
  desktop.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  desktop.on('request', request => { if (request.url().endsWith('/mara-demo/play.js')) gameRequests.push(request.url()); });
  let releaseGame;
  const heldGame = new Promise(resolve => { releaseGame = resolve; });
  await desktop.route('**/mara-demo/play.js', async route => {
    await heldGame;
    await route.continue();
  });
  const opening = desktop.locator('#opening-loader');
  try {
    await desktop.goto(base, { waitUntil: 'domcontentloaded' });
    await opening.waitFor();
    await desktop.waitForFunction(() => document.querySelector('#opening-loader progress').value === 3);
    assert.ok(await opening.isVisible());
    assert.ok(await opening.evaluate(dialog => dialog.matches(':modal')));
    await save(desktop, 'cargando');
  } finally {
    releaseGame();
  }
  await opening.waitFor({ state: 'hidden' });
  await desktop.locator('.hero-art canvas[data-scene=live]').waitFor();
  assert.equal(gameRequests.length, 1);
  assert.equal(await desktop.locator('[data-demo-stage]').getAttribute('data-state'), 'ready');
  assert.match(await desktop.locator('.compare-decoded').getAttribute('src'), /^blob:/);
  const scrollToStage = fraction => desktop.evaluate(fraction => {
    const top = document.querySelector('[data-demo-stage]').getBoundingClientRect().top + scrollY;
    scrollTo({ top: top - innerHeight * fraction, behavior: 'instant' });
  }, fraction);
  const stage = desktop.locator('[data-demo-stage]');
  const overlay = desktop.locator('canvas.mara-entry');
  await scrollToStage(.93);
  await overlay.waitFor();
  await save(desktop, 'arco');
  await scrollToStage(.70);
  await desktop.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.drop) > .18);
  await save(desktop, 'salida');
  await scrollToStage(1);
  await overlay.waitFor({ state: 'detached' });
  await scrollToStage(.93);
  await overlay.waitFor();
  await scrollToStage(.46);
  await desktop.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.drop) > .2);
  const halfway = Number(await stage.getAttribute('data-drop'));
  assert.ok(halfway < 1);
  assert.equal(await stage.locator('canvas').isVisible(), false);
  await save(desktop, 'caida');
  await scrollToStage(.22);
  await desktop.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.drop) > .75);
  await save(desktop, 'aproximacion');
  await scrollToStage(.09);
  await desktop.locator('[data-demo-stage][data-drop="1.000"]').waitFor();
  await overlay.waitFor({ state: 'detached' });
  await save(desktop, 'aterrizaje');
  assert.equal(gameRequests.length, 1);

  assert.equal(await stage.getAttribute('data-state'), 'playing');
  await desktop.keyboard.press('ArrowRight');
  assert.equal(await stage.locator('canvas').evaluate(canvas => canvas === document.activeElement), true);
  await desktop.keyboard.press('Escape');
  const resume = stage.getByRole('button', { name: 'Continuar la prueba' });
  await resume.waitFor();
  assert.equal(await resume.evaluate(button => button === document.activeElement), true);
  await resume.press('Enter');
  assert.equal(await stage.getAttribute('data-state'), 'playing');
  assert.equal(await stage.locator('canvas').evaluate(canvas => canvas === document.activeElement), true);

  await desktop.keyboard.down('ArrowRight');
  try {
    for (let attempt = 0; attempt < 58 && await stage.getAttribute('data-state') !== 'complete'; attempt++) {
      await desktop.waitForTimeout(420);
      await desktop.keyboard.down('Space');
      await desktop.waitForTimeout(460);
      await desktop.keyboard.up('Space');
      if (attempt === 14 || attempt === 26) await save(desktop, `recorrido-${attempt}`);
    }
  } finally {
    await desktop.keyboard.up('ArrowRight');
    await desktop.keyboard.up('Space');
  }
  const official = stage.getByRole('link', { name: 'Seguir en Mara Vey' });
  await official.waitFor({ timeout: 10000 }).catch(async error => {
    await save(desktop, 'sin-meta');
    console.error('State on timeout:', await stage.getAttribute('data-state'), errors);
    throw error;
  });
  assert.equal(await official.getAttribute('href'), 'https://mara.davidpalmero.dev/');
  assert.equal(await official.evaluate(link => link === document.activeElement), true);
  await stage.screenshot({ path: fileURLToPath(new URL('totem.jpg', output)) });
  await desktop.waitForFunction(() => document.documentElement.classList.contains('cinema-ready'));
  await scrollToDescent(desktop, .05);
  await overlay.waitFor();
  await scrollToDescent(desktop, .56);
  await desktop.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.exit) > .45);
  await save(desktop, 'liana');
  await scrollToDescent(desktop, -.04);
  await overlay.waitFor({ state: 'detached' });
  assert.equal(await stage.getAttribute('data-state'), 'complete');
  await scrollToDescent(desktop, .08);
  await overlay.waitFor();
  await scrollToDescent(desktop, 1);
  await overlay.waitFor({ state: 'detached' });
  await showMosaic(desktop);
  await desktop.locator('.cinema canvas[data-scene="mosaic"]').waitFor();
  const viewer = desktop.locator('#p-tesela .tesela-comparison');
  await viewer.scrollIntoViewIfNeeded();
  const comparison = viewer.getByRole('slider', { name: 'Comparar original y Tesela' });
  await comparison.waitFor();
  await comparison.press('ArrowRight');
  assert.equal(await comparison.inputValue(), '51');
  assert.match(await desktop.locator('.compare-decoded').getAttribute('src'), /^blob:/);
  assert.deepEqual(errors, []);
  await save(desktop, 'visor-tesela');
  await desktop.close();
  console.log('Desktop: playable landing, level completion, reversible departure down the vine, and the decoded Tesela viewer.');

  const touchEntry = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await touchEntry.goto(base);
  await touchEntry.locator('#opening-loader').waitFor({ state: 'hidden' });
  await touchEntry.locator('.hero-art canvas[data-scene=live]').waitFor();
  await touchEntry.waitForFunction(async () => Boolean((await import('/mara-entry.js')).maraEntry.hero));
  assert.equal(await touchEntry.locator('canvas.mara-entry').count(), 0);
  const scrollTouch = fraction => touchEntry.evaluate(fraction => {
    const stage = document.querySelector('[data-demo-stage]');
    scrollTo({ top: stage.getBoundingClientRect().top + scrollY - innerHeight * fraction, behavior: 'instant' });
  }, fraction);
  await scrollTouch(.94);
  await touchEntry.locator('canvas.mara-entry').waitFor();
  await scrollTouch(.52);
  await touchEntry.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.drop) > .23);
  await save(touchEntry, 'caida-movil');
  await scrollTouch(.07);
  await touchEntry.locator('[data-demo-stage][data-state="playing"]').getByRole('button', { name: 'Saltar' }).waitFor();
  await touchEntry.locator('canvas.mara-entry').waitFor({ state: 'detached' });
  await save(touchEntry, 'aterrizaje-movil');
  await touchEntry.waitForFunction(() => document.documentElement.classList.contains('cinema-ready'));
  await scrollToDescent(touchEntry, .10);
  await touchEntry.locator('[data-demo-stage][data-exit]').waitFor();
  await scrollToDescent(touchEntry, .65);
  await touchEntry.waitForFunction(() => Number(document.querySelector('[data-demo-stage]').dataset.exit) > .52);
  await save(touchEntry, 'liana-movil');
  await showMosaic(touchEntry);
  await touchEntry.locator('.cinema canvas[data-scene="mosaic"]').waitFor();
  const mobileViewer = touchEntry.locator('#p-tesela .tesela-comparison');
  await mobileViewer.scrollIntoViewIfNeeded();
  await mobileViewer.getByRole('slider').waitFor();
  await save(touchEntry, 'visor-movil');
  await touchEntry.close();
  console.log('Mobile: playable landing, touch controls, vine descent, and the decoded Tesela viewer.');

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const loads = [];
  mobile.on('request', request => { if (request.url().endsWith('/mara-demo/play.js')) loads.push(request.url()); });
  await mobile.goto(`${base}/#umbral-mara`);
  await mobile.locator('#opening-loader').waitFor({ state: 'hidden' });
  const mobileStage = mobile.locator('[data-demo-stage]');
  const takeControl = mobileStage.getByRole('button', { name: 'Tomar el control' });
  await takeControl.waitFor();
  assert.equal(loads.length, 0);
  await takeControl.tap();
  await mobile.locator('[data-demo-stage][data-state="playing"]').waitFor();
  assert.equal(await mobileStage.getAttribute('data-drop'), '1.000');
  const right = mobileStage.getByRole('button', { name: 'Derecha' });
  const jump = mobileStage.getByRole('button', { name: 'Saltar' });
  await right.scrollIntoViewIfNeeded();
  const toTouch = (b, id) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2, id });
  const jumpBox = await jump.boundingBox();
  assert.ok(jumpBox.x >= 0 && jumpBox.x + jumpBox.width <= 390);
  assert.ok(jumpBox.y >= 76 && jumpBox.y + jumpBox.height <= 844);
  const rightTouch = toTouch(await right.boundingBox(), 1);
  const jumpTouch = toTouch(jumpBox, 2);
  const cdp = await mobile.context().newCDPSession(mobile);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [rightTouch] });
  await mobile.waitForTimeout(440);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [rightTouch, jumpTouch] });
  await mobile.waitForTimeout(500);
  await save(mobile, 'tactil');
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await mobileStage.getByRole('button', { name: 'Pausar', exact: true }).tap();
  assert.equal(await mobileStage.getAttribute('data-state'), 'paused');
  assert.equal(loads.length, 1);
  await mobile.close();
  console.log('Mobile: explicit entry with reduced motion, touch controls and pause.');
} finally {
  await browser.close();
}
