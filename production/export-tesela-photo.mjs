import fs from 'node:fs';
import { chromium } from 'playwright-core';
import { Core } from './tesela/tesela-core.mjs';

const base = process.env.PORTFOLIO_REVIEW_URL || 'http://localhost:5501';
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto(base);
  const image = await page.evaluate(async () => {
    const { openScene } = await import('/assets/plates/mara-live.js');
    const scene = await openScene();
    const output = document.createElement('canvas');
    output.width = 1000;
    output.height = 800;
    const ctx = output.getContext('2d');
    const ambient = ctx.createRadialGradient(568, 302, 30, 490, 400, 660);
    ambient.addColorStop(0, '#35323b');
    ambient.addColorStop(1, '#141419');
    ctx.fillStyle = ambient;
    ctx.fillRect(0, 0, output.width, output.height);
    const frame = scene.draw({ width: 1160, orbit: .72, enamel: 1, push: .058, hideActor: true });
    ctx.drawImage(frame, -80, -103);
    const rgba = ctx.getImageData(0, 0, output.width, output.height).data;
    let bytes = '';
    for (let i = 0; i < rgba.length; i += 0x4000) bytes += String.fromCharCode(...rgba.subarray(i, i + 0x4000));
    return { original: output.toDataURL('image/webp', .96).split(',')[1], rgba: btoa(bytes) };
  });
  const wasm = await WebAssembly.compile(fs.readFileSync(new URL('./tesela/tesela.wasm', import.meta.url)));
  const imports = {};
  for (const imp of WebAssembly.Module.imports(wasm)) (imports[imp.module] ??= {})[imp.name] = () => { throw new Error(imp.name); };
  const core = new Core((await WebAssembly.instantiate(wasm, imports)).exports);
  const encoded = core.encode(Buffer.from(image.rgba, 'base64'), 1000, 800, 82, 4, 0);
  fs.writeFileSync(new URL('../assets/art/arch-photo.webp', import.meta.url), Buffer.from(image.original, 'base64'));
  fs.writeFileSync(new URL('../assets/art/arch-photo.tsl', import.meta.url), encoded);
  console.log(`Exported the arch photograph and its ${encoded.length}-byte Tesela file.`);
} finally {
  await browser.close();
}
