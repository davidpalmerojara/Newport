// The playable level for the scroll film (docs/DIRECCION.md P03): what the core mounts when the visitor picks
// «Jugar el nivel». This module is tiny and imports nothing at load: three.js, the trimmed engine, Mara and the level
// are fetched by the dynamic imports below, so they only download once the visitor asks to play.
//
//   import { mountLevel } from './src/game/mount.js'
//   const level = mountLevel(container, { variant: 'short', onFinish, onSkip })
//   await level.ready            // the level is on screen and playing (keyboard focus on it)
//   level.pause(); level.resume(); level.restart(); level.skip(); level.destroy()
//
// container: a positioned element the level fills (it adds its own canvas and HUD inside; give it the size of the
// frame, e.g. the film's P03 frame). The level never blocks the page: keys are the game's only while the focus is in
// the container (Esc pauses, R restarts, «Salir del juego» = skip); wheel and touch-drag outside the buttons still
// scroll; it pauses by itself when it leaves the viewport, on a hidden tab and on window blur.
//   onFinish(stats)  the visitor won and chose «Seguir la historia ↓» on the win panel (the panel's main link is the full
//                    game, https://mara.davidpalmero.dev/, in a new tab). stats: { coinsLevel, coinsTotal, elapsed, falls }
//   onSkip()         «Salir del juego» (toolbar or pause panel)
//   onEvent(type, detail)  every level event (ready, started, paused, resumed, restarted, won, skipped, fell, lost)
// Options: variant 'short' («Corto», 15–20 s) | 'long'; lang 'es' | 'en' (default: <html lang>); quality 'low' |
// 'med' | 'high' (default: low on touch devices, the game's own choice elsewhere); assetBase (default
// assets/game/ under the document's base URL); maraUrl (default assets/mara/hero.glb).

/**
 * @param {HTMLElement} container
 * @param {{variant?:'short'|'long', onFinish?:(stats:object)=>void, onSkip?:()=>void, onEvent?:(type:string, detail:object)=>void,
 *          lang?:'es'|'en', quality?:'low'|'med'|'high', assetBase?:string, maraUrl?:string, autoPause?:boolean}} [opts]
 * @returns {{ready:Promise<void>, pause():void, resume():void, restart():void, skip():void, focus():void,
 *            destroy():void, readonly status:string, readonly game:object|null}}
 */
export function mountLevel(container, opts = {}) {
  const { variant = 'short', onFinish, onSkip, onEvent } = opts;
  let game = null, destroyed = false, io = null;
  const url = (path) => new URL(path, document.baseURI).href;
  const coarse = matchMedia('(pointer: coarse)').matches;

  const ready = (async () => {
    const [{ mountGame }, def] = await Promise.all([
      import('./index.js'),
      variant === 'long' ? import('./level.js') : import('./level-short.js'),
    ]);
    if (destroyed) return;
    const g = await mountGame({ quality: opts.quality ?? (coarse ? 'low' : undefined) }, {
      container,
      level: def.default,
      lang: opts.lang,
      assetBase: opts.assetBase ?? url('assets/game/'),
      maraUrl: opts.maraUrl ?? url('assets/mara/hero.glb'),
      finishLabel: true,
      skipLabel: 'exit',
      onEvent(type, detail) {
        try { onEvent?.(type, detail); } catch (e) { console.error(e); }
        if (type === 'finish') onFinish?.(detail);
        if (type === 'skipped') onSkip?.(detail);
      },
    });
    if (destroyed) { g.dispose(); return; }
    game = g;
    game.start({ fromDrop: false });
    // off the viewport (the visitor scrolled on): pause by itself; the story goes on
    if (opts.autoPause !== false && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.intersectionRatio < 0.35 && game?.status === 'playing') game.pause({ reason: 'offscreen' });
      }, { threshold: [0, 0.35] });
      io.observe(container);
    }
  })();

  return {
    ready,
    get status() { return destroyed ? 'destroyed' : game?.status ?? 'loading'; },
    /** The underlying level API (src/game/index.js mountGame), once ready. */
    get game() { return game; },
    pause() { game?.pause(); },
    resume() { game?.resume(); },
    restart() { game?.restart(); },
    skip() { game?.skip(); },
    focus() { game?.focus(); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      io?.disconnect();
      game?.dispose();
      game = null;
    },
  };
}
