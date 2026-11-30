// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/engine/loop.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Fixed-timestep simulation (120 Hz) with render interpolation, hit-stop and time scaling.
//   speed     — the player's Game Speed assist (difficulty.js GAME_SPEEDS), persistent
//   timeScale — transient presentation slow-mo (juice); the sim advances at dt · speed · timeScale
// Pausing from inside a step (e.g. the pause button, a help offer at respawn) stops the remaining steps of that
// frame instead of running them (the old loop kept stepping for the rest of the frame).
export function startLoop({ step, render, fixedDt = 1 / 120, maxFrame = 0.1 }) {
  let acc = 0, last = -1, raf = 0, running = true;   // (last: the previous rAF time, set by the first frame)
  const api = {
    paused: false,
    speed: 1,
    timeScale: 1,
    hitstopT: 0,
    capHz: 0,          // >0: skip rAF callbacks that come sooner than 1/capHz (e.g. 60 on a 120 Hz display)
    noInterp: false,   // render the newest sim state (no interpolation) — diagnostics
    frameMs: 16.7,
    fps: 60,
    /** freeze gameplay for `sec` seconds (impact frames) */
    hitstop(sec) { api.hitstopT = Math.max(api.hitstopT, sec); },
    stop() { running = false; cancelAnimationFrame(raf); },
  };
  let fpsAcc = 0, fpsN = 0;
  function frame(ts) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    // the rAF timestamp is the vsync-aligned frame time: reading performance.now() here added the callback's own
    // latency (host page work, GC) to every interval, which made the interpolation alpha noisy on phones
    const now = (typeof ts === 'number' ? ts : performance.now()) / 1000;
    // the rAF clock is not performance.now()'s: in an iframe (the claude.ai artifact on desktop) it can run far behind
    // it, and a `last` taken from performance.now() made every capped frame "too soon" forever (the map stayed black)
    if (last < 0 || now < last) last = now;
    if (api.capHz && now - last < 1 / api.capHz - 0.002) return;
    let dt = Math.max(0, Math.min(maxFrame, now - last));
    last = now;
    api.frameMs = dt * 1000;
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 0.5) { api.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
    if (!api.paused) {
      if (api.hitstopT > 0) { api.hitstopT -= dt; dt = 0; }
      acc += dt * api.timeScale * api.speed;
      let n = 0;
      while (acc >= fixedDt && n < 12) {
        step(fixedDt); acc -= fixedDt; n++;
        if (api.paused) { acc = 0; break; }     // paused mid-frame: do not keep simulating
      }
      if (n >= 12) acc = 0;
    }
    render(api.paused || api.noInterp ? 1 : acc / fixedDt, dt);
  }
  raf = requestAnimationFrame(frame);
  return api;
}
