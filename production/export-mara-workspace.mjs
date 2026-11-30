import fs from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.env.PORTFOLIO_REVIEW_URL || 'http://localhost:5501';
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto(base);
  const image = await page.evaluate(async () => {
    const { openScene } = await import('/assets/plates/mara-live.js');
    const scene = await openScene();
    const frame = scene.drawWorkspace({ width: 900, seconds: 7 });
    return frame.toDataURL('image/webp', .94).split(',')[1];
  });
  fs.writeFileSync(new URL('../assets/plates/mara-workspace.webp', import.meta.url), Buffer.from(image, 'base64'));
} finally {
  await browser.close();
}
