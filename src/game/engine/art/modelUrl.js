// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/art/modelUrl.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// (trimmed: the claude.ai Artifact packing is gone; models are served from the portfolio's assets/game/ folder, whose
//  URL the host page sets with setAssetBase — src/game/index.js does it from mountGame's `assetBase` option)
let base = '/assets/game/';
export function setAssetBase(url) { base = url.endsWith('/') ? url : `${url}/`; }
export function assetBase() { return base; }
export function modelUrl(name) { return `${base}models/${name}.glb`; }
