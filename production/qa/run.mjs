// npm run qa — runs the QA suites in order and prints a summary table (PASS / FAIL / WARN per suite).
//
//   npm run qa                       # everything (≈ 1 h on a CPU-only box: SwiftShader renders the 3D)
//   npm run qa -- build seo a11y     # some suites
//   QA_SHOTS=… QA_OUT=…              # where screenshots / JSON results go (defaults: scratch dir, tmp/qa)
//
// The browser suites serve dist/ (the build step makes it), with the production CSP from _headers and gzip.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { OUT, SHOTS, repo } from './lib.mjs';

const SUITES = ['static', 'build', 'seo', 'a11y', 'comparator', 'game', 'narrative', 'perf', 'visual'];
const FILES = { build: 'build-health.mjs' };
const pick = process.argv.slice(2).filter(a => SUITES.includes(a));
const run = pick.length ? pick : SUITES;
if (!run.includes('build') && !fs.existsSync(path.join(repo, 'dist/index.html'))) run.unshift('build');

const rows = [];
for (const suite of run) {
  const file = path.join(repo, 'production/qa', FILES[suite] ?? `${suite}.mjs`);
  const t = Date.now();
  console.log(`\n=== ${suite} ===`);
  const tests = fs.readdirSync(path.join(repo, 'tests')).filter(f => f.endsWith('.test.mjs')).map(f => path.join('tests', f));
  const args = suite === 'static' ? ['--test', ...tests] : [file];
  const res = spawnSync(process.execPath, args, { cwd: repo, stdio: suite === 'static' ? 'pipe' : 'inherit', encoding: 'utf8', timeout: 3 * 3600e3 });
  const json = path.join(OUT, `${suite}.json`);
  let items = fs.existsSync(json) ? JSON.parse(fs.readFileSync(json, 'utf8')).items : [];
  if (suite === 'static') {
    // node:test TAP → items
    items = [...res.stdout.matchAll(/^(not ok|ok) \d+ - (.+)$/gm)].map(m => ({ status: m[1] === 'ok' ? 'PASS' : 'FAIL', name: m[2] }));
    for (const i of items) console.log(`${i.status === 'PASS' ? '  ok ' : 'FAIL '}[static] ${i.name}`);
    fs.writeFileSync(json, JSON.stringify({ suite, date: new Date().toISOString(), items, tap: res.stdout }, null, 2));
  }
  const count = s => items.filter(i => i.status === s).length;
  rows.push({ suite, pass: count('PASS'), fail: count('FAIL'), warn: count('WARN'), exit: res.status, min: ((Date.now() - t) / 60000).toFixed(1) });
}
console.log('\n| suite | pass | fail | warn | exit | min |\n| --- | --- | --- | --- | --- | --- |');
for (const r of rows) console.log(`| ${r.suite} | ${r.pass} | ${r.fail} | ${r.warn} | ${r.exit} | ${r.min} |`);
console.log(`\nResults: ${OUT}\nScreenshots: ${SHOTS}`);
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify({ date: new Date().toISOString(), rows }, null, 2));
process.exitCode = rows.some(r => r.fail > 0 || r.exit !== 0) ? 1 : 0;
