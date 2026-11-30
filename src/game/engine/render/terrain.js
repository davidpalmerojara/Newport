// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/terrain.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Procedural 2.5D terrain chunks: carved temple masonry body + wild moss/grass cap.
// Used by both the hero diorama and the gameplay level builder (one chunk per solid run).
// The masonry pattern (running-bond blocks, bevels, mortar, glyphs, moss streaks) is computed per-pixel
// in world space, so it stays crisp at any tessellation and lines up across neighbouring chunks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../art/palette.js';
import { toonMaterial, shaderQuality } from './materials.js';

const C = (h) => new THREE.Color(h);

// small deterministic hash noise
function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

let _rockMat, _grassMat;
const WORLD_VARY_V = `
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`;
const NOISE_GLSL = `
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;
function patchWorld(mat, key, fragDecl, fragBody, normalBody = '') {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => {
    prev(sh);
    Object.assign(sh.uniforms, mat.userData.extraUniforms || {});
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>' + WORLD_VARY_V + '\nattribute float topDist;' + (mat.userData.mossK ? '\nattribute float mossK;' : ''))
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${mat.userData.mossK ? 'mossK' : '1.0'};`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>' + WORLD_VARY_V + NOISE_GLSL + fragDecl)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + fragBody)
      // low tier: skip the per-pixel bevel normal (a second masonry evaluation per fragment)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (shaderQuality.low ? '' : normalBody));
  };
  mat.customProgramCacheKey = () => (shaderQuality.low ? key + '-lite' : key);
  return mat;
}

// Shared masonry evaluation (color + bevel normal) — world-space running-bond blocks.
const MASONRY_GLSL = `
float fretSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
uniform vec3 uStoneA; uniform vec3 uStoneB; uniform vec3 uStoneC; uniform vec3 uStoneDark;
uniform vec3 uMoss; uniform vec3 uMossLime; uniform vec3 uGlyph; uniform vec3 uEarth;
// returns: x = edge distance, y = block hash, z = glyph mask ; out local uv of block
vec3 masonry(vec3 wp, vec3 wn, out vec2 luv, out vec2 bsize, out vec2 bid) {
  float useSide = step(0.7, abs(wn.x));
  float u = mix(wp.x, -wp.z * sign(wn.x), useSide);
  float rowH = 0.78;
  float row = floor(wp.y / rowH);
  float bw = 1.25 + h21(vec2(row, 7.7)) * 0.9;
  float off = h21(vec2(row, 3.1)) * 2.0;
  float bx = (u + off) / bw;
  float col = floor(bx);
  // occasional tall/split blocks: vary width per block
  luv = vec2(fract(bx) * bw, fract(wp.y / rowH) * rowH);
  bsize = vec2(bw, rowH);
  bid = vec2(col, row);
  float e = min(min(luv.x, bw - luv.x), min(luv.y, rowH - luv.y));
  float bh = h21(bid + 0.37);
  // carved step-fret spiral (xicalcoliuhqui) on ~7% of side-face blocks, randomly mirrored: reads as an ancient
  // glyph, not a UI reticle (the old ring + cross looked like a crosshair: QA P2-3)
  vec2 c = (luv - bsize * 0.5) / rowH;
  c.x *= h21(bid + 2.7) > 0.5 ? 1.0 : -1.0;
  float d = fretSeg(c, vec2(-0.30, -0.24), vec2(0.30, -0.24));
  d = min(d, fretSeg(c, vec2(0.30, -0.24), vec2(0.30, 0.24)));
  d = min(d, fretSeg(c, vec2(0.30, 0.24), vec2(-0.12, 0.24)));
  d = min(d, fretSeg(c, vec2(-0.12, 0.24), vec2(-0.12, -0.05)));
  d = min(d, fretSeg(c, vec2(-0.12, -0.05), vec2(0.13, -0.05)));
  d = min(d, fretSeg(c, vec2(0.13, -0.05), vec2(0.13, 0.08)));
  d = min(d, fretSeg(c, vec2(-0.30, -0.24), vec2(-0.30, -0.11)));      // stepped tail
  d = min(d, fretSeg(c, vec2(-0.30, -0.11), vec2(-0.43, -0.11)));
  d = min(d, fretSeg(c, vec2(-0.43, -0.11), vec2(-0.43, 0.02)));
  d = min(d, fretSeg(c, vec2(-0.43, 0.02), vec2(-0.56, 0.02)));
  float glyph = step(0.93, bh) * smoothstep(0.042, 0.022, d) * step(0.7, bsize.x / rowH);
  return vec3(e, bh, glyph);
}`;

export function terrainMaterials() {
  if (!_rockMat) {
    _rockMat = toonMaterial({ vertexColors: true, rim: 0.4, sheen: 0.12 });
    _rockMat.userData.mossK = true;   // rock geometry carries a per-vertex moss reach (see rockGeometry)
    _rockMat.userData.extraUniforms = {
      uStoneA: { value: C(PALETTE.stoneLight) }, uStoneB: { value: C(PALETTE.stoneMid) }, uStoneC: { value: C(PALETTE.stoneTeal) },
      uStoneDark: { value: C(PALETTE.stoneShadow) }, uMoss: { value: C(PALETTE.mossJade) }, uMossLime: { value: C(PALETTE.grassMid) },
      uGlyph: { value: C(PALETTE.glyphGlow) }, uEarth: { value: C(PALETTE.earth) },
    };
    patchWorld(_rockMat, 'rock-masonry-v3', MASONRY_GLSL, `
{
  vec2 luv, bsize, bid;
  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);
  float e = m.x, bh = m.y, glyph = m.z;
  float topFace = step(0.7, vWNrm.y);
  vec3 stone = mix(uStoneA, uStoneB, smoothstep(0.25, 0.75, bh));
  stone = mix(stone, uStoneC, step(0.84, h21(bid + 5.1)) * 0.5);   // few, faint teal blocks: the faces stay warm limestone
  // per-block tonal jitter + weathering speckle
  stone *= 0.93 + h21(bid + 1.9) * 0.14;
  stone *= 0.94 + vn(vWPos.xy * 6.0 + vWPos.z) * 0.1;
  // chipped corners / cracks
  float crack = smoothstep(0.03, 0.0, abs(vn(vec2(luv.x * 2.3 + bid.x * 5.0, luv.y * 6.0 + bid.y)) - 0.5)) * step(0.55, h21(bid + 9.3));
  stone *= 1.0 - crack * 0.25;
  // mortar grooves (dark, slightly green)
  float mortar = smoothstep(0.075, 0.035, e);
  stone = mix(stone, uStoneDark * 0.9, mortar * (1.0 - topFace));
  // edge wear: darker grime toward block borders
  stone *= 1.0 - smoothstep(0.25, 0.05, e) * 0.18;
  // carved glyph: dark groove with a faint jade inner light (side faces only)
  glyph *= 1.0 - topFace;
  stone = mix(stone, uStoneDark, glyph * 0.6);
  // moss: drips from the cap over the TOP of each face only (≈ the top 25%: 0.5–1.6 tiles); below it the masonry
  // stays warm limestone so the gameplay plane separates from the green jungle behind it (QA P1-5)
  float streak = vn(vec2(vWPos.x * 2.2 + vWPos.z, 0.5)) * 0.9 + vn(vec2(vWPos.x * 7.0, vWPos.y * 0.6)) * 0.35;
  float reach = (0.5 + streak * 0.9) * vMossK;                                        // mossK: 1 capped ground, <1 carved stone
  float moss = smoothstep(reach, reach * 0.3, vTopDist);
  float band = 1.0 - smoothstep(1.1 * vMossK, 1.9 * vMossK, vTopDist);                // lichen/joint moss: top band
  moss = max(moss, smoothstep(0.64, 0.8, vn(vWPos.xy * 1.1 + 4.0)) * 0.55 * band);   // lichen patches
  moss = max(moss, mortar * smoothstep(0.45, 0.7, vn(vWPos.xy * 3.0)) * 0.7 * band);   // moss in the joints
  moss *= (1.0 - mortar * 0.5);
  vec3 mossC = mix(uMoss, uMossLime, vn(vWPos.xy * 3.0));
  stone = mix(stone, mossC, clamp(moss, 0.0, 1.0) * 0.9);
  // contact shadow right under the grass lip: a dark line that makes every platform edge a hard shape
  stone *= mix(1.0, mix(0.38, 1.0, smoothstep(0.03, 0.42, vTopDist)), 1.0 - topFace);
  // wet dark band + earth near the water / bottom
  stone = mix(stone, uEarth, smoothstep(3.0, 6.5, vTopDist) * 0.55);
  diffuseColor.rgb *= stone;
  totalEmissiveRadiance += uGlyph * glyph * 0.14 * (1.0 - moss);
}`, `
{
  vec2 luv, bsize, bid;
  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);
  float e = m.x;
  float bev = smoothstep(0.2, 0.04, e) * (1.0 - step(0.7, vWNrm.y));
  // direction from block center toward nearest edge in block-plane coords
  vec2 d = luv - bsize * 0.5;
  vec2 nd = vec2(0.0);
  float ex = min(luv.x, bsize.x - luv.x), ey = min(luv.y, bsize.y - luv.y);
  if (ex < ey) nd.x = sign(d.x); else nd.y = sign(d.y);
  float useSide = step(0.7, abs(vWNrm.x));
  vec3 uAxis = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sign(vWNrm.x)), useSide);
  vec3 nW = normalize(vWNrm + (uAxis * nd.x + vec3(0.0, 1.0, 0.0) * nd.y) * bev * 0.9 + (h21(bid) - 0.5) * 0.15 * vec3(uAxis.x, 0.3, uAxis.z));
  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
}`);
    _grassMat = toonMaterial({ vertexColors: true, rim: 0.6, sheen: 0.1, spec: 0.04 });
    _grassMat.userData.extraUniforms = {
      uLime: { value: C(PALETTE.grassTip) },
      uDeep: { value: C(PALETTE.grassDeep) },
      uJade: { value: C(PALETTE.mossJade) },
    };
    patchWorld(_grassMat, 'grass-top-v3', `uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;`, `
{
  float up = smoothstep(0.6, 0.95, vWNrm.y);
  vec2 q = vWPos.xz;
  float n = vn(q * 0.55) * 0.6 + vn(q * 1.7) * 0.4;
  float blot = smoothstep(0.55, 0.78, n);
  float dash = smoothstep(0.74, 0.9, vn(q * vec2(9.0, 5.0)));
  vec3 g = diffuseColor.rgb;
  g = mix(g, uLime, blot * 0.28 * up);
  g = mix(g, uDeep, dash * 0.3 * up);
  g = mix(g, uJade, smoothstep(0.5, 0.8, vn(q * 0.3 + 7.0)) * 0.3 * up);
  diffuseColor.rgb = g;
}`);
  }
  return { rock: _rockMat, grass: _grassMat };
}

/**
 * Horizontal joint spacing of the gameplay masonry: artist B's per-pixel shader (env/masonryJungle.js mBlock) lays
 * its courses in bands of this height in world y, so the geometric course steps below land on real joints.
 */
export const MASONRY_BAND = 1.72;

// ---- CPU mirror of the ground look's block layout (env/envCommon.js eh21 + env/masonryJungle.js mBlock, front faces)
// p2r5 A: the geometry has to know where the shader's blocks are — set-backs must not open over the warm (ochre)
// block family, and the varied column courses must land on real joints (never through a tall block). float32
// emulated step by step (Math.fround) so the hashes match the GPU's; keep in sync with mBlock.
const f32 = Math.fround, fr32 = (v) => f32(v - Math.floor(v));
function eh21(px, py) {
  let a = fr32(f32(px * f32(0.1031))), b = fr32(f32(py * f32(0.1031))), c = a;
  const d = f32(f32(a * f32(b + f32(33.33))) + f32(b * f32(c + f32(33.33))) + f32(c * f32(a + f32(33.33))));
  a = f32(a + d); b = f32(b + d); c = f32(c + d);
  return fr32(f32(f32(a + b) * c));
}
/** the masonry block at face coordinate (px, py): {x0, x1, y0, y1, kind (1 = tall), split (course split y), bh, bh2} */
function mBlockCPU(px, py) {
  const BAND = MASONRY_BAND, CW = 2.05;
  const k = Math.floor(py / BAND), by = k * BAND, off = eh21(k, 3.7) * 9.0, u = px + off;
  const i0 = Math.floor(u / CW);
  let bL = i0 * CW + (eh21(i0, k) - 0.5) * CW * 0.5, bR = (i0 + 1) * CW + (eh21(i0 + 1, k) - 0.5) * CW * 0.5, col = i0;
  if (u < bL) { bR = bL; col = i0 - 1; bL = col * CW + (eh21(col, k) - 0.5) * CW * 0.5; }
  else if (u > bR) { bL = bR; col = i0 + 1; bR = (col + 1) * CW + (eh21(col + 1, k) - 0.5) * CW * 0.5; }
  let x0 = bL, x1 = bR, y0 = by, y1 = by + BAND, kind = 0, split = null;
  if (eh21(col * 1.7 + 0.3, k * 2.3 + 5.1) < 0.16 && x1 - x0 < 2.4) kind = 1;
  else {
    split = by + BAND * (0.4 + eh21(k, 8.1) * 0.2) + (eh21(col, k + 0.5) - 0.5) * 0.12;
    const upper = py >= split ? 1 : 0;
    if (upper) y0 = split; else y1 = split;
    if (eh21(col * 3.1 + upper, k * 1.3 + 2.0) < 0.38 && x1 - x0 > 1.5) {
      const sx = x0 + (x1 - x0) * (0.35 + eh21(col + upper * 7.0, k + 4.0) * 0.3);
      if (u < sx) x1 = sx; else x0 = sx;
    }
  }
  const ix = Math.floor((x0 + x1) * 3), iy = Math.floor((y0 + y1) * 3);
  return { x0: x0 - off, x1: x1 - off, y0, y1, kind, split, bh: eh21(ix + 0.37, iy + 0.37), bh2: eh21(ix + 5.9, iy + 5.9) };
}
/** true where the shader paints a warm / bright block (the "yellow brick" family: warm tan, bright jitter) */
const warmBlock = (b) => b.bh > 0.57 && b.bh < 0.85;
/** face coordinate u of the ±x end faces in the shader (masonryJungle: -z·sign(n.x) + x·0.37 + 11) */
const endU = (x, z, sgn) => -z * sgn + x * 0.37 + 11;

/** Axis-aligned box whose faces are grids over the given coordinate lists (non-uniform subdivision; the back face is one quad). */
function gridBox(xs, ys, zs) {
  const pos = [], idx = [];
  const face = (us, vs, fn, flip) => {
    const base = pos.length / 3;
    for (let j = 0; j < vs.length; j++) for (let i = 0; i < us.length; i++) pos.push(...fn(us[i], vs[j]));
    const nu = us.length;
    for (let j = 0; j + 1 < vs.length; j++) for (let i = 0; i + 1 < nu; i++) {
      const a = base + j * nu + i, b = a + 1, c = a + nu, d = c + 1;
      if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
  };
  const X0 = xs[0], X1 = xs[xs.length - 1], Y0 = ys[0], Y1 = ys[ys.length - 1], Z0 = zs[0], Z1 = zs[zs.length - 1];
  face(xs, ys, (u, v) => [u, v, Z1], false);   // front  (+z)
  face([X0, X1], [Y0, Y1], (u, v) => [u, v, Z0], true);    // back (-z): never seen, only casts shadows
  face(zs, ys, (u, v) => [X1, v, u], true);    // right  (+x)
  face(zs, ys, (u, v) => [X0, v, u], false);   // left   (-x)
  face(xs, zs, (u, v) => [u, Y1, v], true);    // top    (+y)
  face([X0, X1], [Z0, Z1], (u, v) => [u, Y0, v], false);   // bottom (-y): never seen (one quad, like the back)
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

/** Sorted coordinate list from a to b: chamfer lines at a+c / b-c, then roughly `step`-spaced interior lines. */
function coords(a, b, c, step) {
  const out = [a];
  const i0 = a + c, i1 = b - c;
  if (i1 - i0 > 0.02) {
    out.push(i0);
    const n = Math.max(1, Math.round((i1 - i0) / step));
    for (let k = 1; k < n; k++) out.push(i0 + (i1 - i0) * k / n);
    out.push(i1);
  }
  out.push(b);
  return out;
}

/**
 * Per-course layout of a rock chunk: the rock mass is split on the MASONRY_BAND joints (slivers merge into their
 * neighbour) and every course gets its own front offset, end overhangs and arris radius. Shared by the rock body and
 * the moss cap (the cap's outline and its hanging tufts must clear the top course).
 */
function courseLayout(o) {
  const capped = o.cap !== false;
  const yTop = capped ? o.yTop - 0.12 : o.yTop; // tuck under the moss cap (avoids z-fighting)
  const seed = o.seed ?? 0;
  const cuts = [o.yBottom];
  const topMin = capped ? 0.6 : 0.3;
  // p2r5 A#4 (critic p2r4: the x150 right chunk's 0.44 bottom course read as a drawer / shelf with a hard light line):
  // the lowest course is never thinner than 0.8 — its joint merges into the course above (flush ink joint only)
  const botMin = 0.8;
  // p2r5 A#3 (critic p2r4 "vertical columns = stacked identical crates": a full chamfer ring every 1.72): tall narrow
  // chunks (columns, pillars, lake piers) get VARIED course heights (1.2-3.4) picked among the shader's real joints —
  // band joints and course splits that no tall block crosses (mBlockCPU, front + both end faces) — so the geometric
  // ring falls on roughly every other joint and the ones in between stay flush (joint ink only)
  const column = o.x1 - o.x0 <= 4.5 && o.yTop - o.yBottom >= 5;
  if (column) {
    const cand = [];
    for (let k = Math.ceil(o.yBottom / MASONRY_BAND + 1e-6) - 1; k * MASONRY_BAND < yTop; k++) {
      const by = k * MASONRY_BAND;
      if (by > o.yBottom) cand.push(by);
      // the course split of this band: valid only if no block across the column (front, both ends) is a tall one
      let ok = true, sSum = 0, sN = 0;
      const probe = (u) => { const b = mBlockCPU(u, by + 0.86); if (b.kind) ok = false; else { sSum += b.split; sN++; } };
      for (let x = o.x0 + 0.05; x < o.x1; x += 0.2) probe(x);
      for (let z = o.z0 + 0.05; z < o.z1; z += 0.25) { probe(endU(o.x0, z, -1)); probe(endU(o.x1, z, 1)); }
      if (ok && sN) { const s = sSum / sN; if (s > o.yBottom) cand.push(s); }
    }
    cand.sort((a, b) => a - b);
    let prev = o.yBottom, hi = 0;
    for (;;) {
      const lo = prev + (prev === o.yBottom ? Math.max(botMin, 1.2) : 1.2);
      const inR = cand.filter((y) => y >= lo && y <= prev + 3.5 && yTop - y >= topMin);
      const next = inR.length ? inR[Math.floor(hash(seed * 1.31 + (hi++) * 0.77, o.x0 * 0.19 + 3.3) * inR.length)]
        : cand.find((y) => y >= lo && yTop - y >= topMin);
      if (next === undefined) break;
      cuts.push(next); prev = next;
    }
  } else {
    for (let k = Math.ceil(o.yBottom / MASONRY_BAND + 1e-6); k * MASONRY_BAND < yTop - 1e-6; k++) {
      const y = k * MASONRY_BAND;
      // (p2r4 A#2: under a cap, no course thinner than 0.6 at the top — its joint sat right under the cap's end skirt
      // and the up-facing bevel of the course below caught the sun as a near-white hairline on the ±x end faces)
      if (y - cuts[cuts.length - 1] < (cuts.length === 1 ? botMin : 0.3) || yTop - y < topMin) continue;
      cuts.push(y);
    }
  }
  cuts.push(yTop);
  const small = o.x1 - o.x0 < 2.5;
  const courses = [];
  for (let s = 0; s + 1 < cuts.length; s++) {
    const y0 = cuts[s], y1 = cuts[s + 1];
    const top = s + 2 === cuts.length;
    const k = Math.round(y0 / MASONRY_BAND * 8);
    const hA = hash(k * 1.37 + seed * 0.71, o.x0 * 0.13 + 2.1), hB = hash(k * 2.11 + seed, o.x1 * 0.17 + 5.3);
    const hC = hash(k * 0.73 + seed * 1.9, o.x0 * 0.29 + 8.7), hD = hash(k * 3.3 + seed * 0.3, 11.1);
    // p3 A#3 (critic p2r5: column course rings still a proud, full-width shelf with a lit bevel — "a belt"): on
    // columns / piers the step and the chamfer are halved, so a geometric joint reads as a joint
    const cs = column ? 0.5 : 1;
    courses.push({
      y0, y1, top,
      // front offset: courses step in/out (the one under the cap stays flush with the moss)
      // p3 A#1: below the top, a course's own plane stays within ±0.02 of the others — the steps are per BLOCK now
      // (jointPlan: runs of proud / sunk blocks along the joint row, flush blocks between them)
      dz: top && capped ? hD * 0.03 : (hD - 0.5) * 0.04,
      // end overhang (outward positive, never more than a hair inside the collision box)
      dxL: (small ? 0.35 : cs) * (hA * 0.13 - 0.02), dxR: (small ? 0.35 : cs) * (hB * 0.13 - 0.02),
      c: Math.min((0.07 + hC * 0.08) * (column ? 0.6 : 1), (y1 - y0) * 0.3),   // chamfer / rounded arris
    });
  }
  // under a cap, the course below the top one never juts out past it at the ends (no lit ledge under the cap)
  if (capped && courses.length > 1) {
    const t = courses[courses.length - 1], u = courses[courses.length - 2];
    u.dxL = Math.min(u.dxL, t.dxL); u.dxR = Math.min(u.dxR, t.dxR);
  }
  return { yTop, courses, capped, seed, column };
}

/**
 * Radius of a capless block's top arris at coordinate t along it (p2r5 A#2): wanders 0.5-1.3 × the chamfer and every
 * ~0.3 units may be CHIPPED — a short, sharp-sided bite 0.1-0.24 deep (a broken-off piece of the arris).
 */
function arrisR(t, seed, c) {
  let R = c * (0.5 + 0.8 * vnoise(t * 3.3 + seed * 1.9, 2.7));
  const L = 0.34, i = Math.floor(t / L), h = hash(i * 1.93 + seed * 0.37, 5.1);
  if (h < 0.34) {
    const f = (t / L - i - 0.2 - 0.25 * hash(i, seed + 2.2)) / (0.3 + 0.3 * hash(i + 0.5, seed));
    if (f > 0 && f < 1) R = Math.max(R, (0.1 + 0.14 * hash(i + 0.7, seed + 1.1)) * Math.pow(Math.sin(Math.PI * f), 0.35));
  }
  return R;
}

// ---- p3 A#1 (critic p2r5 A#1, "course-joint rail is geometric, not shading"): every geometric course joint was
// one chamfer ring + one course offset across the whole chunk — a dark ruler line over a lit ledge, wrapping the ±x
// corners like a strap. The joint is now decided PER BLOCK of the row under it (mBlockCPU, the shader's own layout):
// runs of 1-4 blocks keep a V-groove (depth varying per block), the blocks between them are FLUSH (the block face is
// coplanar with the course above, no chamfer: only B's painted ink joint remains), and a strangler root of the ground
// look crossing the joint always makes it flush (no ledge under a root). Transitions land on vertical block joints.
// The course under the cap also gets a per-block front jitter (±0.045): blocks stand a hair proud / sunk.
const JOINT_ROW = 0.12;   // the probe row under a joint (inside the top sub-course of the course below)
/** blocks of the shader's front-face layout along the row at height y, covering [xa, xb]: [{u0, u1, b}] */
function rowBlocks(xa, xb, y) {
  const out = [];
  for (let x = xa, g = 0; x < xb && g < 600; g++) {
    const b = mBlockCPU(x, y);
    const x1 = Math.max(b.x1, x + 0.02);
    out.push({ u0: x, u1: x1, b });
    x = x1 + 1e-4;
  }
  return out;
}
/** strangler roots painted by the ground look (masonryJungle, mk > 0.9) crossing depth t below the top: [x] */
function shaderRootsAt(x0, x1, t) {
  const RS = 2.9, out = [];
  for (let ci = Math.floor((x0 - 1) / RS); ci <= Math.floor((x1 + 1) / RS); ci++) {
    const rh = eh21(ci, 51.3);
    if (rh >= 0.62) continue;
    const L = 1.2 + 3.4 * eh21(ci, 2.2);
    if (t > L + 0.1) continue;
    const xr = (ci + 0.3 + 0.4 * eh21(ci, 9.9)) * RS;
    const rx = xr + 0.22 * Math.sin(t * 1.4 + rh * 20) + 0.1 * Math.sin(t * 3.3 + rh * 7) + (rh - 0.3) * 0.25 * t;
    out.push(rx);
    const tb0 = 0.4 + L * 0.3;
    if (t > tb0 && t < L * 0.75 + 0.1) out.push(rx + (eh21(ci, 6.6) > 0.5 ? 1 : -1) * (t - tb0) * 0.4);
  }
  return out;
}
/**
 * Joint plan of a rock chunk: for each geometric joint (between courses s and s+1) the blocks of the row under it on
 * the front and both end faces, each {flush, r (groove depth ×)}; lookups by face coordinate.
 */
function jointPlan(o, lay, mk) {
  const { courses, seed } = lay;
  const joints = [];
  const roots = mk > 0.9;
  for (let s = 0; s + 1 < courses.length; s++) {
    const Y = courses[s].y1, yr = Y - Math.min(JOINT_ROW, (Y - courses[s].y0) * 0.5);
    const t = o.yTop - 0.12 - Y;
    const rx = roots ? shaderRootsAt(o.x0, o.x1, Math.max(0, t)) : [];
    // runs along the row: a two-state chain (flip ≈ 45 % per block, never more than 4 blocks in one state); a grooved
    // run steps OUT (70 %) or IN as a whole by 0.035-0.09 (halved on columns); roots crossing force flush
    const colK = lay.column ? 0.5 : 1;
    // (early-b5) the two joints under a capped lip, and a covered chunk's top joint, are flush end to end
    const forceFlush = (t < 4.0 && mk > 0.9) || (o.ends && o.cap === false && t < 2.2);
    const decide = (list, salt) => {
      let hi = 0;
      const H = () => hash(seed * 3.71 + s * 17.3 + salt + (hi++) * 0.618, Y * 1.37 + o.x0 * 0.11 + 5.5);
      let flush = H() < 0.5, len = 0, step = 0;
      const newRun = () => { len = 0; const h = H(); step = (h < 0.7 ? 1 : -1) * (0.035 + 0.055 * H()) * colK; };
      newRun();
      for (const q of list) {
        if (len >= 4 || (len > 0 && H() < 0.45)) { flush = !flush; newRun(); }
        len++;
        q.flush = flush || (salt === 0 && rx.some((r) => r > q.u0 - 0.2 && r < q.u1 + 0.2));
        q.step = q.flush ? 0 : step;
        q.r = q.flush ? 0.1 : 0.5 + 0.55 * H();
        // (art early-b3r3, critic early-c2: "a dark horizontal seam ~1.3 under the lip reads as a rendering glitch") the
        // joint right under the grass lip is the one seen at phone size as a long dark bar: its grooved runs are shallow
        // (early-b4, critic early-c3: still visible) that joint is FLUSH: no groove geometry at all
        // (early-b5: the two joints under the lip) (early-b5, critic early-c4: "floating dashes at 1-1 x80") a chunk covered
        // by the chunk above (ends, no cap): its top joint sits right under the overlap seam and read as a detached dark bar
        if (forceFlush) { q.flush = true; q.step = 0; q.r = 0.1; }
      }
      // a row of 3+ blocks always has both kinds (no joint is one unbroken groove, none vanishes entirely) — (early-b6, critic
      // early-close-c1: "the 1-1 x80 dark wedge and dash are still there") except a row forced flush: this rule had grooved
      // its middle block again, the one dark dash left on each of those joints
      if (!forceFlush && list.length >= 3 && list.every((q) => q.flush === list[0].flush)) {
        const q = list[Math.floor(list.length / 2)];
        q.flush = !q.flush; q.step = q.flush ? 0 : step || 0.05 * colK; q.r = q.flush ? 0.1 : 0.8;
      }
      return list;
    };
    const front = decide(rowBlocks(o.x0 - 0.4, o.x1 + 0.4, yr), 0);
    // end faces: the shader's end-face layout (u = endU); walk along z, keep z ranges
    const endRow = (X, sgn, salt) => {
      const out = [];
      let cur = null;
      for (let z = o.z0 - 0.3; z <= o.z1 + 0.3 + 1e-6; z += 0.04) {
        const b = mBlockCPU(endU(X, z, sgn), yr);
        if (!cur || b.x0 !== cur.b.x0) { cur = { u0: z, u1: z, b }; out.push(cur); }
        cur.u1 = z;
      }
      return decide(out, salt);
    };
    joints.push({ Y, front, L: endRow(o.x0, -1, 17.3), R: endRow(o.x1, 1, 29.1) });
  }
  const at = (list, u) => { for (const q of list) if (u <= q.u1 + 5e-5) return q; return list[list.length - 1]; };
  return { joints, at };
}

/**
 * Rock body: the masonry mass as a stack of chamfered COURSES split on MASONRY_BAND joints. Each course has its own
 * front offset (±, mostly proud), its own end overhang at the chunk's ends (a stepped, weathered column edge instead
 * of a ruler line), and rounded/chamfered arrises on the front and at the ends, so the horizontal joints are real
 * recessed grooves that catch the key light; old-masonry lean/sag noise on the faces. The per-pixel block pattern
 * (B's masonryJungle.js) does the rest.
 * @param {{x0:number,x1:number,yTop:number,yBottom:number,z0:number,z1:number,seed?:number}} o  z1 = front (toward camera)
 */
function rockGeometry(o) {
  const kd = o.detail ?? 1;   // tessellation density (distant cliffs use ~0.3: the masonry is per-pixel anyway)
  const lay = courseLayout(o);
  const { capped, seed } = lay;
  // p2r4 A#1: where the cap has torn back (capFeatures set-backs) the top course's front arris is exposed — it gets
  // a chipped, rounded arris (radius 0.06-0.38 wandering along x) and the moss curtain below it is torn (mossK), so
  // the stone edge is the lip's silhouette there, a step down from the cap line
  const cf = capped ? capFeatures(o, lay) : null;
  const sets = cf ? cf.feats.filter((q) => q.set) : [];
  // how far the moss creeps down the faces (the ground look's reach × mossK; ≥ 0.9 also grows strangler roots).
  // Pass 2 (critic p2r1 #5): carved stone blocks ('%', no cap) take moss + roots like the capped ground so pillars,
  // stairs and fences belong to the same overgrown ruin (they were bare at 0.4). Per block: ~40 % are "rooted"
  // (≥ 0.92: full curtain + the ground look's painted strangler roots), the rest carry a shorter moss cap (0.68–0.84)
  // so small blocks and stair steps keep most of their carved face (B's note: a full curtain covers a 1-unit step).
  // p2r2 #5 (x180 stair: the front moss was a solid sponge block whose lower edge was the ruler-straight course
  // joint): small blocks (stair steps, the fence, the carved pillar) never get the full curtain — mossK 0.62-0.78,
  // so B's ragged moss edge ends ON the stone, above the first joint; only big blocks can be "rooted".
  const hk = hash(seed * 1.7 + o.x0 * 0.37, 6.1);
  const bigBlock = o.x1 - o.x0 >= 1.9 && o.yTop - o.yBottom >= 2.5;
  const mk = o.moss ?? (capped ? 1 : bigBlock && hk < 0.4 ? 0.92 + hk * 0.2 : 0.62 + hash(seed * 2.3 + o.x0, 3.3) * 0.16);
  // p2r5 A#3: one hanging moss TONGUE per capped column — the ground look's painted moss curtain reaches
  // (its noise reach) × mossK below the top, so a narrow bump of mossK > 1 across the front face drapes a long, ragged
  // tongue (plus mossy joints around it) far down the column. mossK ≥ 1 keeps every other ground-look rule unchanged.
  let tongue = null;
  if (lay.column && capped && o.moss === undefined) {
    const tall = o.yTop - o.yBottom, w = o.x1 - o.x0, ht = hash(seed * 2.9 + o.x0 * 0.61, 12.7);
    const Lt = THREE.MathUtils.clamp(tall * (0.45 + 0.2 * hash(seed * 1.3, 4.9)), 2.5, 8);
    const hw = Math.min(0.42 + 0.26 * hash(seed, o.x0 + 1.7), w * 0.3);
    tongue = { xt: o.x0 + hw + 0.1 + ht * (w - 2 * hw - 0.2), hw, K: Lt / 0.5, Lt, ph: ht * 6.28 };
    // (a broad, low mossK slope — narrow core, long shallow flanks — so the shader's jag / lobe noise frays the tongue's
    // edges instead of drawing two parallel ruler lines; the core wanders sideways as it hangs)
    tongue.at = (x, y) => {
      const c = tongue.xt + 0.16 * Math.sin(y * 0.9 + tongue.ph) + 0.07 * Math.sin(y * 2.3 + tongue.ph * 2);
      return Math.pow(bumpFn((x - c) / tongue.hw), 1.6);
    };
  }
  const parts = [];
  const merge = (arr, extra, lo, hi) => {
    for (const v of extra) if (v > lo && v < hi) arr.push(v);
    arr.sort((a, b) => a - b);
    return arr.filter((v, i) => i === 0 || v - arr[i - 1] > 0.012 || i === arr.length - 1);
  };
  // p3 A#1: per-block joints (see jointPlan)
  const jp = jointPlan(o, lay, mk);
  const nC = lay.courses.length;
  for (const cs of lay.courses) {
    const { y0, y1, top, dz, dxL, dxR, c } = cs;
    const X0 = o.x0 - dxL, X1 = o.x1 + dxR, Z1 = o.z1 + dz, Z0 = o.z0;
    let xs = coords(X0, X1, c, 1 / (1.5 * kd));
    let ys = coords(y0, y1, c, 1 / (2.2 * kd));
    let zs = [Z0, Z1 - c, Z1];   // depth needs no subdivision: lean, AO and moss depend on x / y only
    // ---- p3 A#1: the joint above this course (row under it = this course's top sub-course) and the one below it
    const si = lay.courses.indexOf(cs);
    const jTop = si + 1 < nC ? jp.joints[si] : null, jBot = si > 0 ? jp.joints[si - 1] : null;
    const jit = !shaderQuality.low && capped && si === nC - 2;     // per-block front jitter: the course under the cap
    const near = o.yTop - y1 < 4.6;                                 // visible zone: ramps land exactly on block joints
    const botFlush = !!jBot && jBot.front.some((q) => q.flush);
    /** front offset of this course at grid point (x, y), relative to Z1 */
    const Dfront = (x, y) => {
      if (!jTop) return 0;
      const yc = THREE.MathUtils.clamp(y, y0 + 0.01, y1 - 0.01);
      const b = mBlockCPU(x, yc);
      const q = jp.at(jTop.front, x), qb = q.b;
      // grooved run: the joint-row block (top sub-course) steps out / in with its run (+ its own jitter); flush: in the
      // common plane (± a hair). Below that block the face leans back to the course plane over the lower sub-course
      // (no ramp facet at the split: B's ledge / groove relight turned it into a dark stripe)
      let d = q.flush ? 0 : q.step;
      if (jit) d += (hash(qb.x0 * 1.37 + 0.2, qb.y0 * 2.11 + 7.7) - 0.5) * (q.flush ? 0.02 : 0.06);
      if (qb.x0 !== b.x0 || qb.y0 !== b.y0) d *= THREE.MathUtils.clamp((y - y0) / Math.max(0.05, qb.y0 - y0), 0, 1);
      // at a flush joint below, the face meets the course under it at the course's own plane
      if (jBot && jp.at(jBot.front, x).flush) d *= smooth01(y0 + 0.02, y0 + 0.34, y);
      return d;
    };
    if (near && (jTop || jBot) && !shaderQuality.low) {   // (low tier: the joint states blend over the regular grid)
      // ramps: dense line pairs at the block joints where the joint state / depth or the jitter changes
      const ex = [];
      const pairs = (list, all, out) => {
        for (let i = 0; i + 1 < list.length; i++) {
          const a = list[i], b = list[i + 1];
          if (!all && a.flush === b.flush && Math.abs(a.r - b.r) < 0.06) continue;
          const u = (a.u1 + b.u0) / 2;
          out.push(u - 0.04, u + 0.04);
        }
      };
      for (const j of [jTop, jBot]) if (j) pairs(j.front, !!(jit && j === jTop), ex);
      if (jTop) {   // the flush blocks' edges: sub-course split lines of every band in the course (± the per-column wobble)
        const ey = [];
        for (let k = Math.floor(y0 / MASONRY_BAND); k * MASONRY_BAND < y1; k++) {
          const sp = k * MASONRY_BAND + MASONRY_BAND * (0.4 + eh21(k, 8.1) * 0.2);
          ey.push(sp - 0.07, sp + 0.07);
        }
        ys = merge(ys, ey, y0 + c + 0.03, y1 - c * 0.3 - 0.03);
      }
      if (botFlush && jTop) ys = merge(ys, [y0 + 0.17, y0 + 0.34], y0 + c + 0.02, y1 - c - 0.02);
      // (the ramps carry the tessellation: the regular lines thin out to ~1 unit; the end faces' joint depth
      // interpolates along z between the back and the front ring — a fading groove, no strap)
      xs = merge(coords(X0, X1, c, 1 / kd), ex, X0 + c + 0.02, X1 - c - 0.02);
    }
    const chip = top && sets.length > 0;
    const tearOn = sets.length > 0 && y1 > o.yTop - 1.9;   // courses the moss curtain reaches
    if (tearOn) {   // dense lines where the arris is chipped / the curtain is torn
      const ex = [];
      for (const q of sets) for (let x = q.c - q.hw * 2; x <= q.c + q.hw * 2; x += chip && Math.abs(x - q.c) < q.hw * 1.05 ? 0.09 : 0.2) ex.push(x);
      xs = merge(xs, ex, X0 + c + 0.02, X1 - c - 0.02);
    }
    if (chip) {
      ys = merge(ys, [y1 - 0.08, y1 - 0.2, y1 - 0.34], y0 + c + 0.03, y1 - 0.02);
      zs = merge(zs, [Z1 - 0.08, Z1 - 0.2, Z1 - 0.34, Z1 - 0.5, Z1 - 0.7], Z0 + 0.05, Z1 - 0.02);
      // crumbled top: sharp lines at the cracks between the chunks
      const ex = [];
      for (const q of sets) for (const cx of q.cuts) ex.push(cx - 0.05, cx - 0.02, cx, cx + 0.02, cx + 0.05);
      xs = merge(xs, ex, X0 + c + 0.02, X1 - c - 0.02);
    }
    // p2r5 A#2 (critic p2r4: uncapped stair / pillar tops = pale grey-beige lids with a hard 45° bevel): the top arris of
    // a capless block is rounded with a radius that wanders along it and CHIPPED (short, deeper bites), on the front and
    // on both ends; the top itself is slightly uneven. Dense lines only on this course.
    const capless = top && !capped && !o.ends;   // (level SOLID chunks pass ends: a capless one has its top covered)
    // p2r5 A#4: the lowest course of a chunk floating above the water (x150 right ledge, hanging columns) gets a big,
    // wandering rounded UNDERSIDE arris (front + ends): the thin bottom row of blocks turns down into the soffit's
    // shade instead of standing as a lit drawer front with a hard line along its lower edge
    const soffit = cs === lay.courses[0] && capped && o.yBottom > -2;
    const Rb = soffit ? Math.min(0.34, (y1 - y0) * 0.4) : 0;
    if (soffit) {
      ys = merge(ys, [y0 + 0.05, y0 + 0.12, y0 + 0.2, y0 + 0.3, y0 + 0.4].filter((v) => v < y0 + Rb + 0.02), y0 + 0.02, y1 - c - 0.03);
      zs = merge(zs, [Z1 - 0.05, Z1 - 0.12, Z1 - 0.2, Z1 - 0.3], Z0 + 0.05, Z1 - 0.02);
      xs = merge(xs, [X0 + 0.06, X0 + 0.15, X0 + 0.26, X1 - 0.06, X1 - 0.15, X1 - 0.26], X0 + 0.02, X1 - 0.02);
    }
    if (capless) {
      const ex = [];
      for (let x = X0 + 0.04; x < X1 - 0.04; x += 0.1) ex.push(x);
      xs = merge(xs, ex, X0 + 0.02, X1 - 0.02);
      ys = merge(ys, [y1 - 0.05, y1 - 0.12, y1 - 0.22, y1 - 0.34], y0 + c + 0.03, y1 - 0.02);
      const ez = [];
      for (let z = Z0 + 0.3; z < Z1 - 0.4; z += 0.3) ez.push(z);
      zs = merge(zs, [...ez, Z1 - 0.05, Z1 - 0.12, Z1 - 0.22, Z1 - 0.34, Z0 + 0.12, Z0 + 0.25], Z0 + 0.02, Z1 - 0.02);
      xs = merge(xs, [X0 + 0.05, X0 + 0.12, X0 + 0.22, X1 - 0.05, X1 - 0.12, X1 - 0.22], X0 + 0.02, X1 - 0.02);
    }
    if (tongue && y1 > o.yTop - tongue.Lt - 1) {
      const ex = [];
      for (let x = tongue.xt - tongue.hw - 0.25; x <= tongue.xt + tongue.hw + 0.25; x += 0.1) ex.push(x);
      xs = merge(xs, ex, X0 + c + 0.02, X1 - c - 0.02);
    }
    if (tongue && y1 > o.yTop - tongue.Lt - 1) { const ey = []; for (let y = y0 + 0.2; y < y1 - 0.2; y += 0.45) ey.push(y); ys = merge(ys, ey, y0 + c + 0.03, y1 - c - 0.03); }
    const g = gridBox(xs, ys, zs);
    const pos = g.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const topA = new Float32Array(pos.count);
    const mkA = new Float32Array(pos.count).fill(mk);
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const onFront = Math.abs(z - Z1) < 1e-5;
      const onL = Math.abs(x - X0) < 1e-5, onR = Math.abs(x - X1) < 1e-5;
      const onB = Math.abs(y - y0) < 1e-5, onT = Math.abs(y - y1) < 1e-5;
      let edge = 0;
      const xg = x, yg = y, zg = z;   // grid position (the per-block joint plan / front offset are decided on it)
      // chamfer the front ring (both horizontal joints + the chunk-end verticals) and the end faces' horizontal joints.
      // p3 A#1: a joint's chamfer depth is per block of the row under it (flush blocks ×0.1, grooves ×0.5-1.05); the
      // groove AO follows it (gk)
      const rF = (j) => (j ? jp.at(j.front, xg).r : 1);
      const rE = (j) => (j ? jp.at(onL ? j.L : j.R, zg).r : 1);
      let gk = 1;
      if (onFront && (onL || onR || (onB && !soffit) || (onT && !top))) {
        let rr = onL || onR ? 1 : 0;
        if (onB && !soffit) rr = Math.max(rr, rF(jBot));
        if (onT && !top) rr = Math.max(rr, rF(jTop));
        z -= c * rr; edge = 1;
        if (!onL && !onR) gk = Math.min(1, rr);
      }
      if ((onL || onR) && ((onB && !soffit) || (onT && !top))) {
        const rr = Math.max(onB && !soffit ? rE(jBot) : 0, onT && !top ? rE(jTop) : 0);
        x += (onL ? 1 : -1) * c * 0.8 * rr; edge = 1;
        if (!onFront) gk = Math.min(1, rr);
      }
      // the stone top of a capless block: round the front and end arrises only (it is walked on)
      if (top && !capped && onT && (onFront || onL || onR)) edge = Math.max(edge, 0.6);
      // p2r4 A#2: under the cap, tuck the top arris of the end faces in / down (no lit stone-top sliver can peek out
      // between the cap's end skirt and the end face)
      if (top && capped && onT && (onL || onR)) { x += onL ? 0.05 : -0.05; y -= 0.035; }
      // chipped / rounded front arris in a set-back: project the corner square onto a quarter circle of radius R
      let mSet = 0;
      let crack = 0;
      if (chip && x > X0 + c && x < X1 - c) {
        mSet = cf.setMask(x);
        // the exposed stone top sits lower (the torn mat edge is a visible step) and is crumbled into 2-3 chunks
        // (p2r5 A#1): each at its own height, tilted forward / sideways, a V-crack between two chunks; then the
        // rounded, chipped arris (radius × the chunk's own factor)
        const cr = cf.crumble(x);
        crack = cr.crack * mSet;
        const drop = mSet * Math.max(0.04, 0.1 + cr.drop + cr.side) + crack * 0.07;
        const tiltAt = (zz) => mSet * cr.tilt * THREE.MathUtils.clamp((zz - (Z1 - 0.7)) / 0.7, 0, 1);
        const ye = y1 - drop - tiltAt(Z1);
        if (onT) y -= drop + tiltAt(z);
        const R = mSet * cr.r * (0.06 + 0.2 * vnoise(x * 4.1 + seed * 1.7, 4.4) + 0.12 * Math.pow(vnoise(x * 9.3 + seed, 7.7), 2));
        const u = z - (Z1 - R), v = y - (ye - R);
        if (R > 0.01 && u > 0 && v > 0) {
          const l = Math.hypot(u, v), k = R / l;
          z = Z1 - R + u * k; y = ye - R + v * k;
          edge = Math.max(edge, 0.5);
        }
      }
      if (soffit && y < y0 + Rb + 1e-6) {
        const R = Rb * (0.55 + 0.45 * vnoise(x * 1.9 + seed, 3.1)), Re = Rb * (0.6 + 0.4 * vnoise(z * 2.3 + seed, 6.2));
        const proj = (u, v, r) => (r > 0.01 && u > 0 && v > 0 ? r / Math.hypot(u, v) : 0);
        let k = proj(z - (Z1 - R), (y0 + R) - y, R);
        if (k) { z = Z1 - R + (z - (Z1 - R)) * k; y = y0 + R - ((y0 + R) - y) * k; edge = Math.max(edge, 0.7); }
        k = proj(X0 + Re - x, (y0 + Re) - y, Re);
        if (k) { x = X0 + Re - (X0 + Re - x) * k; y = y0 + Re - ((y0 + Re) - y) * k; edge = Math.max(edge, 0.7); }
        k = proj(x - (X1 - Re), (y0 + Re) - y, Re);
        if (k) { x = X1 - Re + (x - (X1 - Re)) * k; y = y0 + Re - ((y0 + Re) - y) * k; edge = Math.max(edge, 0.7); }
      }
      // capless top (p2r5 A#2): rounded + chipped arris on the front and both ends, slightly uneven top
      let cTop = 0;
      if (capless && y > y1 - 0.4) {
        cTop = 1;
        if (onT && !onFront && !onL && !onR) y += (vnoise(x * 3.7 + seed, z * 3.7) - 0.5) * 0.035;
        const Rf = arrisR(x, seed, c), Rl = arrisR(z + 7.3, seed + 3, c), Rr = arrisR(z + 13.9, seed + 5, c);
        const proj = (u, v, R) => (R > 0.01 && u > 0 && v > 0 ? R / Math.hypot(u, v) : 0);
        let k = proj(z - (Z1 - Rf), y - (y1 - Rf), Rf);            // front arris
        if (k) { z = Z1 - Rf + (z - (Z1 - Rf)) * k; y = y1 - Rf + (y - (y1 - Rf)) * k; edge = Math.max(edge, 0.5); }
        k = proj(X0 + Rl - x, y - (y1 - Rl), Rl);                    // left end arris
        if (k) { x = X0 + Rl - (X0 + Rl - x) * k; y = y1 - Rl + (y - (y1 - Rl)) * k; edge = Math.max(edge, 0.5); }
        k = proj(x - (X1 - Rr), y - (y1 - Rr), Rr);                  // right end arris
        if (k) { x = X1 - Rr + (x - (X1 - Rr)) * k; y = y1 - Rr + (y - (y1 - Rr)) * k; edge = Math.max(edge, 0.5); }
      }
      const depthFromTop = o.yTop - y;
      if (depthFromTop > 0.2) {
        // slight lean/sag of old masonry (decided on the chamfered position, so coincident vertices of
        // neighbouring faces move together: watertight)
        const amt = ((vnoise(x * 0.7 + seed * 3, y * 0.5) - 0.5) * 0.1 + Math.min(depthFromTop, 4) * 0.012) * (1 - mSet);
        if (z > Z1 - c - 1e-4) z += amt;
        if (x < X0 + c * 0.8 + 1e-4) x -= amt * 0.6;
        else if (x > X1 - c * 0.8 - 1e-4) x += amt * 0.6;
      }
      // p3 A#1: per-block front offset (flush joint blocks, jitter), full on the front ring, fading out 0.8 deep
      if (jTop) {
        const w = THREE.MathUtils.clamp((zg - (Z1 - 0.8)) / Math.max(0.05, 0.8 - c), 0, 1);
        if (w > 0) z += Dfront(xg, yg) * w;
      }
      pos.setXYZ(i, x, y, z);
      const underCap = capped ? 1 - Math.exp(-Math.max(0, depthFromTop - 0.1) * 2.4) * 0.45 * (1 - mSet) : 1;
      const deep = THREE.MathUtils.lerp(1, 0.7, THREE.MathUtils.clamp(depthFromTop / 7, 0, 1));
      // baked AO: the recessed joint grooves and the underside of a proud course are dark
      const groove = edge && edge !== 0.5 ? 1 - (1 - (onB ? 0.62 : onT ? 0.8 : 0.78)) * gk : 1;   // (0.5 = a chipped convex arris: lit, no AO)
      // exposed stone top in a set-back: damp and shaded under the torn mat edge (it rendered near-white), the
      // rounded arris in front keeps the light
      let kk = underCap * deep * groove * (1 - (onT ? 0.4 : 0) * mSet) * (1 - 0.75 * crack);
      // p2r5 A#2: a capless block's top is old, dirty stone (never a pale lid brighter than the hero): the ground look
      // keeps ~35 % of this per-vertex AO (masonryJungle rebuilds cap / depth per pixel), i.e. top ≈ ×0.77, arris ≈ ×0.88
      if (cTop) kk *= onT ? 0.34 : edge === 0.5 ? 0.62 : 1;
      // p2r5 A#4: the lowest ~0.7 of a chunk that floats above the water (x150 right) is in its own soffit shade — the
      // thin bottom row of blocks read as a drawer / shelf with a hard light line (the ground look keeps ~35 % of this)
      if (o.yBottom > -2) kk *= THREE.MathUtils.lerp(0.2, 1, smooth01(0, 0.75, y - o.yBottom));
      col[i * 3] = kk; col[i * 3 + 1] = kk; col[i * 3 + 2] = kk;
      topA[i] = Math.max(0, depthFromTop - 0.12);
      if (tongue && z > Z1 - c - 0.02) {
        // patchy, frayed: the reach is broken up by a vertex-rate noise (clumps, holes, torn edges), and the moss sits
        // a little darker than the painted curtain (it is the damp, shaded side of the column)
        const b = tongue.at(x, y) * (0.3 + 0.95 * vnoise(x * 4 + seed * 1.3, y * 1.5 + seed));
        mkA[i] = mk * (1 + (tongue.K - 1) * b);
        col[i * 3] *= 1 - 0.45 * Math.min(1, b * 1.5); col[i * 3 + 1] = col[i * 3 + 2] = col[i * 3];
      }
      if (tearOn) {
        // set-back: the painted moss curtain tore away with the cap (mossK → 0 shortens its reach: the curtain's lower
        // edge climbs toward the tear over a ragged span); the rounded arris stays a "walk top" for the ground look
        // (topDist < 0.3: no grit-ledge relight — it rendered as a dark slot)
        mkA[i] = mk * (1 - Math.min(1, cf.tear(x)));
        if (edge === 0.5) topA[i] = Math.min(topA[i], 0.27);
      }
      // p3 A#1 → artist B: the vertex colour's BLUE channel carries the geometric groove strength G of the nearest
      // MASONRY_BAND joint (b = r × (0.9 + 0.1·G); r = g = the AO as before): G = 0 where that band joint is flush (or
      // is not a geometric course joint at all: ink only), 0.5-1 along a grooved run. Decode: G = (b / r − 0.9) × 10.
      {
        const jy = Math.round(yg / MASONRY_BAND) * MASONRY_BAND;
        const j = jp.joints.find((q) => Math.abs(q.Y - jy) < 0.02);
        let G = 0;
        if (j) { const q = (onL || onR) && !onFront ? jp.at(onL ? j.L : j.R, zg) : jp.at(j.front, xg); G = q.flush ? 0 : Math.min(1, q.r); }
        col[i * 3 + 2] = col[i * 3] * (0.9 + 0.1 * G);
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('topDist', new THREE.BufferAttribute(topA, 1));
    g.setAttribute('mossK', new THREE.BufferAttribute(mkA, 1));
    parts.push(g);
  }
  const g = parts.length === 1 ? parts[0] : mergeGeometries(parts, false);
  if (parts.length > 1) for (const p of parts) p.dispose();
  g.computeVertexNormals();
  return g;
}

// ------------------------------------------------------------------------------------------------ moss cap
// Pass 2 (critic p2r1 #1, "green icing"): the cap was a rounded-rect slab with a ruler-straight edge, a uniform band
// and an extruded skirt of regular scalloped teeth + straight cylinder "drips". Now:
//   • the cap outline wanders in plan: low-frequency wobble, moss cushions that bulge over the edge, bites where the
//     moss has torn away, and on about half the front corners a bite that lets the stone corner show through;
//   • the edge is a rounded cushion profile whose thickness varies along the edge (no constant band);
//   • the overhang is a broken fringe of CLUMPS (stubble, tufts, a few long thin moss strings), each clump fanned
//     out around its own longest blade, gaps between some clumps and none at the bites;
//   • the drips are gone: a few thin, tapered, wandering vines with small leaves hang from the lip instead (on tall
//     narrow walls one or two long ones creep far down the face).
const CAP_OVER = 0.14;
const bumpFn = (u) => (Math.abs(u) >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * u));
const smooth01 = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// p2r4 (critic p2r3 A#1, "cap bullnose = green PVC pipe"): the plan-view bites did not read from the gameplay camera
// (almost level with the lip). The lip is now broken IN ELEVATION: 0.5-1.5-unit SET-BACKS where the cap has torn
// back 0.4-0.7 and the stone's chipped, rounded top arris (rockGeometry) is the silhouette, a step down in the lip
// line; moss LOBES that droop 0.1-0.35 below the edge; upright grass clumps rising above the edge line
// (grassGeometry); and a roll radius / normal that wander along the lip, so there is no continuous highlight row.
const plateau = (u, a = 0.55) => smooth01(1, a, Math.abs(u));   // 1 on |u| < a, 0 at |u| >= 1

/**
 * Front features of a capped chunk (shared by the cap outline and the rock's top course, which chips and rounds its
 * arris where a set-back exposes it). Deterministic from the chunk.
 */
function capFeatures(o, lay) {
  const seed = lay.seed;
  const tc = lay.courses[lay.courses.length - 1];
  const w = o.x1 - o.x0;
  // the cap overhangs the stone's end faces by ≥ 0.12 (p2r4 A#2: at 0.06 its rounded end skirt ended inside the
  // stone's arris and the lit stone top showed as a near-white hairline between cap and stone on the ±x ends)
  const XL = Math.min(o.x0 - CAP_OVER, o.x0 - tc.dxL - 0.12), XR = Math.max(o.x1 + CAP_OVER, o.x1 + tc.dxR + 0.12);
  let hi = 0;
  const H = () => hash(seed * 7.13 + (hi++) * 1.618 + 0.5, o.x0 * 0.31 + o.yTop * 0.7 + 4.2);
  // front features: SET-BACKS (torn cap, the stone arris shows; never on narrow pillars) and cushions bulging over
  // the edge
  const feats = [];
  // p2r5 A#1 (critic p2r4: the block revealed under a torn curtain was a clean, saturated ochre "yellow brick" — the
  // brightest stone in the frame): a set-back only opens where every block right under the gap (both sub-courses of
  // the top band, and the exposed top slab) is of the cool / dark / slate families (mBlockCPU). It slides right (≤ 4
  // units) until it finds such a spot; if there is none the cap stays whole there. (Set-backs: 32 → 15 in level 1.)
  const yT = lay.yTop;
  const coolAt = (c, hw) => {
    for (let x = c - hw * 1.2; x <= c + hw * 1.2 + 1e-6; x += 0.1) {
      for (const dy of [0.2, 0.75]) if (warmBlock(mBlockCPU(x, yT - dy))) return false;
      if (warmBlock(mBlockCPU(x + (o.z1 - 0.2) * 0.21, 0.86))) return false;   // top faces: one slab per block along x
    }
    return true;
  };
  for (let x = XL + 0.45 + H() * 1.4; x < XR - 0.5;) {
    const r = H();
    if (w >= 2.2 && r < 0.62) {
      const hw = 0.25 + H() * 0.5, a = -(0.42 + H() * 0.26);
      let xs = x;
      while (xs + 2 * hw < XR - 0.35 && xs < x + 4 && !coolAt(xs + hw, hw)) xs += 0.15;
      if (xs + 2 * hw < XR - 0.35 && xs < x + 4) { feats.push({ set: true, c: xs + hw, hw, a }); x = xs + hw * 2 + 0.6; }
    } else if (r < 0.72) { const hw = 0.3 + H() * 0.7; feats.push({ c: x + hw, hw, a: 0.035 + H() * 0.07 }); x += hw * 2; }
    x += 0.6 + H() * 1.8;
  }
  /** 0..1: how exposed the stone's front arris is at x (1 where the cap has fully torn back) */
  const setMask = (x) => { let m = 0; for (const q of feats) if (q.set) m = Math.max(m, plateau((x - q.c) / q.hw, 0.5)); return m; };
  /** how much shorter the painted moss curtain is under a set-back (topDist offset): it tore away with the cap —
   * the curtain's lower edge climbs toward the tear over a wider, ragged span and vanishes under the bare arris */
  const tear = (x) => {
    let m = 0;
    for (const q of feats) if (q.set) m = Math.max(m, smooth01(2.0, 0.25, Math.abs(x - q.c) / q.hw));
    return m * 1.3 * (0.7 + 0.6 * vnoise(x * 5.3 + seed * 0.37, 8.8));
  };
  // p2r5 A#1: the exposed stone top of a set-back is CRUMBLED into 2-3 chunks (was one flat plane: a pale sliver or a
  // dark slot) — each chunk sits at its own height, tilts forward by its own amount and has its own arris radius,
  // with a dark crack between neighbours. Own hash stream (the feature layout above is unchanged).
  let ki = 0;
  const HK = () => hash(seed * 4.07 + (ki++) * 1.37 + 0.2, o.x0 * 0.43 + o.yTop * 1.1 + 13.3);
  for (const q of feats) {
    if (!q.set) continue;
    const n = q.hw > 0.45 && HK() < 0.6 ? 3 : 2;
    const a = q.c - q.hw * 0.75, b = q.c + q.hw * 0.75;
    q.cuts = [];
    for (let i = 1; i < n; i++) q.cuts.push(a + (b - a) * (i + (HK() - 0.5) * 0.5) / n);
    q.pieces = [];
    for (let i = 0; i < n; i++) q.pieces.push({ drop: 0.02 + HK() * 0.12, tilt: HK() * 0.1, side: (HK() - 0.5) * 0.08, r: 0.7 + HK() * 0.8 });
  }
  /** crumbled chunk at x: {drop, tilt (extra drop at the front edge), side (tilt along x, per unit), r (radius ×),
   * crack (1 in the crack between two chunks)} — all 0 / neutral outside set-backs */
  const crumble = (x) => {
    for (const q of feats) {
      if (!q.set || Math.abs(x - q.c) > q.hw * 1.05) continue;
      let i = 0;
      while (i < q.cuts.length && x > q.cuts[i]) i++;
      const p = q.pieces[i];
      let crack = 0;
      for (const cx of q.cuts) crack = Math.max(crack, 1 - smooth01(0.015, 0.05, Math.abs(x - cx)));
      const lo = i ? q.cuts[i - 1] : q.c - q.hw, hi = i < q.cuts.length ? q.cuts[i] : q.c + q.hw;
      return { drop: p.drop, tilt: p.tilt, side: p.side * (x - (lo + hi) / 2), r: p.r, crack };
    }
    return { drop: 0, tilt: 0, side: 0, r: 1, crack: 0 };
  };
  return { feats, XL, XR, H, setMask, tear, w, crumble };
}

/** Cap outline: array of {x, z, nx, nz, t (edge thickness), k (fringe strength 0..1), edge} around the cap. */
function capOutline(o, lay, low, collars = []) {
  const seed = lay.seed;
  const tc = lay.courses[lay.courses.length - 1];
  const cf = capFeatures(o, lay);
  const { feats, XL, XR, H, w } = cf;
  const ZF = Math.max(o.z1 + CAP_OVER, o.z1 + tc.dz + 0.11), ZB = o.z0 - CAP_OVER;
  const corner = () => (w >= 1.5 && H() < 0.6 ? { d: 0.2 + H() * 0.16, e: 0.32 + H() * Math.min(0.45, w * 0.15) } : null);
  // (a wall / column rising from this end: no torn corner there, the moss is thickest in the junction — p2r2 #3)
  const wallL = collars.some((c) => c.kind === 'wall' && c.side < 0), wallR = collars.some((c) => c.kind === 'wall' && c.side > 0);
  const cL0 = corner(), cR0 = corner();
  const cL = wallL ? null : cL0, cR = wallR ? null : cR0;
  const frontOff = (x) => {
    let f = (vnoise(x * 1.7 + seed * 3.1, 3.7) - 0.5) * 0.05;
    for (const q of feats) {
      if (!q.set) { f += q.a * bumpFn((x - q.c) / q.hw); continue; }
      const m = plateau((x - q.c) / q.hw);   // torn moss edge: flat-bottomed, ragged in plan
      f += m * (q.a + (vnoise(x * 6.3 + seed * 2.3, 1.9) - 0.5) * 0.16);
    }
    if (cL) f -= cL.d * bumpFn((x - XL) / cL.e);
    if (cR) f -= cR.d * bumpFn((XR - x) / cR.e);
    return Math.max(f, -0.8);
  };
  const endOff = (z, c, salt) => (vnoise(z * 1.9 + seed * 1.3, salt) - 0.5) * 0.04 - (c ? c.d * bumpFn((ZF - z) / c.e) : 0);
  const rc = 0.18;
  const pts = [];
  const add = (x, z, nx, nz, off, edge) => pts.push({ bx: x, bz: z, nx, nz, off, edge });
  const line = (a, b, ds, fn) => { const n = Math.max(1, Math.round(Math.abs(b - a) / ds)); for (let i = 0; i < n; i++) fn(a + (b - a) * i / n); };
  const arc = (cx, cz, a0, a1, o0, o1, edge) => {
    const n = 3;
    for (let i = 0; i < n; i++) { const t = i / n, a = a0 + (a1 - a0) * t; add(cx + Math.cos(a) * rc, cz + Math.sin(a) * rc, Math.cos(a), Math.sin(a), o0 + (o1 - o0) * t, edge); }
  };
  const dsF = low ? 0.24 : 0.16, dsE = low ? 0.3 : 0.2;
  // (angles in the x-z plane: a = 0 → +x, a = π/2 → +z = front)
  line(ZB + rc, ZF - rc, dsE, (z) => add(XL, z, -1, 0, endOff(z, cL, 5.3), 'L'));                      // left end, back → front
  arc(XL + rc, ZF - rc, Math.PI, Math.PI / 2, endOff(ZF - rc, cL, 5.3), frontOff(XL + rc), 'C');       // front-left corner
  {                                                                                                      // front, left → right
    const nearSet = (x) => feats.some((q) => q.set && Math.abs(x - q.c) < q.hw + 0.12);   // denser in set-backs (ragged edge)
    for (let x = XL + rc; x < XR - rc - 1e-4;) { add(x, ZF, 0, 1, frontOff(x), 'F'); x += nearSet(x) ? (low ? 0.1 : 0.06) : dsF; }
  }
  arc(XR - rc, ZF - rc, Math.PI / 2, 0, frontOff(XR - rc), endOff(ZF - rc, cR, 8.1), 'C');             // front-right corner
  line(ZF - rc, ZB + rc, dsE, (z) => add(XR, z, 1, 0, endOff(z, cR, 8.1), 'R'));                       // right end, front → back
  arc(XR - rc, ZB + rc, 0, -Math.PI / 2, endOff(ZB + rc, cR, 8.1), 0, 'B');                              // back corners, back edge
  line(XR - rc, XL + rc, 1.0, (x) => add(x, ZB, 0, -1, 0, 'B'));
  arc(XL + rc, ZB + rc, -Math.PI / 2, -Math.PI, 0, endOff(ZB + rc, cL, 5.3), 'B');
  let S = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    p.x = p.bx + p.nx * p.off; p.z = p.bz + p.nz * p.off;
  }
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    let tx = b.x - a.x, tz = b.z - a.z;
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    let nx = tz, nz = -tx;
    if (nx * p.nx + nz * p.nz < 0) { nx = -nx; nz = -nz; }
    p.nx = nx; p.nz = nz; p.tx = tx; p.tz = tz;
    if (i) S += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
    p.S = S;
  }
  // moss LOBES drooping 0.1-0.35 below the edge (p2r4 A#1): the lower edge of the cushion in elevation is no longer a
  // ruler line; each lobe also bulges out a little. None in the set-backs / torn corners (a thin torn mat there).
  const lobes = [];
  for (let s = H() * 0.5; s < S; s += 0.3 + H() * 1.3) if (H() < 0.6) lobes.push({ c: s, hw: 0.13 + H() * 0.3, a: 0.07 + Math.pow(H(), 1.3) * 0.26 });
  for (const p of pts) {
    const back = p.edge === 'B';
    const torn = smooth01(-0.1, -0.3, p.off);
    let lb = 0;
    if (!back) for (const q of lobes) lb = Math.max(lb, q.a * bumpFn((p.S - q.c) / q.hw));
    lb *= 1 - torn;
    p.t = back ? 0.22 : 0.11 + 0.1 * Math.pow(vnoise(p.S * 1.15 + seed * 1.7, 7.7), 1.4) + Math.max(0, p.off) * 1.2 + lb;
    if (p.edge === 'L' || p.edge === 'R') p.t = Math.max(p.t, 0.17);   // the end skirt always overlaps the stone's top arris
    p.t = Math.max(p.t, 0.13 + 0.12 * torn);   // (torn: the mat edge reaches the lowered stone top, yTop − 0.22)
    p.x += p.nx * lb * 0.18; p.z += p.nz * lb * 0.18;
    // the upper roll's radius wanders along the lip (no continuous highlight row)
    p.roll = Math.min(0.4 * p.t, 0.018 + 0.075 * vnoise(p.S * 2.7 + seed * 0.9, 9.1));
    p.jit = (vnoise(p.S * 5.3 + seed, 2.6) - 0.5) * 0.035;
    // fringe strength: none on the back, none in a torn bite (the stone shows), full elsewhere
    p.k = back ? 0 : smooth01(-0.13, -0.05, p.off);
  }
  return { pts, tc, XL, XR, ZF, ZB, cf };
}

/** Rounded cushion profile of the cap edge: [outward offset, depth below the top] per ring (t = edge thickness). */
const CAP_PROFILE = (t, r = 0.055, j = 0) => [[-0.08, 0], [-0.03, r * 0.26], [j * 0.3, r], [0.006 + j, 0.45 * t], [-0.025 + j * 0.5, 0.85 * t], [-0.09, t], [-0.3, t + 0.02]];

function grassGeometry(o, collars = []) {
  const low = shaderQuality.low;
  const lay = courseLayout(o);
  const { pts, tc, ZF, cf } = capOutline(o, lay, low, collars);
  const yTop = o.yTop;
  const P = [], N = [], I = [];
  const vtx = (x, y, z, nx, ny, nz) => { P.push(x, y, z); N.push(nx, ny, nz); return P.length / 3 - 1; };
  const bladeRanges = [];
  let sideRange = null;
  // ---- top: flat walkable surface (explicit up normals), triangulated inside the inner rim
  const n = pts.length;
  {
    const contour = pts.map((p) => new THREE.Vector2(p.x - p.nx * 0.08, p.z - p.nz * 0.08));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    const base = P.length / 3;
    for (const c of contour) vtx(c.x, yTop, c.y, 0, 1, 0);
    // winding: the top must face +y
    const [a, b, c] = tris[0];
    const ax = contour[b].x - contour[a].x, az = contour[b].y - contour[a].y, bx = contour[c].x - contour[a].x, bz = contour[c].y - contour[a].y;
    const up = az * bx - ax * bz;   // y of (b-a) × (c-a)
    for (const [i0, i1, i2] of tris) up > 0 ? I.push(base + i0, base + i1, base + i2) : I.push(base + i0, base + i2, base + i1);
  }
  // ---- rounded cushion edge (smooth normals around the outline)
  const side = new THREE.BufferGeometry();
  {
    const sp = [];
    const R = CAP_PROFILE(0.2).length;
    for (const p of pts) for (const [out, dy] of CAP_PROFILE(p.t, p.roll, p.jit)) sp.push(p.x + p.nx * out, yTop - dy, p.z + p.nz * out);
    const si = [];
    for (let i = 0; i < n; i++) {
      const i2 = (i + 1) % n;
      for (let j = 0; j + 1 < R; j++) { const a = i * R + j, b = i2 * R + j, c = a + 1, d = b + 1; si.push(a, b, c, b, d, c); }
    }
    side.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    side.setIndex(si);
    side.computeVertexNormals();
    // orientation check on a front point's mid ring: must face outward
    const f = pts.findIndex((p) => p.edge === 'F');
    const nrm = side.attributes.normal;
    if (nrm.getX(f * R + 3) * pts[f].nx + nrm.getZ(f * R + 3) * pts[f].nz < 0) {
      for (let q = 0; q < si.length; q += 3) { const t = si[q + 1]; si[q + 1] = si[q + 2]; si[q + 2] = t; }
      side.setIndex(si);
      side.computeVertexNormals();
    }
    // lumpy cushion: the roll's normals wander (tilt up / down / sideways in patches), so the key light breaks into
    // lit cushions and shaded dips instead of one highlight line along the whole lip (p2r4 A#1)
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      if (p.edge === 'B') continue;
      const a = (vnoise(p.S * 3.1 + lay.seed * 0.7, 4.1) - 0.5) * 0.9, b = (vnoise(p.S * 4.7 + lay.seed * 1.3, 6.3) - 0.5) * 0.7;
      for (let j = 1; j < R - 1; j++) {
        const q = i * R + j, w = j === 1 || j === R - 2 ? 0.5 : 1;
        let nx = nrm.getX(q) + p.tx * b * w, ny = nrm.getY(q) + a * w, nz = nrm.getZ(q) + p.tz * b * w;
        const l = Math.hypot(nx, ny, nz) || 1;
        nrm.setXYZ(q, nx / l, ny / l, nz / l);
      }
    }
    const base = P.length / 3;
    for (let i = 0; i < sp.length / 3; i++) vtx(sp[i * 3], sp[i * 3 + 1], sp[i * 3 + 2], nrm.getX(i), nrm.getY(i), nrm.getZ(i));
    sideRange = [base, P.length / 3, R];
    for (const q of si) I.push(base + q);
    side.dispose();
  }
  // ---- hanging fringe + vines
  const seed = lay.seed;
  let hi = 0;
  const H = () => hash(seed * 3.77 + (hi++) * 0.917 + 0.3, o.x0 * 0.23 + o.yTop * 1.3 + 9.1);
  // the top course of the rock (the fringe must hang in front of it, never inside)
  const bx0 = o.x0 - tc.dxL - 0.05, bx1 = o.x1 + tc.dxR + 0.05, bz1 = o.z1 + tc.dz + 0.08;
  const clampOut = (v) => {
    if (v.x > bx0 && v.x < bx1 && v.z < bz1 && v.z > o.z0) {
      const dz = bz1 - v.z, dl = v.x - bx0, dr = bx1 - v.x;
      if (dz <= dl && dz <= dr) v.z = bz1; else if (dl < dr) v.x = bx0; else v.x = bx1;
    }
    return v;
  };
  // lip samples along the fringe-bearing run (left end → front → right end: indices before the first back point)
  const lastFringe = pts.findIndex((p, i) => i > 0 && p.edge === 'B');
  const lip = pts.slice(0, lastFringe);
  const lipAt = (S) => {
    let i = 0;
    while (i + 2 < lip.length && lip[i + 1].S < S) i++;
    const a = lip[i], b = lip[i + 1], t = THREE.MathUtils.clamp((S - a.S) / Math.max(1e-4, b.S - a.S), 0, 1);
    const L = (u, v) => u + (v - u) * t;
    const tt = L(a.t, b.t);
    const nx = L(a.nx, b.nx), nz = L(a.nz, b.nz), nl = Math.hypot(nx, nz) || 1;
    const out = 0.025;   // just outside the cap's edge: the tufts catch the key light instead of the cap's shadow
    return {
      x: L(a.x, b.x) + (nx / nl) * out, z: L(a.z, b.z) + (nz / nl) * out, y: yTop - tt * 0.55,
      nx: nx / nl, nz: nz / nl, tx: L(a.tx, b.tx), tz: L(a.tz, b.tz), k: Math.min(a.k, b.k) * 0.5 + L(a.k, b.k) * 0.5, edge: a.edge,
    };
  };
  const rows = low ? [0, 0.5, 1] : [0, 0.33, 0.68, 1];
  const wf = low ? [1, 0.6, 0] : [1, 0.8, 0.5, 0];
  /**
   * Tapered ribbon: rows of [left, right] vertices ({p, n}), the last row a single tip vertex. Emitted with a
   * front face (oriented toward the first vertex's normal) and a back face, so the fringe casts a shadow onto the
   * stone (single-sided cards are skipped by the shadow pass of a front-side material).
   */
  const ribbonTip = (cols, backRows = Infinity) => {
    const idx = cols.map((row, r) => {
      if (r === cols.length - 1 && row.length === 1) { const v = vtx(row[0].p.x, row[0].p.y, row[0].p.z, ...row[0].n); return [v, v]; }
      return row.map((v) => vtx(v.p.x, v.p.y, v.p.z, ...v.n));
    });
    const tri = [];
    for (let r = 0; r + 1 < idx.length; r++) {
      const [a, b] = idx[r], [c, d] = idx[r + 1];
      tri.push([a, c, b]);
      if (c !== d) tri.push([b, c, d]);
    }
    const v0 = cols[0][0].p, v1 = cols[1][0].p, v2 = cols[0][1].p;
    const e1 = [v1.x - v0.x, v1.y - v0.y, v1.z - v0.z], e2 = [v2.x - v0.x, v2.y - v0.y, v2.z - v0.z];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const nn = cols[0][0].n, flip = cr[0] * nn[0] + cr[1] * nn[1] + cr[2] * nn[2] < 0;
    for (const [a, b, c] of tri) flip ? I.push(a, c, b) : I.push(a, b, c);
    // back face (= the shadow caster) only over the first `backRows` rows: a short contact shadow under the lip,
    // not a black tooth under every blade (critic p2r2 #2)
    const nb = Math.min(tri.length, backRows * 2);
    for (let q = 0; q < nb; q++) { const [a, b, c] = tri[q]; flip ? I.push(a, b, c) : I.push(a, c, b); }
  };
  const nm = (v) => { const q = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / q, v[1] / q, v[2] / q]; };
  /** one moss blade hanging from lip sample s: length L, root width w, sideways lean, outward bow, tip curl */
  const blade = (s, L, w, lean, bow, curl, backRows = 1) => {
    const nL = nm([s.nx - s.tx * 0.55, -0.05, s.nz - s.tz * 0.55]), nR = nm([s.nx + s.tx * 0.55, -0.05, s.nz + s.tz * 0.55]);
    const cols = rows.map((t, r) => {
      const hw = w * 0.5 * wf[r];
      const o2 = bow * Math.sin(Math.PI * t) + curl * t * t, la = lean * Math.pow(t, 1.5);
      const cx = s.x + s.tx * la + s.nx * o2, cy = s.y - L * t, cz = s.z + s.tz * la + s.nz * o2;
      if (r === rows.length - 1) {   // soft, slightly blunt tip (a tuft end, not an icicle point)
        const tw = Math.min(w * 0.14, 0.018);
        return [{ p: clampOut({ x: cx - s.tx * tw, y: cy + tw, z: cz - s.tz * tw }), n: nL }, { p: clampOut({ x: cx + s.tx * tw, y: cy + tw * 0.4, z: cz + s.tz * tw }), n: nR }];
      }
      return [{ p: clampOut({ x: cx - s.tx * hw, y: cy, z: cz - s.tz * hw }), n: nL }, { p: clampOut({ x: cx + s.tx * hw, y: cy, z: cz + s.tz * hw }), n: nR }];
    });
    ribbonTip(cols, backRows);
  };
  // p2r2 #2 ("still green icing": a continuous row of equal stalactites with black shadow teeth): ~40 % fewer
  // blades — twice the gaps (and longer ones, so the stone arris shows), sparser clumps, narrower blades — lengths
  // spread ≈3× within a clump and ≈5× between clumps, and only the blade roots cast a shadow (ribbonTip backRows).
  const S1 = lip[lip.length - 1].S;
  for (let S = lip[0].S + H() * 0.2; S < S1;) {
    const s0 = lipAt(S);
    if (s0.k < 0.2) { S += 0.1; continue; }
    const r = H();
    if (r < 0.32) { S += 0.2 + H() * 0.75; continue; }                    // a gap in the fringe: the arris shows
    const kind = r < 0.58 ? 'stub' : r < 0.94 ? 'tuft' : 'string';
    const cw = kind === 'stub' ? 0.2 + H() * 0.3 : kind === 'tuft' ? 0.25 + H() * 0.45 : 0.18 + H() * 0.22;
    const Lc = kind === 'stub' ? 0.05 + H() * 0.08 : kind === 'tuft' ? 0.12 + Math.pow(H(), 1.4) * 0.52 : 0.5 + H() * 0.45;
    const nb = kind === 'string' ? 2 + Math.floor(H() * 2) : Math.max(2, Math.round(cw / (low ? 0.16 : 0.11)));
    const peak = 0.2 + H() * 0.6;
    for (let b = 0; b < nb; b++) {
      const u = (b + 0.5) / nb;
      const s = lipAt(Math.min(S1, S + u * cw + (H() - 0.5) * 0.04));
      if (s.k < 0.2) continue;
      const prof = 1 - 0.8 * Math.abs(u - peak) / Math.max(peak, 1 - peak);
      const L = Lc * (kind === 'string' ? 0.7 + 0.3 * H() : prof * (0.4 + 0.8 * H())) * s.k;
      if (L < 0.03) continue;
      const w = kind === 'string' ? 0.035 + H() * 0.03 : (cw / nb) * (1.05 + 0.6 * H());
      const lean = ((u - peak) * 0.4 + (H() - 0.5) * 0.3) * L;
      blade(s, L, w, lean, 0.02 + 0.04 * H(), (H() - 0.5) * 0.05, L < 0.2 ? 3 : 1);
    }
    S += cw * (0.85 + 0.4 * H());
  }
  // thin tapered vines with small leaves (front only), replacing the old straight "drips"
  const tall = o.yTop - o.yBottom;
  const narrow = o.x1 - o.x0 <= 4.5;
  const frontLip = lip.filter((p) => p.edge === 'F');
  const vine = (S, len, thick = 1) => {
    const s = lipAt(S);
    if ((s.k < 0.5 && thick <= 1) || s.edge !== 'F') return;
    if (o.noVine?.(s.x, s.y - len, s.y)) return;   // beside a liana (LIANA_SPEC §7.5): one kind of hanging line is interactive
    const segs = Math.max(4, Math.min(low ? 8 : 16, Math.round(len * (low ? 2 : 4))));
    const ph = H() * 6.28, amp = (0.05 + H() * 0.1) * (thick > 1 ? 1.6 : 1), fq = (1.1 + H() * 1.2) / (thick > 1 ? 1.4 : 1), drift = (H() - 0.5) * 0.25;
    const w0 = (0.045 + H() * 0.02) * thick;
    const zWall = Math.max(s.z, o.z1 + 0.2);
    const cols = [];
    const leaves = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, d = len * t;
      const x = s.x + Math.sin(d * fq + ph) * amp * Math.min(1, d * 2) + drift * d;
      const y = s.y + 0.04 - d;
      const z = THREE.MathUtils.lerp(s.z, zWall, smooth01(0, 0.35, d));
      const hw = (w0 * (1 - 0.7 * t)) * 0.5;
      const dx = Math.cos(d * fq + ph) * amp * fq * Math.min(1, d * 2) + drift;   // path slope → ribbon across it
      const ax = 1 / Math.hypot(1, dx), ay = dx * ax;
      cols.push([{ p: { x: x - ax * hw, y: y - ay * hw, z }, n: [-0.4, 0, 0.92] }, { p: { x: x + ax * hw, y: y + ay * hw, z }, n: [0.4, 0, 0.92] }]);
      if (!low && i > 0 && i < segs && H() < (thick > 1 ? 0.45 : 0.28)) leaves.push({ x, y, z, side: H() < 0.5 ? -1 : 1, sz: 0.07 + H() * 0.06 });
    }
    cols[cols.length - 1] = [cols[cols.length - 1][0]];
    ribbonTip(cols);
    for (const lf of leaves) {
      // small pointed leaf: stalk at the node, blade angled down and out to one side
      const L = lf.sz, wv = L * 0.32, up = [0, 0, 1];
      const tipP = { x: lf.x + lf.side * L * 0.8, y: lf.y - L * 0.55, z: lf.z + 0.03 };
      const mid = { x: (lf.x + tipP.x) / 2, y: (lf.y + tipP.y) / 2, z: lf.z + 0.035 };
      ribbonTip([
        [{ p: { x: lf.x, y: lf.y + 0.004, z: lf.z + 0.01 }, n: up }, { p: { x: lf.x, y: lf.y - 0.004, z: lf.z + 0.01 }, n: up }],
        [{ p: { x: mid.x, y: mid.y + wv, z: mid.z }, n: nm([0, 0.3, 0.95]) }, { p: { x: mid.x, y: mid.y - wv, z: mid.z }, n: nm([0, -0.3, 0.95]) }],
        [{ p: tipP, n: up }],
      ]);
    }
  };
  if (frontLip.length > 1) {
    const F0 = frontLip[0].S, F1 = frontLip[frontLip.length - 1].S;
    // tall narrow columns / walls (critic p2r1 #5: bare faces): two long mossy roots creep far down the face
    let longs = tall > 5 && narrow ? 1 + (tall > 9 && H() < 0.5 ? 1 : 0) : 0;
    for (let S = F0 + 0.4 + H() * 2.0; S < F1 - 0.3;) {
      if (H() < 0.6) {
        let len = 0.5 + H() * 1.4, thick = 1;
        if (longs && H() < 0.6) { len = Math.min(8, tall * (0.45 + H() * 0.3)); longs--; thick = 1.7; }
        else if (H() < 0.2) len = Math.min(3.5, 1.6 + H() * 2.2);
        vine(S, len, thick);
      }
      S += (narrow ? 1.2 : 2.2) + H() * (narrow ? 1.5 : 3.4);
    }
    for (; longs > 0; longs--) vine(F0 + (F1 - F0) * (0.2 + 0.6 * H()), Math.min(8, tall * (0.45 + H() * 0.25)), 1.7);
    // critic p3r1 A#2 (x72: a 1-unit capped slab overhanging the narrower block below, nothing under it): a thin
    // capped slab drops a knot of long roots from both ends of its front lip, so the overhang reads as held by roots
    if (tall <= 1.01 && o.yBottom > 1) for (const e of [0.1, 0.9]) for (let k = 0; k < 3; k++) vine(F0 + (F1 - F0) * (e + (H() - 0.5) * 0.1), 0.9 + H() * 1.1, k ? 1.2 : 1.8);
  }
  // ---- junction collars (critic p2r2 #3: the x110 column cut through the cap with a hard edge, no collar). Where a
  // wall / column rises from this cap (either end) and around the foot of a carved block standing on it: clumps of
  // upright grass along the junction (taller at the back, low at the front, where they would cross the hero's feet)
  // and moss tongues creeping up the stone's front face from the cap. Own hash stream: the fringe is unchanged.
  let ci = 0;
  const HC = () => hash(seed * 5.31 + (ci++) * 0.773 + 0.9, o.x0 * 0.41 + o.yTop * 2.3 + 17.7);
  const upRows = low ? [0, 0.5, 1] : [0, 0.35, 0.7, 1], upW = low ? [1, 0.55, 0] : [1, 0.75, 0.45, 0];
  /** upright grass blade rooted at (x, y, z): height L, root width w, tip offset (lx, lz), width axis (ax, az) */
  const upBlade = (x, y, z, L, w, lx, lz, ax, az) => {
    const n = nm([lx * 0.8, 0.78, 0.62]);   // mostly up: shaded like the turf it grows from
    ribbonTip(upRows.map((t, r) => {
      const hw = w * 0.5 * upW[r], cx = x + lx * t * t, cy = y + L * t, cz = z + lz * t * t;
      return r === upRows.length - 1 ? [{ p: { x: cx, y: cy, z: cz }, n }]
        : [{ p: { x: cx - ax * hw, y: cy, z: cz - az * hw }, n }, { p: { x: cx + ax * hw, y: cy, z: cz + az * hw }, n }];
    }), 1);
  };
  /** a clump of 3-6 upright blades of different height around (x, z), leaning toward `lean` (±1 = ±x) */
  const tuft = (x, y, z, h, spread, lean = 0) => {
    const nb = low ? 3 : 3 + Math.floor(HC() * 4);
    for (let b = 0; b < nb; b++) {
      const a = HC() * Math.PI * 2, rr = HC() * spread;
      const L = h * (0.35 + 0.65 * HC()), ang = (HC() - 0.5) * 1.2;
      upBlade(x + Math.cos(a) * rr, y - 0.02, z + Math.sin(a) * rr * 0.7, L, 0.045 + 0.04 * HC(),
        ((HC() - 0.5) * 0.6 + lean * 0.3) * L, (HC() - 0.3) * 0.3 * L, Math.cos(ang), Math.sin(ang) * 0.5);
    }
  };
  // ---- grass clumps on the lip crest rising above the edge line (p2r4 A#1: in elevation the lip was a ruler-straight
  // tube). Sparse, irregular clumps (never in a set-back / torn corner), leaning out over the edge; kept low
  // (≤ 0.38) so they never hide the hero's feet. Own hash stream (the fringe / collars keep their layout).
  {
    const b0 = P.length / 3;
    let ui = 0;
    const HU = () => hash(seed * 2.19 + (ui++) * 0.611 + 0.7, o.x0 * 0.53 + o.yTop * 1.9 + 23.1);
    for (let S = lip[0].S + 0.15 + HU() * 0.9; S < S1 - 0.1;) {
      const s = lipAt(S);
      if (s.k > 0.6 && s.edge !== 'B' && HU() < 0.62) {
        const nb = low ? 4 : 5 + Math.floor(HU() * 5), hc = 0.26 + Math.pow(HU(), 1.2) * 0.3, spread = 0.1 + HU() * 0.18;
        for (let b = 0; b < nb; b++) {
          const u = (HU() - 0.5) * 2 * spread, inset = 0.07 + HU() * 0.07;
          const x = s.x + s.tx * u - s.nx * inset, z = s.z + s.tz * u - s.nz * inset;
          const L = hc * (0.5 + 0.5 * HU()), out = (0.2 + 0.4 * HU()) * L, sd = (HU() - 0.5 + u * 1.5) * 0.6 * L;
          upBlade(x, yTop - 0.015, z, L, 0.05 + 0.04 * HU(), s.nx * out + s.tx * sd, s.nz * out + s.tz * sd, s.tx, s.tz);
        }
      }
      S += 0.5 + HU() * 1.5;
    }
    bladeRanges.push([b0, P.length / 3]);
  }
  /**
   * Moss collar hugging a stone front face (z) across [x0, x1] at the cap line: a cushion band (0.1-0.16 below the
   * cap top, bulging out a little) whose upper edge climbs the stone in ragged lobes of different height (up to `h`).
   * Recoloured below as moss (the turf-top colour would read as lime stickers).
   */
  const band = (x0, x1, y, z, h) => {
    const n = Math.max(3, Math.round((x1 - x0) / (low ? 0.1 : 0.04)));
    const lobes = [];
    for (let x = x0 + HC() * 0.15; x < x1 + 0.1; x += 0.14 + HC() * 0.22) lobes.push({ c: x, w: 0.14 + HC() * 0.16, a: h * (0.3 + 0.7 * Math.pow(HC(), 1.5)) });
    const top = (x) => {
      let t = 0.03 + 0.03 * vnoise(x * 9.0 + seed, 2.2);
      for (const q of lobes) t = Math.max(t, q.a * bumpFn((x - q.c) / q.w));
      const fade = Math.min(1, (x - x0) / 0.06, (x1 - x) / 0.06);   // tucked in at both ends
      return t * Math.max(0, fade);
    };
    const prof = [[-0.14, 0.035], [-0.04, 0.075], [0, 0.06], [1, 0.012]];   // [dy (1 = the ragged top), dz]
    const base = P.length / 3, R = prof.length;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, t = top(x);
      for (const [dy, dz] of prof) {
        const yy = dy === 1 ? y + t : y + dy, up = dy === 1 ? 0.2 : dy < -0.1 ? -0.3 : 0.45;
        const nn = nm([0, up, 1]);
        vtx(x, yy, z + dz, ...nn);
      }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < R; j++) {
      const a = base + i * R + j, b = a + R, c = a + 1, d = b + 1;
      I.push(a, b, c, b, d, c);
    }
    mossRanges.push([base, P.length / 3]);
  };
  const mossRanges = [], rootRanges = [];
  // ---- p2r5 A#1: moss strands / a root crossing each set-back (critic p2r4: the tear read as a clean cut). 1-3 thin
  // strands creep out from under the torn mat, lie across the crumbled stone top, roll over the arris and hang
  // 0.1-0.7 down the face; one in two set-backs also gets a thicker, darker root. Own hash stream.
  {
    let si = 0;
    const HS = () => hash(seed * 6.11 + (si++) * 0.533 + 0.4, o.x0 * 0.37 + o.yTop * 2.9 + 31.7);
    const Z1 = o.z1 + tc.dz, yT = lay.yTop;
    const front = pts.filter((p) => p.edge === 'F');
    const capZ = (x) => { let b = front[0]; for (const p of front) if (Math.abs(p.x - x) < Math.abs(b.x - x)) b = p; return b.z; };
    const stoneY = (x, z) => {   // the crumbled stone top (rockGeometry's set-back drop / tilt) at (x, z)
      const m = cf.setMask(x), cr = cf.crumble(x);
      return yT - m * Math.max(0.04, 0.1 + cr.drop + cr.side) - m * cr.tilt * THREE.MathUtils.clamp((z - (Z1 - 0.7)) / 0.7, 0, 1);
    };
    const strand = (x, L, w0, dark) => {
      const zc = capZ(x), b0 = P.length / 3;
      const path = [];
      let xx = x;
      const dx = (HS() - 0.5) * 0.12;
      path.push([xx, yTop - 0.05, zc - 0.07]);
      for (const t of [0.2, 0.55, 0.85]) {
        const z = THREE.MathUtils.lerp(zc + 0.02, Z1 - 0.06, t);
        xx += dx * 0.4 + (HS() - 0.5) * 0.03;
        path.push([xx, stoneY(xx, z) + 0.014, z]);
      }
      const ye = stoneY(xx, Z1);
      path.push([xx + dx * 0.3, ye - 0.03, Z1 + 0.05]);
      const n = low ? 2 : Math.max(2, Math.round(L / 0.12));
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        path.push([xx + dx * (0.3 + t) + Math.sin(t * 5 + x * 7) * 0.02, ye - 0.08 - L * t, Z1 + 0.09 + 0.02 * t]);
      }
      const cols = path.map((q, i) => {
        const hw = w0 * 0.5 * (1 - 0.75 * Math.pow(i / (path.length - 1), 1.5));
        const onFace = i >= 4;
        const nn = onFace ? [0, 0.1, 1] : nm([0, 0.42, 0.9]);
        return [{ p: { x: q[0] - hw, y: q[1], z: q[2] }, n: nn }, { p: { x: q[0] + hw, y: q[1], z: q[2] }, n: nn }];
      });
      const tip = path[path.length - 1];
      cols[cols.length - 1] = [{ p: { x: tip[0], y: tip[1] - 0.02, z: tip[2] }, n: [0, 0.1, 1] }];
      ribbonTip(cols, 2);
      (dark ? rootRanges : mossRanges).push([b0, P.length / 3]);
    };
    for (const q of cf.feats) {
      if (!q.set) continue;
      const nS = 1 + Math.floor(HS() * 2.6);
      for (let k = 0; k < nS; k++) {
        const x = q.c + (HS() - 0.5) * 1.5 * q.hw;
        strand(x, 0.1 + Math.pow(HS(), 1.5) * (k === 0 ? 0.6 : 0.3), 0.035 + HS() * 0.04, false);
      }
      if (HS() < 0.5) strand(q.c + (HS() - 0.5) * q.hw, 0.3 + HS() * 0.6, 0.07 + HS() * 0.04, true);
    }
  }
  for (const c of collars) {
    if (c.kind === 'wall') {
      const sd = c.side, xw = c.xw, hmax = Math.min(0.6, 0.2 + 0.3 * c.h);
      for (let z = o.z0 + 0.2 + HC() * 0.2; z < ZF - 0.05; z += 0.2 + HC() * 0.28) {
        const front = smooth01(-0.2, 1.1, z);
        tuft(xw - sd * (0.05 + HC() * 0.22), yTop, z, hmax * (1 - 0.6 * front) * (0.6 + 0.5 * HC()), 0.12, sd);
      }
      // the collar wraps the wall's foot: from the cap's end across ~0.9 of the wall face (a 2-wide column is
      // collared from both sides)
      // round 3b: a short corner cushion (≤ 0.45 onto the wall face, darker, rounded lobes) — the first version ran
      // ~0.9 across the face and read as a green serrated ribbon pasted over the column foot
      const zf = Math.max(ZF - 0.08, o.z1 + 0.16);
      const xa = xw - sd * 0.1, xb = xw + sd * Math.min(0.45, 0.2 + 0.12 * c.h);
      band(Math.min(xa, xb), Math.max(xa, xb), yTop, zf, Math.min(0.26, 0.1 + 0.06 * c.h));
    } else if (c.kind === 'base') {
      for (let x = c.x0 - 0.02 + HC() * 0.12; x < c.x1 + 0.02; x += 0.16 + HC() * 0.26) {
        if (HC() < 0.35) continue;
        tuft(x, yTop, c.z1 + 0.1 + HC() * 0.1, 0.08 + HC() * 0.16, 0.07);
      }
      for (const [xe, sd] of [[c.x0, -1], [c.x1, 1]]) {
        for (let z = c.z0 + 0.05 + HC() * 0.1; z < c.z1 + 0.12; z += 0.18 + HC() * 0.22) {
          tuft(xe + sd * (0.04 + HC() * 0.12), yTop, z, (0.14 + 0.28 * HC()) * (1 - 0.5 * smooth01(-0.3, 0.6, z)), 0.07, -sd);
        }
      }
      // broken foot cushion: 1-3 short pieces along the block's front foot, never one continuous strip
      for (let x = c.x0 - 0.04 + HC() * 0.3; x < c.x1 - 0.1;) {
        const len = 0.25 + HC() * 0.45, xe = Math.min(c.x1 + 0.04, x + len);
        if (HC() < 0.7) band(x, xe, yTop + 0.1, c.z1 + 0.17, 0.12 + HC() * 0.1);
        x = xe + 0.2 + HC() * 0.5;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  colorizeGrass(g, yTop);
  {
    const col = g.attributes.color, pos = g.attributes.position, t = new THREE.Color();
    const cMid = C(PALETTE.grassMid), cDeep = C(PALETTE.grassDeep), cTip = C(PALETTE.grassTip), cOl = C(0x5e6a34);
    // lip roll: dashes of darker, damp moss so its upper roll never reads as one lit line (p2r4 A#1)
    if (sideRange) {
      const [a, b, R] = sideRange;
      for (let i = a; i < b; i++) {
        const j = (i - a) % R;
        if (j < 1 || j > 4) continue;
        const k = 0.62 + 0.55 * smooth01(0.3, 0.75, vnoise(pos.getX(i) * 1.9 + pos.getZ(i) * 1.3 + seed, 5.7));
        col.setXYZ(i, col.getX(i) * k, col.getY(i) * k, col.getZ(i) * k);
      }
    }
    // lip clumps: dark roots → olive / sun-bleached tips (they were the turf-top colour: ghosts against the plate)
    for (const [a, b] of bladeRanges) for (let i = a; i < b; i++) {
      const hy = THREE.MathUtils.clamp((pos.getY(i) - yTop + 0.02) / 0.4, 0, 1), v = vnoise(pos.getX(i) * 3.1, pos.getZ(i) * 2.3 + 1.7);
      t.copy(cDeep).multiplyScalar(0.8).lerp(v > 0.55 ? cOl : cMid, Math.min(1, hy * 2.2)).lerp(cTip, Math.min(1, Math.max(0, hy - 0.3) * 1.6) * 0.8);
      col.setXYZ(i, t.r, t.g, t.b);
    }
  }
  if (rootRanges.length) {   // set-back roots: dark, barely-green (the grass look only keeps the value)
    const col = g.attributes.color, pos = g.attributes.position;
    for (const [a, b] of rootRanges) for (let i = a; i < b; i++) {
      const k = 0.1 + 0.06 * vnoise(pos.getX(i) * 6.1, pos.getY(i) * 5.3);
      col.setXYZ(i, k * 1.1, k, k * 0.8);
    }
  }
  if (mossRanges.length) {   // collar bands: cap-edge moss (mid → deep, patchy), darker at the foot
    const col = g.attributes.color, pos = g.attributes.position, cMid = C(PALETTE.grassMid), cDeep = C(PALETTE.grassDeep), t = new THREE.Color();
    for (const [a, b] of mossRanges) for (let i = a; i < b; i++) {
      const y = pos.getY(i);
      t.copy(cMid).lerp(cDeep, THREE.MathUtils.clamp(0.55 + (yTop - y) * 1.5, 0.45, 0.95));
      t.multiplyScalar(0.55 + 0.4 * vnoise(pos.getX(i) * 2.1 + pos.getZ(i), y * 3.1 + 1.3));
      col.setXYZ(i, t.r, t.g, t.b);
    }
  }
  g.setAttribute('topDist', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1));
  return g;
}

/**
 * p2r5 A#2 (critic p2r4: uncapped stair / pillar tops = pale grey lids over a green band): a thin, irregular MOSS PAD
 * on the top of a capless carved block — never the whole top: a ragged margin of the dark, chipped stone shows around
 * it (widest on the ends, a bite here and there), and on the front a few lobes creep over the arris toward the painted
 * moss band below. Grass material (same attributes as the cap), merged with the chunk's segment: +0 draw calls.
 */
function padGeometry(o) {
  const low = shaderQuality.low;
  const seed = o.seed ?? 0;
  const lay = courseLayout(o);
  const tc = lay.courses[lay.courses.length - 1];
  const X0 = o.x0 - tc.dxL, X1 = o.x1 + tc.dxR, Z0 = o.z0, Z1 = o.z1 + tc.dz;
  const yP = o.yTop + 0.03;
  let pi = 0;
  const HP = () => hash(seed * 8.31 + (pi++) * 0.719 + 0.6, o.x0 * 0.29 + o.yTop * 1.7 + 41.3);
  // margin (inset of the moss edge from the stone edge) around the rounded-rect outline, by side
  const bites = [];
  for (let i = 0, nb = 1 + (HP() < 0.5 ? 1 : 0); i < nb; i++) bites.push({ s: HP(), w: 0.035 + HP() * 0.05, d: 0.2 + HP() * 0.25 });
  const over = [];
  for (let i = 0, no = 1 + Math.floor(HP() * 2); i < no; i++) over.push({ x: X0 + 0.2 + HP() * (X1 - X0 - 0.4), w: 0.12 + HP() * 0.18 });
  const rc = 0.32, P = [], N = [], I = [];   // (corner radius ≥ the largest inset: an arc inset past its radius flips)
  // critic p3r1 A#5 (x127: the pad sat in an even pale-stone rim, "a doormat in a tray"): along one broad run of the
  // front (45-75 % of it, ramped ends) the pad reaches the arris and rolls over it, so the rim is broken on the side
  // the camera sees; the margin elsewhere is kept
  const fLo = X0 + rc + 0.08, fHi = X1 - rc - 0.08, fSpan = Math.max(0, fHi - fLo);
  const fLen = fSpan * (0.45 + HP() * 0.3), fa = fLo + HP() * (fSpan - fLen), fb = fa + fLen;
  const reachF = (x) => fSpan < 0.3 ? 0 : smooth01(0, 0.22, Math.min(x - fa, fb - x));
  const outline = [];
  const walk = (ax, az, bx, bz, nx, nz, side) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / (low ? 0.14 : 0.07)));
    for (let i = 0; i < n; i++) { const t = i / n; outline.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, nx, nz, side }); }
  };
  // front → right → back → left, corners as short arcs
  walk(X0 + rc, Z1, X1 - rc, Z1, 0, 1, 'F');
  for (let i = 0; i < 5; i++) { const a = Math.PI / 2 - (Math.PI / 2) * (i / 5); outline.push({ x: X1 - rc + Math.cos(a) * rc, z: Z1 - rc + Math.sin(a) * rc, nx: Math.cos(a), nz: Math.sin(a), side: 'C' }); }
  walk(X1, Z1 - rc, X1, Z0 + rc, 1, 0, 'R');
  for (let i = 0; i < 5; i++) { const a = -(Math.PI / 2) * (i / 5); outline.push({ x: X1 - rc + Math.cos(a) * rc, z: Z0 + rc + Math.sin(a) * rc, nx: Math.cos(a), nz: Math.sin(a), side: 'C' }); }
  walk(X1 - rc, Z0, X0 + rc, Z0, 0, -1, 'B');
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 - (Math.PI / 2) * (i / 5); outline.push({ x: X0 + rc + Math.cos(a) * rc, z: Z0 + rc + Math.sin(a) * rc, nx: Math.cos(a), nz: Math.sin(a), side: 'C' }); }
  walk(X0, Z0 + rc, X0, Z1 - rc, -1, 0, 'L');
  for (let i = 0; i < 5; i++) { const a = Math.PI - (Math.PI / 2) * (i / 5); outline.push({ x: X0 + rc + Math.cos(a) * rc, z: Z1 - rc + Math.sin(a) * rc, nx: Math.cos(a), nz: Math.sin(a), side: 'C' }); }
  const n = outline.length;
  const perim = 2 * (X1 - X0 + Z1 - Z0);
  const ring = outline.map((q, i) => {
    const s = i / n;
    // continuous along the outline (side levels blended by the outline normal, noise by perimeter position)
    const wF = Math.max(0, q.nz) ** 2, wB = Math.max(0, -q.nz) ** 2, wS = q.nx * q.nx, ws = wF + wB + wS;
    const nv = vnoise(s * perim * 3.2 + seed * 1.7, 1.3);
    let m = ((0.07 + 0.2 * nv) * wF + (0.05 + 0.1 * nv) * wB + (0.1 + 0.22 * nv) * wS) / ws;
    m += 0.05 * (vnoise(s * perim * 9 + seed, 8.8) - 0.5);
    for (const b of bites) { const d = Math.abs(((s - b.s + 1.5) % 1) - 0.5); m += b.d * bumpFn(d / b.w); }
    let ov = 0;
    if (q.side === 'F') { for (const v of over) ov = Math.max(ov, bumpFn((q.x - v.x) / v.w)); ov = Math.max(ov, reachF(q.x)); }
    m = Math.min(m, 0.3 * Math.min(X1 - X0, Z1 - Z0), rc - 0.02);   // (never across the pad: the outline stays star-shaped)
    m = THREE.MathUtils.lerp(m, -0.015, ov);
    return { x: q.x - q.nx * m, z: q.z - q.nz * m, nx: q.nx, nz: q.nz, ov };
  });
  // top: concentric rings toward the centroid (a low moss cushion, 0.03 dome) whose normals wander in patches, so it
  // shades as clumped moss rather than a flat lit plate; the tilted normals (n.y ≈ 0.55-0.95) also pull up to ~60 % of
  // the grass look's darker skirt moss into the pad (gUp < 1 — it must never read as a lime splat next to the hero)
  let cx = 0, cz = 0;
  for (const q of ring) { cx += q.x; cz += q.z; }
  cx /= n; cz /= n;
  const RINGS = low ? [1, 0.5] : [1, 0.68, 0.36];
  for (const sc of RINGS) {
    for (const q of ring) {
      const x = cx + (q.x - cx) * sc, z = cz + (q.z - cz) * sc;
      P.push(x, yP + 0.03 * (1 - sc * sc), z);
      const tx = (vnoise(x * 5.3 + seed, z * 5.3) - 0.5) * 1.7 + q.nx * sc * 0.6, tz = (vnoise(x * 5.3 + 7.7, z * 5.3 + seed) - 0.5) * 1.7 + q.nz * sc * 0.6;
      const l = Math.hypot(tx, 1, tz);
      N.push(tx / l, 1 / l, tz / l);
    }
  }
  P.push(cx, yP + 0.03, cz); N.push(0, 1, 0);
  const ctr = RINGS.length * n;
  let area = 0;
  for (let i = 0; i < n; i++) { const p0 = ring[i], p1 = ring[(i + 1) % n]; area += p0.x * p1.z - p1.x * p0.z; }
  const tri = (a0, b0, c0) => (area < 0 ? I.push(a0, b0, c0) : I.push(a0, c0, b0));   // top must face +y
  for (let r = 0; r + 1 < RINGS.length; r++) for (let i = 0; i < n; i++) {
    const i2 = (i + 1) % n, a0 = r * n + i, a1 = r * n + i2, b0 = (r + 1) * n + i, b1 = (r + 1) * n + i2;
    tri(a0, a1, b0); tri(a1, b1, b0);
  }
  for (let i = 0; i < n; i++) tri((RINGS.length - 1) * n + i, (RINGS.length - 1) * n + (i + 1) % n, ctr);
  const topCount = I.length;
  // rounded edge: two rings stepping out and down (further down where a lobe creeps over the front arris)
  const base = P.length / 3;
  for (const q of ring) {
    const d2 = 0.035 + q.ov * (0.06 + 0.08 * vnoise(q.x * 3.7 + seed, 3.3));   // a lumpy roll, not a ruled hem
    for (const [out, dy, ny] of [[0.025, 0.012, 0.75], [0.04 + q.ov * 0.03, d2, 0.3]]) {
      P.push(q.x + q.nx * out, yP - dy, q.z + q.nz * out);
      const l = Math.hypot(q.nx, ny, q.nz);
      N.push(q.nx / l, ny / l, q.nz / l);
    }
  }
  const R = 2;
  for (let i = 0; i < n; i++) {
    const i2 = (i + 1) % n;
    const t0 = i, t1 = i2, a0 = base + i * R, a1 = base + i2 * R;
    // top ring → ring 1 → ring 2 (outward faces; winding checked below)
    I.push(t0, a0, t1, t1, a0, a1, a0, a0 + 1, a1, a1, a0 + 1, a1 + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  // winding: the first front skirt triangle must face its outline normal
  {
    const idx = g.index.array, pa = g.attributes.position.array, k = topCount;
    const v = (j) => new THREE.Vector3(pa[idx[j] * 3], pa[idx[j] * 3 + 1], pa[idx[j] * 3 + 2]);
    const A = v(k), B = v(k + 1), C = v(k + 2);
    const nn = new THREE.Vector3().subVectors(B, A).cross(new THREE.Vector3().subVectors(C, A));
    if (nn.x * ring[0].nx + nn.z * ring[0].nz < 0) {
      const arr = Array.from(idx);
      for (let q = topCount; q < arr.length; q += 3) { const t = arr[q + 1]; arr[q + 1] = arr[q + 2]; arr[q + 2] = t; }
      g.setIndex(arr);
    }
  }
  colorizeGrass(g, yP);
  // the pad's skirt: dark, damp moss (it shades as the cap skirt from its vertex value)
  const col = g.attributes.color;
  for (let i = base; i < P.length / 3; i++) col.setXYZ(i, col.getX(i) * 0.7, col.getY(i) * 0.7, col.getZ(i) * 0.7);
  // pass 3 B#1 (artist B, look only): topDist marks the pad for the ground look's grass shader (the cap / collars /
  // strands carry 0): -1 on the outer ring and the skirt → -2 at the centre (-(1 + inset)), so the shader can matte it
  // into the olive moss ramp with a litter / grit margin
  const tdA = new Float32Array(g.attributes.position.count).fill(-1);
  for (let r = 0; r < RINGS.length; r++) for (let i = 0; i < n; i++) tdA[r * n + i] = -(2 - RINGS[r]);
  tdA[ctr] = -2;
  g.setAttribute('topDist', new THREE.BufferAttribute(tdA, 1));
  return g;
}

function colorizeGrass(g, yTop) {
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const cTop = C(PALETTE.grassTop), cMid = C(PALETTE.grassMid), cDeep = C(PALETTE.grassDeep), cTip = C(PALETTE.grassTip);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), x = pos.getX(i), z = pos.getZ(i);
    const dy = yTop - y; // 0 on top
    if (dy < 0.06) {
      tmp.copy(cTop).lerp(cTip, THREE.MathUtils.clamp((vnoise(x * 0.6, z * 0.6) - 0.35) * 0.9, 0, 0.45));
    } else {
      const t = THREE.MathUtils.clamp(dy / 0.55, 0, 1);
      tmp.copy(cMid).lerp(cDeep, t);
      // pass 2: patchy edge (sunlit cushions / dark wet patches along the lip), never one uniform band
      tmp.multiplyScalar(0.62 + 0.55 * vnoise(x * 1.3 + z * 0.9, y * 0.8 + 3.3));
    }
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

/**
 * Raw geometries of a terrain chunk (world space), for callers that merge many chunks into a few draw calls
 * (see game/levelBuilder.js). Both carry the same attribute set (position, normal, color, topDist).
 * @returns {{rock:THREE.BufferGeometry, grass:THREE.BufferGeometry|null}}
 */
export function groundChunkGeometries(o) {
  // (early-b3, critic early-c1: "a pale sliver line separates the upper grass block from the lower masonry block") a
  // level chunk whose top is covered by the chunk above (ends, no cap) reaches 0.1 up INTO it: its top arris and the
  // upper chunk's soffit bevel no longer open a lit gap between the two
  const rock = stripUv(rockGeometry(o.ends && o.cap === false ? { ...o, yTop: o.yTop + 0.1 } : o));
  rock.clearGroups();
  const me = { o, grass: null, collars: [], pads: [] };
  const dirty = linkCollars(me);
  if (o.cap !== false) me.grass = grassGeometry(o, me.collars);
  else if (o.pad !== false && !o.ends) {
    // p2r5 A#2: a capless carved block gets a thin moss pad on its top. It is grass-material geometry, but callers
    // only keep `rock` for capless blocks (levelBuilder's '%' pass), so the pad rides along in the nearest capped
    // chunk built in the same pass (its grass is not merged yet — same trick as the junction collars); with no such
    // chunk it is returned as this chunk's grass.
    const pad = padGeometry(o);
    const cx = (o.x0 + o.x1) / 2;
    let host = null;
    for (const e of _built) if (e !== me && e.grass && (!host || Math.abs((e.o.x0 + e.o.x1) / 2 - cx) < Math.abs((host.o.x0 + host.o.x1) / 2 - cx))) host = e;
    if (host) { host.pads.push(pad); dirty.add(host); } else me.grass = pad;
  }
  for (const e of dirty) {        // an earlier chunk's cap gains a collar / pad: rebuild it in place (not merged yet)
    let ng = grassGeometry(e.o, e.collars);
    if (e.pads.length) { const m = mergeGeometries([ng, ...e.pads], false); ng.dispose(); ng = m; }
    e.grass.copy(ng);
    ng.dispose();
  }
  return { rock, grass: me.grass };
}

// Junction bookkeeping (critic p2r2 #3). The level builds all its chunks in one synchronous pass (walls / columns
// before the lower ground beside them — the rect decomposition runs top-down — and carved '%' blocks after the
// ground), so a chunk can find its neighbours among the ones built earlier in the same pass; the list is dropped on
// the next microtask. Collars are cosmetic grass (no collision); the API is unchanged.
const _built = [];
let _builtFlush = false;
function linkCollars(me) {
  if (!_builtFlush) { _builtFlush = true; queueMicrotask(() => { _built.length = 0; _builtFlush = false; }); }
  const dirty = new Set();
  const link = (lo, hi) => {   // lo: capped chunk, hi: the stone rising from / standing on its cap
    const a = lo.o, b = hi.o;
    if (a.cap === false || b.z1 < a.z0 || b.z0 > a.z1) return false;
    const spans = b.yTop > a.yTop + 0.5 && b.yBottom < a.yTop - 0.01;
    if (spans && Math.abs(a.x1 - b.x0) < 0.06) lo.collars.push({ kind: 'wall', side: 1, xw: a.x1, h: b.yTop - a.yTop });
    else if (spans && Math.abs(a.x0 - b.x1) < 0.06) lo.collars.push({ kind: 'wall', side: -1, xw: a.x0, h: b.yTop - a.yTop });
    else if (Math.abs(b.yBottom - a.yTop) < 0.06 && b.x0 < a.x1 - 0.1 && b.x1 > a.x0 + 0.1) {
      lo.collars.push({ kind: 'base', x0: Math.max(a.x0, b.x0), x1: Math.min(a.x1, b.x1), z0: b.z0, z1: b.z1 });
    } else return false;
    return true;
  };
  for (const e of _built) {
    if (e.o.cap !== false && link(e, me) && e.grass) dirty.add(e);
    if (me.o.cap !== false) link(me, e);
  }
  _built.push(me);
  return dirty;
}
function stripUv(g) { if (g.attributes.uv) g.deleteAttribute('uv'); return g; }

/**
 * Build a solid grassy terrain chunk.
 * @returns {THREE.Group} with children rock + grass meshes; userData.bounds = {x0,x1,yTop,yBottom}
 */
export function buildGroundChunk(o) {
  const { rock, grass } = terrainMaterials();
  const grp = new THREE.Group();
  const rm = new THREE.Mesh(rockGeometry(o), rock);
  rm.receiveShadow = true; rm.castShadow = true;
  grp.add(rm);
  if (o.cap !== false) {
    const gm = new THREE.Mesh(grassGeometry(o), grass);
    gm.receiveShadow = true; gm.castShadow = true;
    grp.add(gm);
  } else if (o.pad !== false && !o.ends) {
    const gm = new THREE.Mesh(padGeometry(o), grass);
    gm.receiveShadow = true;
    grp.add(gm);
  }
  grp.userData.bounds = { x0: o.x0, x1: o.x1, yTop: o.yTop, yBottom: o.yBottom };
  return grp;
}
