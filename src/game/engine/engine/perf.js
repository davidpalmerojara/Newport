// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/engine/perf.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Runtime performance helpers (render side):
//   • DynamicResolution — watches the frame interval and steps the renderer's pixel ratio between the tier's
//     floor and ceiling, so a phone that starts to throttle drops resolution instead of frames (and climbs back
//     once there is headroom). Allocation-free per frame.
//   • disposeScene — frees the GPU buffers / textures / render targets a level created when it is torn down.
//
// DRS policy
//   - The refresh interval is learned from the fastest frames seen (vsync-capped: 60 / 90 / 120 Hz …).
//   - Every WINDOW frames the mean interval is compared with that target:
//       mean > target × 1.18  → step DOWN (the frame budget is being missed)
//       mean < target × 1.06  for UP_WINDOWS windows in a row → step UP (probe for headroom)
//   - A level that had to be abandoned is remembered: stepping back above it waits for a cool-down that doubles
//     each time (no oscillation between two levels on a device that is right at the edge).
//   - Frames longer than 100 ms (tab switch, GC, shader compile) are ignored; nothing happens while hidden.
//   - Headless QA browsers (navigator.webdriver) keep a fixed ratio so screenshots stay comparable; `?drs=1`
//     forces DRS on, `?drs=0` off.

const WINDOW = 45;          // frames per evaluation window
const DOWN = 1.18, UP = 1.06;
const UP_WINDOWS = 4;
const STEP = 0.125;

export class DynamicResolution {
  /**
   * @param {{min:number, max:number, apply:(ratio:number)=>void, enabled?:boolean}} o
   *   apply(ratio) must resize the drawing buffer(s) to devicePixelRatio-independent `ratio`.
   */
  constructor({ min, max, apply, enabled = true }) {
    this.min = min; this.max = max; this.apply = apply; this.enabled = enabled;
    this.ratio = max;
    this.last = 0; this.n = 0; this.sum = 0;
    this.best = 1e9;            // fastest observed interval (ms) ≈ the display refresh
    this.goodWindows = 0;
    this.ceiling = max;         // temporary ceiling after a failed level
    this.ceilingUntil = 0;
    this.cooldown = 4000;       // ms before retrying a level that failed (doubles)
    this.changes = 0;
    this.probeFrom = null;      // ratio before the last step up (a failed probe returns exactly there)
  }

  /** Call once per rendered frame with performance.now(). */
  tick(now) {
    if (!this.enabled) return;
    const dt = this.last ? now - this.last : 0;
    this.last = now;
    if (dt <= 0 || dt > 100 || document.hidden) return;
    if (dt < this.best) this.best = Math.max(dt, 4);
    else this.best += (dt - this.best) * 0.0005;   // forget a spuriously short frame very slowly
    this.sum += dt; this.n++;
    if (this.n < WINDOW) return;
    const mean = this.sum / this.n;
    this.sum = 0; this.n = 0;
    const target = Math.max(this.best, 1000 / 144);
    if (now > this.ceilingUntil) this.ceiling = this.max;
    if (mean > target * DOWN && this.ratio > this.min) {
      // remember the level we could not hold; retry above it only after a growing cool-down
      this.ceiling = this.ratio - STEP;
      this.ceilingUntil = now + this.cooldown;
      this.cooldown = Math.min(this.cooldown * 2, 120000);
      // a failed probe goes straight back to the level that held; otherwise drop 1-2 steps by how far over we are
      const back = this.probeFrom != null ? this.probeFrom : this.ratio - (mean > target * 1.6 ? STEP * 2 : STEP);
      this.probeFrom = null;
      this.set(back);
      this.goodWindows = 0;
    } else if (mean < target * UP) {
      if (++this.goodWindows >= UP_WINDOWS && this.ratio < Math.min(this.max, this.ceiling)) {
        this.probeFrom = this.ratio;
        this.set(this.ratio + STEP);
        this.goodWindows = 0;
        return;
      }
    } else this.goodWindows = 0;
    this.probeFrom = null;   // the level held for a whole window: it is the new known-good
  }

  set(r) {
    const v = Math.min(this.max, Math.max(this.min, Math.round(r * 1000) / 1000));
    if (v === this.ratio) return;
    this.ratio = v;
    this.changes++;
    this.apply(v);
  }

  /** New limits (e.g. after a resize / tier change): clamps the current ratio into them. */
  setLimits(min, max) {
    this.min = min; this.max = max; this.ceiling = Math.min(this.ceiling, max);
    if (this.ratio > max || this.ratio < min) this.set(this.ratio);
  }
}

/** Whether DRS should run on this page (see header). */
export function drsEnabledByDefault() {
  const q = new URLSearchParams(location.search).get('drs');
  if (q === '1') return true;
  if (q === '0') return false;
  return !navigator.webdriver;
}

/**
 * Dispose the GPU-side resources a level scene owns: geometries, textures (material maps and uniforms) and
 * materials' render targets. Geometries/textures flagged `userData.persistent` (session caches: kit templates,
 * shared flora meshes, the toon ramp) are kept. Materials are NOT disposed: their programs are shared by cache
 * key and the next level reuses them (no recompile hitch on restart); the material objects themselves are GC'd.
 * @param {import('three').Object3D} root
 */
export function disposeScene(root) {
  const geos = new Set(), texs = new Set();
  root.traverse((o) => {
    if (o.geometry && !o.geometry.userData?.persistent) geos.add(o.geometry);
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      for (const k in m) {
        const v = m[k];
        if (v && v.isTexture && !v.userData?.persistent) texs.add(v);
      }
      if (m.uniforms) for (const k in m.uniforms) {
        const v = m.uniforms[k]?.value;
        if (v && v.isTexture && !v.userData?.persistent) texs.add(v);
      }
    }
    if (o.isInstancedMesh) o.dispose?.();   // frees instanceMatrix / instanceColor buffers via 'dispose' event
    if (o.isSkinnedMesh && o.skeleton?.boneTexture) o.skeleton.dispose();
    // shadow-casting lights own a render target (colour + depth texture) that three never frees on its own:
    // it leaked 2 GPU textures (2 × 2048² on high) on every level restart / title ↔ level switch
    if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; }
  });
  for (const g of geos) g.dispose();
  for (const t of texs) t.dispose();
  return { geometries: geos.size, textures: texs.size };
}
