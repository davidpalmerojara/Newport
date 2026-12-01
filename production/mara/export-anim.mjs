// Bake Mara's shot-1 clips into skinned glTF for Blender (30 fps, root motion on the `Mara` node, camera prop under
// HandR). Source material for the Blender film, never shipped (dist): everything goes to production/anim/.
// Usage: node production/mara/export-anim.mjs         → production/anim/shot1-intro.glb, shot1-leap.glb
//        node production/mara/export-anim.mjs phase2  → production/anim/p05-liana … p12-loop.glb
// Needs node_modules (three) and Playwright's Chromium. Serves the repo root on a free local port.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(import.meta.url);
const { chromium } = (() => { try { return require('playwright'); } catch { return require('playwright-core'); } })();
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const url = `http://127.0.0.1:${server.address().port}/production/mara/export-anim.html`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.error(m.text()); });
  await page.goto(url);
  await page.waitForFunction(() => window.__ready, null, { timeout: 120000 });
  const phase2 = process.argv.includes('phase2');
  // optional clip names after phase2 limit what is written (e.g. `phase2 p06-foto`)
  const only = process.argv.slice(2).filter((a) => a !== 'phase2');
  const out = await page.evaluate(([p2, o]) => { if (o.length) window.__only = o; return p2 ? window.exportPhase2() : window.exportShots(); }, [phase2, only]);
  const dir = path.join(root, 'production/anim');   // source for the Blender film; never shipped
  if (out.notes) { console.log('notes', JSON.stringify(out.notes)); delete out.notes; }
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, r] of Object.entries(out)) {
    const file = path.join(dir, `${name}.glb`);
    fs.writeFileSync(file, Buffer.from(r.glb, 'base64'));
    console.log(`${path.relative(root, file)}  ${(fs.statSync(file).size / 1024).toFixed(0)} KB  ${r.frames} frames @30 = ${r.duration.toFixed(2)} s  bones ${r.bones}`);
    console.log(`  root start ${r.start.map((v) => v.toFixed(3)).join(', ')}  end ${r.end.map((v) => v.toFixed(3)).join(', ')} (x, y, z, yaw)`);
    if (r.events.length) console.log(`  events ${r.events.join(' | ')}`);
  }
} finally {
  await browser.close();
  server.close();
}
