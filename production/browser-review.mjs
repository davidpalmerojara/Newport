import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const base = process.env.PORTFOLIO_REVIEW_URL || 'http://localhost:5501';
const output = new URL('../tmp/review/', import.meta.url);
const axe = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const headersFile = readFileSync(new URL('../_headers', import.meta.url), 'utf8');
const csp = headersFile.match(/^\s*Content-Security-Policy: (.+)$/m)[1];
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

try {
  for (const [label, width, height] of [
    ['desktop', 1920, 1080], ['laptop', 1366, 768], ['mobile', 390, 844], ['small', 320, 640],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.route('**/*', async route => {
      if (!route.request().isNavigationRequest()) return route.continue();
      const response = await route.fetch();
      return route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': csp } });
    });
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.locator('.hero-art img').evaluate(img => img.decode());
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      animations: document.getAnimations().length,
      artwork: document.querySelector('.hero-art img').currentSrc.split('/').pop(),
    }));
    assert.equal(layout.overflow, 0, `${label}: horizontal overflow`);
    assert.equal(layout.animations, 0, `${label}: reduced motion`);
    assert.match(layout.artwork, width <= 650 ? /mara-night-720/ : /mara-night-1440/);
    if (label !== 'small') await page.screenshot({ path: fileURLToPath(new URL(`${label}.jpg`, output)) });

    if (label === 'laptop' || label === 'mobile') {
      await page.evaluate(axe);
      const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(n => n.target) })));
      assert.deepEqual(violations, [], `${label}: axe findings`);
      const projectMenu = page.locator('#project-menu');
      const projects = projectMenu.locator('summary');
      const mobileMenu = page.getByRole('button', { name: 'Menú', exact: true });
      async function openProjects() {
        if (label === 'mobile' && await mobileMenu.getAttribute('aria-expanded') === 'false') await mobileMenu.click();
        await projects.press('Enter');
        assert.equal(await projectMenu.evaluate(menu => menu.open), true);
      }
      await openProjects();
      await page.keyboard.press('Escape');
      assert.equal(await projectMenu.evaluate(menu => menu.open), false);
      assert.equal(await projects.evaluate(summary => document.activeElement === summary), true);
      if (label === 'mobile') {
        await page.keyboard.press('Escape');
        assert.equal(await mobileMenu.getAttribute('aria-expanded'), 'false');
      }
      await openProjects();
      await projectMenu.getByRole('link', { name: 'Mara Vey', exact: true }).press('Enter');
      await page.waitForURL('**/#umbral-mara');
      assert.equal(await projectMenu.evaluate(menu => menu.open), false);
      assert.match(await page.locator('.mara-heading .project-line').innerText(), /mis pruebas en móvil/i);
      await openProjects();
      await projectMenu.getByRole('link', { name: 'Tesela', exact: true }).press('Enter');
      await page.waitForURL('**/#p-tesela');
      assert.equal(await projectMenu.evaluate(menu => menu.open), false);
      const tesela = page.locator('#p-tesela');
      assert.match(await tesela.locator('.project-contribution').innerText(), /igual calidad perceptual/);
      await tesela.getByRole('button', { name: 'Ver en Tesela', exact: true }).click();
      const slider = tesela.getByRole('slider');
      await slider.waitFor();
      await slider.press('ArrowRight');
      assert.equal(await slider.inputValue(), '51');
      assert.match(await page.locator('.compare-decoded').getAttribute('src'), /^blob:/);
      if (label === 'laptop') {
        const bounds = await page.locator('.comparison').boundingBox();
        await page.mouse.move(bounds.x + bounds.width * .5, bounds.y + bounds.height * .5);
        await page.mouse.down();
        await page.mouse.move(bounds.x + bounds.width * .65, bounds.y + bounds.height * .5);
        await page.mouse.up();
        assert.ok(Math.abs(Number(await slider.inputValue()) - 65) <= 1);
        async function captureSection(selector, filename) {
          const overlays = page.locator('.site-header, .skip-link');
          // Element screenshots can exceed the viewport. Keep the sticky
          // header out of those section-only captures.
          await overlays.evaluateAll(elements => elements.forEach(el => el.style.visibility = 'hidden'));
          try {
            await page.locator(selector).screenshot({ path: fileURLToPath(new URL(filename, output)) });
          } finally {
            await overlays.evaluateAll(elements => elements.forEach(el => el.style.removeProperty('visibility')));
          }
        }
        await captureSection('.tesela-section', 'tesela.jpg');
        await page.locator('.mara-window').scrollIntoViewIfNeeded();
        await page.locator('.mara-window picture img').evaluate(img => img.decode());
        await captureSection('.mara-section', 'mara-vey.jpg');
        assert.equal(await page.locator('video').count(), 0);
      }
      await page.getByRole('button', { name: 'EN', exact: true }).click();
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      await page.getByRole('link', { name: 'Inside the project', exact: true }).click();
      await page.waitForURL('**/mara-vey.html');
      assert.equal(await page.locator('video').count(), 0);
      await page.getByRole('link', { name: 'Play Mara Vey', exact: true }).waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.match(await page.locator('a[data-cv]').first().getAttribute('href'), /-en\.pdf$/);
      const downloadPromise = page.waitForEvent('download');
      await page.locator('a[data-cv]').first().click();
      assert.equal((await downloadPromise).suggestedFilename(), 'David-Palmero-Jara-CV.pdf');
      await page.goto(`${base}/tesela.html`);
      assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'Tesela');
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    }
    console.log(`${label} ${width}×${height}: ${JSON.stringify(layout)}`);
    await page.close();
  }

  const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await noJs.goto(base);
  assert.equal(await noJs.locator('#opening-loader').isVisible(), false);
  await noJs.locator('#project-menu summary').click();
  assert.ok(await noJs.locator('#project-menu').getByRole('link', { name: 'Tesela', exact: true }).isVisible());
  assert.ok(await noJs.getByRole('link', { name: 'Experiencia', exact: true }).isVisible());
  assert.ok(await noJs.getByRole('link', { name: 'Descargar CV', exact: true }).first().isVisible());
  assert.ok(await noJs.getByRole('heading', { level: 1 }).isVisible());
  await noJs.close();
  const normalMotion = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await normalMotion.goto(base);
  await normalMotion.locator('#opening-loader').waitFor({ state: 'hidden' });
  await normalMotion.getByRole('button', { name: 'Pausar movimiento' }).click();
  assert.ok(await normalMotion.locator('html').evaluate(el => el.classList.contains('motion-paused')));
  await normalMotion.reload();
  await normalMotion.getByRole('button', { name: 'Activar movimiento' }).click();
  assert.ok(!(await normalMotion.locator('html').evaluate(el => el.classList.contains('motion-paused'))));
  await normalMotion.close();
  assert.deepEqual(errors, [], 'Browser exceptions or HTTP resource errors');
  console.log('Browser review: navigation, axe, keyboard and pointer comparison, ES/EN, CV, game link, reduced motion and no JS passed.');
} finally {
  await browser.close();
}
