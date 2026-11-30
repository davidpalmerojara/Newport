/**
 * The honest Tesela vs WebP comparator (src/tesela, docs/TESELA.md), mounted
 * once over its static HTML fallback in #comparador. It works with or without
 * the adventure; the `comparador` scene only tells it when to start decoding.
 */
import { once } from '../../core/loader.js';

export const mountTesela = once(async () => {
  const el = document.querySelector('#comparador');
  if (!el) return null;
  const { mountComparator } = await import('../../tesela/comparator.js');
  return mountComparator(el, { manifestUrl: 'assets/tesela-compare/manifest.json', lazy: true });
});
