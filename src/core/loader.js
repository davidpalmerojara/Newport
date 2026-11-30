/**
 * Non-blocking loading. Nothing here shows a loading screen: posters and HTML
 * are visible from the first paint and scenes fade in when their assets arrive.
 * `once` memoises a loader so a scene's assets are requested a single time,
 * whether by prefetch (section approaching) or by entering the scene.
 */
export function once(fn) {
  let promise;
  return (...args) => (promise ??= Promise.resolve().then(() => fn(...args)).catch(error => {
    promise = undefined;
    throw error;
  }));
}

export function loadImage(url) {
  const image = new Image();
  image.decoding = 'async';
  image.src = url;
  return image.decode().then(() => image);
}

/** Network hints: true when the visitor asked to save data or is on 2G. */
export function constrainedNetwork() {
  const connection = navigator.connection;
  return Boolean(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? ''));
}
