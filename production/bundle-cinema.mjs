import { build } from 'esbuild';

const live = process.argv.includes('--live');

await build({
  entryPoints: [live ? 'production/live-scene.js' : 'production/cinema.js'],
  outfile: live ? 'assets/plates/mara-live.js' : 'assets/cinema/cinema.js',
  bundle: true,
  format: 'esm',
  minify: true,
  legalComments: 'inline',
});
