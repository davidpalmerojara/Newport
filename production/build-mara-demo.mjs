import { cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const reference = path.join(root, '.research/plataformgame');
const dependencies = path.join(root, 'tmp/mara-play-source/node_modules');
const output = path.join(root, 'assets/mara-demo');
const { build } = await import(pathToFileURL(path.join(dependencies, 'vite/dist/node/index.js')));

await build({
  root,
  configFile: false,
  envDir: false,
  publicDir: false,
  base: '/assets/mara-demo/',
  resolve: { alias: [
    { find: '@mara', replacement: path.join(reference, 'src') },
    { find: /^three$/, replacement: path.join(dependencies, 'three/build/three.module.js') },
    { find: /^three\/(examples|addons)\//, replacement: `${path.join(dependencies, 'three/examples')}/` },
  ] },
  build: {
    outDir: output,
    emptyOutDir: false,
    lib: { entry: path.join(root, 'production/mara-demo-engine.js'), formats: ['es'], fileName: () => 'play.js' },
    rollupOptions: { output: { chunkFileNames: 'chunks/[name].js' } },
  },
});

await cp(path.join(reference, 'public/assets'), path.join(output, 'assets'), { recursive: true });
