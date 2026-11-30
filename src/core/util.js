/** Small math and DOM helpers shared by the director and the scenes. */
export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const between = (x, start, end) => clamp((x - start) / (end - start));
export const ease = x => x * x * (3 - 2 * x);
export const mix = (a, b, x) => a + (b - a) * x;
/** smoothstep of `value` between `from` and `to`. */
export const smooth = (value, from = 0, to = 1) => ease(between(value, from, to));

/** Absolute URL of a public file, resolved against the page (not the bundle chunk). */
export const siteUrl = path => new URL(path, document.baseURI).href;

/** Top of an element in document (scroll) coordinates. */
export const docTop = el => el.getBoundingClientRect().top + scrollY;

export const isMobile = () => matchMedia('(max-width: 760px)').matches;

/** Resolves once the browser has painted content (or after `timeout` ms). */
export function afterFirstPaint(timeout = 2500) {
  return new Promise(resolve => {
    const done = () => { clearTimeout(timer); resolve(); };
    const timer = setTimeout(done, timeout);
    try {
      if (performance.getEntriesByName('first-contentful-paint').length) return done();
      new PerformanceObserver((list, observer) => {
        if (list.getEntries().some(entry => entry.name === 'first-contentful-paint')) { observer.disconnect(); done(); }
      }).observe({ type: 'paint', buffered: true });
    } catch {
      requestAnimationFrame(() => setTimeout(done, 0));
    }
  });
}

/** Run after the first paint, the load event and an idle moment (bounded wait). */
export function whenIdle(timeout = 1200) {
  const loaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise(resolve => addEventListener('load', resolve, { once: true }));
  return Promise.all([loaded, afterFirstPaint()]).then(() => new Promise(resolve => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => resolve(), { timeout });
    else setTimeout(resolve, 60);
  }));
}

/** Persisted per-visitor preference; storage can be blocked. */
export const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* optional */ } },
};

/** Spanish or English text, following the language switch in portfolio.js. */
export const say = (es, en) => (document.documentElement.lang === 'en' ? en : es);
