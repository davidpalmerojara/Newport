import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const url = process.env.PORTFOLIO_REVIEW_URL || 'http://localhost:5501';
const output = new URL('../tmp/review-plates/', import.meta.url);
mkdirSync(output, { recursive: true });

const browser = await chromium.launch({
  channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
try {
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const mobile = name === 'mobile';
    const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile });
    const exceptions = [];
    page.on('pageerror', error => exceptions.push(error.message));
    page.on('console', message => { if (message.type() === 'error') exceptions.push(message.text()); });
    const capture = filename => page.screenshot({ path: fileURLToPath(new URL(filename, output)) });
    await page.goto(url);
    await page.locator('#opening-loader').waitFor({ state: 'hidden' });
    const hero = page.locator('.hero-art canvas[data-scene="live"]');
    await hero.waitFor();
    const startingPose = await hero.evaluate(canvas => canvas.toDataURL());
    await page.waitForFunction(start => document.querySelector('.hero-art canvas')?.toDataURL() !== start, startingPose);
    await page.getByRole('button', { name: 'Pausar movimiento' }).click();
    await page.locator('html.motion-paused').waitFor();
    const frozen = await hero.evaluate(canvas => canvas.toDataURL());
    await page.waitForTimeout(240);
    assert.equal(await hero.evaluate(canvas => canvas.toDataURL()), frozen);
    await page.getByRole('button', { name: 'Activar movimiento' }).click();
    const looking = page.locator('.hero-art canvas[data-motion="looking"]');
    const walking = page.locator('.hero-art canvas[data-motion="walking"]');
    await looking.waitFor();
    const landingPose = await looking.evaluate(canvas => canvas.toDataURL());
    assert.notEqual(landingPose, startingPose);
    await walking.waitFor();
    const walkingPose = await walking.evaluate(canvas => canvas.toDataURL());
    await page.waitForFunction(previous => {
      const canvas = document.querySelector('.hero-art canvas[data-motion="walking"]');
      return canvas && canvas.toDataURL() !== previous;
    }, walkingPose);
    await capture(`${name}-portada.jpg`);
    await looking.waitFor();

    const scrollTo = async fraction => page.evaluate(fraction => {
      const section = document.querySelector('.cinema');
      const sticky = section.querySelector('.cinema-sticky');
      const head = document.querySelector('.site-header').getBoundingClientRect().height;
      const start = section.getBoundingClientRect().top + scrollY - head;
      scrollTo({ top: start + (section.offsetHeight - sticky.offsetHeight) * fraction, behavior: 'instant' });
    }, fraction);

    await page.locator('.cinema').evaluate(section => section.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForFunction(() => document.documentElement.classList.contains('cinema-ready'));
    if (mobile) {
      const travel = await page.locator('.cinema').evaluate(section => (section.offsetHeight - section.querySelector('.cinema-sticky').offsetHeight) * .895);
      assert.ok(travel < height * .85, `Mobile scroll distance: ${travel}px`);
    }
    await scrollTo(.1);
    await page.locator('.cinema[data-step="arch"] canvas[data-scene="live"]').waitFor();
    await page.locator('.hero-art canvas').waitFor({ state: 'detached' });
    const before = await capture(`${name}-arco.jpg`);

    await scrollTo(.45);
    await page.locator('.cinema canvas[data-scene="capture"]').waitFor();
    const during = await capture(`${name}-captura.jpg`);

    await scrollTo(.64);
    await page.locator('.cinema canvas[data-scene="camera"]').waitFor();
    await page.waitForFunction(() => Number(document.querySelector('.cinema').dataset.progress) >= .65);
    const lcd = await capture(`${name}-pantalla.jpg`);

    await scrollTo(.747);
    const fullPhoto = page.locator('.cinema canvas[data-scene="photo"]');
    await fullPhoto.waitFor();
    const visibleSize = canvas => {
      const ctx = canvas.getContext('2d');
      const horizontal = ctx.getImageData(0, Math.floor(canvas.height / 2), canvas.width, 1).data;
      const vertical = ctx.getImageData(Math.floor(canvas.width / 2), 0, 1, canvas.height).data;
      const size = pixels => pixels.filter((alpha, index) => index % 4 === 3 && alpha > 128).length;
      return { width: size(horizontal), height: size(vertical) };
    };
    const photoSize = await fullPhoto.evaluate(visibleSize);
    assert.ok(Math.abs(photoSize.width / photoSize.height - .466 / .292) < .015);
    await capture(`${name}-foto-ampliada.jpg`);

    await scrollTo(.82);
    await page.locator('.cinema canvas[data-scene="tiles"]').waitFor();
    await page.waitForFunction(() => Number(document.querySelector('.cinema').dataset.progress) >= .85);
    await capture(`${name}-ola-de-teselas.jpg`);

    await scrollTo(.94);
    await page.locator('.cinema[data-step="tesela"] canvas[data-scene="mosaic"]').waitFor();
    await page.waitForFunction(() => Number(document.querySelector('.cinema').dataset.progress) > .98);
    assert.deepEqual(await page.locator('.cinema canvas').evaluate(visibleSize), photoSize);
    const finalFrame = await page.locator('.cinema canvas').evaluate(canvas => {
      const ctx = canvas.getContext('2d');
      const frameHeight = Math.min(canvas.height, canvas.width * 5 / 6);
      const x = Math.floor(canvas.width / 2);
      const margin = Math.round((canvas.height - frameHeight) / 2 + frameHeight * .01);
      return {
        outside: ctx.getImageData(x, margin, 1, 1).data[3],
        inside: ctx.getImageData(x, Math.floor(canvas.height / 2), 1, 1).data[3],
      };
    });
    assert.deepEqual(finalFrame, { outside: 0, inside: 255 });
    const after = await capture(`${name}-relieve.jpg`);
    assert.ok(!before.equals(during) && !during.equals(lcd) && !lcd.equals(after));

    assert.equal(await page.locator('.cinema [data-demo]').count(), 0);
    const viewer = page.locator('#p-tesela .tesela-comparison');
    await viewer.scrollIntoViewIfNeeded();
    await viewer.getByRole('slider').waitFor();
    assert.match(await viewer.locator('.compare-decoded').getAttribute('src'), /^blob:/);
    await capture(`${name}-seccion-tesela.jpg`);

    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.locator('.hero-art canvas[data-motion]:not([data-motion="jump"])').waitFor();

    await scrollTo(.1);
    await page.locator('.cinema[data-step="arch"] canvas').waitFor();
    await page.getByRole('button', { name: 'Reproducir transformación' }).press('Enter');
    await page.locator('.cinema[data-step="tesela"] canvas').waitFor();
    assert.equal(await page.locator('.cinema canvas').count(), 1);

    const workspace = page.locator('.experience-art');
    await page.locator('#experience').evaluate(section => section.scrollIntoView({ block: 'start', behavior: 'instant' }));
    const workstation = workspace.locator('canvas[data-scene="workspace"]');
    await workstation.waitFor();
    if (mobile) {
      const job = await page.getByRole('heading', { name: 'SYLTEC' }).boundingBox();
      assert.ok(job.y >= 76 && job.y + job.height <= height);
    }
    const typingPose = await workstation.evaluate(canvas => canvas.toDataURL());
    await page.waitForFunction(previous => {
      const canvas = document.querySelector('.experience-art canvas');
      return canvas && canvas.toDataURL() !== previous;
    }, typingPose);
    await capture(`${name}-experiencia.jpg`);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('html.motion-paused').waitFor();
    await page.locator('canvas.cinema-canvas').waitFor({ state: 'detached' });
    await workspace.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.experience-art img').naturalWidth > 0);
    assert.equal(await workspace.locator('img').isVisible(), true);
    assert.equal(await page.locator('.cinema-stills img:visible').count(), 2);
    assert.deepEqual(exceptions, []);
    console.log(`${name} ${width}×${height}: one jump followed by looking and walking, pause and resume, reverse scroll and reduced motion.`);
    await page.close();
  }
} finally {
  await browser.close();
}
