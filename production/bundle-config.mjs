// Shared esbuild options for production/bundle.mjs (writes assets/app/) and
// production/check.mjs (verifies the committed bundle is up to date).
export const entry = 'src/core/main.js';

export function bundleOptions({ root, outdir, dev = false }) {
  return {
    absWorkingDir: root,
    entryPoints: { main: entry },
    outdir,
    bundle: true,
    splitting: true,
    format: 'esm',
    target: ['es2022', 'chrome100', 'firefox110', 'safari15.4'],
    minify: !dev,
    sourcemap: dev ? 'linked' : false,
    legalComments: 'none',
    entryNames: '[name]-[hash]',
    chunkNames: 'chunks/[name]-[hash]',
    metafile: true,
    // Resolve node_modules through symlinks as-is, so the output (and its hashes)
    // does not depend on where the checkout or its node_modules live.
    preserveSymlinks: true,
    logLevel: 'warning',
    // The prebuilt level (assets/mara-demo/play.js) is imported by URL at runtime.
    logOverride: { 'unsupported-dynamic-import': 'silent' },
  };
}
