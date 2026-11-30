// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/kitLook.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT — the shared gameplay kit, restyled from the environment side (early-b1 art pass; critic early-c0 #11, #12,
// #13, #17: "shared cheap-looking pieces appear in almost every level — neon glyph-sign arrows, rope bridges drawn as
// thin orange wire in the coin hue, a plastic goal totem with a lime-green plinth, orange '?'-style relic boxes").
// Pure presentation: nothing here touches a tile, a hitbox, an entity's state or its timing. The entities and the
// level builder keep building what they build; the environment then finds those pieces in the scene (by the tags and
// shapes noted below) and swaps geometry / materials in place, idempotently, during its first adopt passes:
//   • ROPE BRIDGES ('=' tiles): one merged, hand-built bridge per x-segment — dark adzed planks with gaps and a little
//     jitter on two stringers, round posts every 3 tiles, hemp rails that SAG between the posts (a catenary per bay, the
//     front one at knee height as before), hangers, and an ink hull baked into the same mesh (inverted, one draw). The
//     kit's per-tile instanced segments are hidden (their template geometry is marked before the builder clones it).
//   • GLYPH SIGNS: the unlit neon arrow becomes a jade inlay set in a carved groove (one merged mesh, unlit, pulsing on
//     its emissive only — no more scale pulse); the tablet is a step darker (propGrade 'tablet').
//   • MOVING PLATFORMS: the cyan LED rune strips become dim jade inlay (≤ 0.4).
//   • RELIC BLOCKS: a carved sandstone reliquary — bronze-brown frame (no longer the coins' orange), gold only on the
//     corner studs, the jade gem keeps its glow.
//   • THE GOAL SUN TOTEM: stacked limestone drums with carved glyph bands and one gold inlay ring on a stepped masonry
//     plinth with olive moss pads (no flat lime cap) — the checkpoint totem's stone language; the sun, banner, halo,
//     shaft and ring are kept. Per level: 1-3 wet cool stone, 1-4 gilded.
// Draw calls: bridges ≤ the kit's (one per x-segment), signs / relics / totem unchanged.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toonMaterial, shaderQuality } from '../materials.js';
import { PALETTE } from '../../art/palette.js';
import { NOISE_GLSL } from './envCommon.js';
import { hasAsset, cloneAsset } from '../../art/assets.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const h2 = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };

/** Non-indexed copy of `geo` placed by p / r / s, painted `hex` × k, with a weathering flag (aStone). */
export function part(geo, hex, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], k = 1, stone = 0 } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  for (const key of Object.keys(g.attributes)) if (key !== 'position' && key !== 'normal') g.deleteAttribute(key);
  g.applyMatrix4(_m.compose(_v.set(...p), _q.setFromEuler(_e.set(...r)), _s.set(...s)));
  if (!g.attributes.normal) g.computeVertexNormals();
  const n = g.attributes.position.count, col = new Float32Array(n * 3), st = new Float32Array(n);
  _c.set(hex).multiplyScalar(k);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; st[i] = stone; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aStone', new THREE.BufferAttribute(st, 1));
  return g;
}

/**
 * Inverted-hull ink outline baked into the geometry itself (no extra draw): a copy pushed out along the smoothed
 * normals, winding reversed (only its far side renders, behind the object), painted ink, flagged aStone = -1.
 */
export function withInk(geo, thickness = 0.016, ink = 0x1e140c) {
  const pos = geo.attributes.position, nrm = geo.attributes.normal, n = pos.count;
  // smoothed normals: average the normals of coincident positions (hard-edged boxes keep a closed hull)
  const key = (i) => `${Math.round(pos.getX(i) * 500)},${Math.round(pos.getY(i) * 500)},${Math.round(pos.getZ(i) * 500)}`;
  const acc = new Map();
  for (let i = 0; i < n; i++) {
    const k = key(i); let a = acc.get(k); if (!a) acc.set(k, (a = new THREE.Vector3()));
    a.x += nrm.getX(i); a.y += nrm.getY(i); a.z += nrm.getZ(i);
  }
  for (const a of acc.values()) a.normalize();
  const hp = new Float32Array(n * 3), hn = new Float32Array(n * 3), hc = new Float32Array(n * 3), hs = new Float32Array(n).fill(-1);
  _c.set(ink);
  for (let t = 0; t < n; t += 3) {
    for (let j = 0; j < 3; j++) {
      const i = t + j, o = t + (j === 0 ? 0 : 3 - j);      // reversed winding
      const a = acc.get(key(i));
      hp[o * 3] = pos.getX(i) + a.x * thickness; hp[o * 3 + 1] = pos.getY(i) + a.y * thickness; hp[o * 3 + 2] = pos.getZ(i) + a.z * thickness;
      hn[o * 3] = -a.x; hn[o * 3 + 1] = -a.y; hn[o * 3 + 2] = -a.z;
      hc[o * 3] = _c.r; hc[o * 3 + 1] = _c.g; hc[o * 3 + 2] = _c.b;
    }
  }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.BufferAttribute(hp, 3));
  hull.setAttribute('normal', new THREE.BufferAttribute(hn, 3));
  hull.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  hull.setAttribute('aStone', new THREE.BufferAttribute(hs, 1));
  const out = mergeGeometries([geo, hull], false);
  hull.dispose(); geo.dispose();
  return out;
}

/**
 * The kit stone / wood material: vertex colours + object-space weathering where aStone = 1 (mottling, damp stains,
 * pitting, lichen, rain runs, grime toward the foot, cool under-sides — the checkpoint totem's stone), the ink hull
 * (aStone < 0) flat and unlit-dark, spec only where aStone = 2 (gold).
 */
let _kitMat = null;
export function kitMaterial() {
  if (_kitMat) return _kitMat;
  const m = toonMaterial({ vertexColors: true, rim: 0.35, spec: 0.35, softSpec: true, sheen: 0.1 });
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aStone; varying float vKSt; varying vec3 vKP; varying vec3 vKN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvKSt = aStone; vKP = position; vKN = objectNormal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vKSt; varying vec3 vKP; varying vec3 vKN;' + NOISE_GLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
if (vKSt > 0.5 && vKSt < 1.5) {
  vec3 q = vKP;
  vec2 u = abs(vKN.y) > 0.6 ? q.xz : (abs(vKN.x) > 0.6 ? q.zy : q.xy);
  float n = evn(u * 4.3 + 3.1) * 0.55 + evn(u * 11.0 + 7.7) * 0.3 + evn(u * 29.0) * 0.15;
  vec3 c = diffuseColor.rgb * (0.72 + 0.5 * n);
  c *= mix(1.0, 0.82, smoothstep(0.5, 0.85, evn(u * 1.3 + vec2(5.0, q.y * 0.6))));
  c *= 1.0 - smoothstep(0.8, 0.92, evn(u * 41.0 + 1.3)) * 0.3;
  float li = smoothstep(0.72, 0.8, evn(u * 6.5 + 11.0)) * step(-0.3, vKN.y);
  c = mix(c, vec3(0.6, 0.62, 0.5), li * 0.18);
  c = mix(c, c * vec3(0.8, 0.86, 0.7), smoothstep(0.5, 0.75, evn(vec2(u.x * 9.0, q.y * 1.3))) * 0.4);
  c *= mix(0.72, 1.0, smoothstep(0.1, 1.2, q.y));
  c *= mix(vec3(1.0), vec3(0.78, 0.84, 0.86), smoothstep(0.1, -0.7, vKN.y));
  diffuseColor.rgb = c;
}
if (vKSt < -0.5) diffuseColor.rgb = vec3(0.012, 0.008, 0.005);`);
    if (sh.fragmentShader.includes('uSpec * uGloss')) {
      sh.fragmentShader = sh.fragmentShader
        .replace('* uSpec * uGloss;', '* uSpec * uGloss * step(1.5, vKSt);')
        .replace('outgoingLight += uRimColor', 'if (vKSt > -0.5) outgoingLight += uRimColor')
        .replace('outgoingLight += uSheenColor', 'if (vKSt > -0.5) outgoingLight += uSheenColor');
    }
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'if (vKSt < -0.5) outgoingLight = vec3(0.012, 0.008, 0.005);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => `kitlook-v1${shaderQuality.low ? '-lite' : ''}`;
  return (_kitMat = m);
}

// ------------------------------------------------------------------------------------------------ rope bridges
const WOOD = { plank: 0x5a3b22, plank2: 0x4e321d, stringer: 0x3a2716, post: 0x4a3020, rope: 0x7a5230, ropeDk: 0x5c3d24 };
const TILE_SEG = 24;   // x-segment width (the level builder's dressing segments: culled the same way)

/** A tube along points (a rope), `rad` thick, 5 sides. */
function rope(points, rad, hex) {
  const curve = new THREE.CatmullRomCurve3(points);
  return part(new THREE.TubeGeometry(curve, Math.max(2, points.length * 2), rad, 5, false), hex);
}

/** (early-b6) A tube along points whose radius follows rad(t) (t 0 … 1 along it), 5 sides. */
function taperRope(points, rad, hex) {
  const curve = new THREE.CatmullRomCurve3(points), n = Math.max(2, points.length * 2), S = 5;
  const fr = curve.computeFrenetFrames(n, false), P = new THREE.Vector3(), pos = [];
  const ring = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, r = rad(t);
    curve.getPointAt(t, P);
    const row = [];
    for (let k = 0; k < S; k++) {
      const a = (k / S) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), N = fr.normals[i], B = fr.binormals[i];
      row.push([P.x + r * (c * N.x + sn * B.x), P.y + r * (c * N.y + sn * B.y), P.z + r * (c * N.z + sn * B.z)]);
    }
    ring.push(row);
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < S; k++) {
    const a = ring[i][k], b2 = ring[i][(k + 1) % S], c = ring[i + 1][(k + 1) % S], d = ring[i + 1][k];
    pos.push(...a, ...c, ...d, ...a, ...b2, ...c);   // (outward-facing: the ring turns N → B, counter-clockwise about T)
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return part(g, hex);
}

/** (early-b6) A lanceolate leaf blade at p: base at p, its midrib along angle `ang` (in the xy plane), L long, W wide,
 *  folded up along the midrib; two halves of two tones (lit #4f8f2e on the upper side, shade #2f5f22 under it). */
function leafBlade(L, W, p, ang, sd, k = 1) {
  const out = [], n = 6, c = Math.cos(ang), s = Math.sin(ang);
  const at = (u, v, z) => [p[0] + c * u - s * v, p[1] + s * u + c * v, p[2] + z];
  for (const side of [1, -1]) {
    const pos = [];
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const w = (u) => W * 0.5 * Math.sin(Math.PI * Math.min(1, u * 1.08) ** 0.85) * (1 - 0.25 * u);   // (round shoulder, pointed tip)
      const r0 = at(L * u0, 0, 0.025), r1 = at(L * u1, 0, 0.025), e0 = at(L * u0, side * w(u0), 0), e1 = at(L * u1, side * w(u1), 0);
      if (side > 0) pos.push(...r0, ...r1, ...e1, ...r0, ...e1, ...e0); else pos.push(...r0, ...e1, ...r1, ...r0, ...e0, ...e1);   // (both halves face +z)
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    // the half facing up is the lit one (whichever way the blade points)
    const upper = side * (sd > 0 ? 1 : -1) > 0;
    out.push(part(g, upper ? 0x4f8f2e : 0x2f5f22, { k }));
  }
  return out;
}

/** The bridge over one span of '=' tiles [x0 … x1] (tile columns) on row ty (deck top at ty + 1). */
function bridgeSpan(x0, x1, ty, seed) {
  const parts = [];
  const X0 = x0, X1 = x1 + 1, Y = ty + 1, n = X1 - X0;
  // stringers (the planks rest on them) — slightly sagging logs
  for (const z of [-0.42, 0.42]) {
    const pts = [];
    for (let i = 0; i <= Math.max(2, n); i++) { const t = i / Math.max(2, n); pts.push(new THREE.Vector3(X0 + t * n, Y - 0.12 - 0.05 * Math.sin(Math.PI * t) * Math.min(1, n / 4), z)); }
    parts.push(rope(pts, 0.055, WOOD.stringer));
  }
  // planks: three per tile, gaps, a little yaw / height / length jitter, two wood tones
  for (let i = 0; i < n * 3; i++) {
    const hx = h2(seed + i, 3.1), hy = h2(seed + i, 7.7), hz = h2(seed + i, 1.3);
    const x = X0 + (i + 0.5) / 3, sag = 0.05 * Math.sin(Math.PI * (x - X0) / n) * Math.min(1, n / 4);
    const len = 1.12 + hz * 0.14;
    parts.push(part(new THREE.BoxGeometry(0.28, 0.07, len), hy < 0.3 ? WOOD.plank2 : WOOD.plank,
      { p: [x + (hx - 0.5) * 0.03, Y - 0.04 - sag - hy * 0.015, (hz - 0.5) * 0.08], r: [(hx - 0.5) * 0.03, (hy - 0.5) * 0.1, (hz - 0.5) * 0.04], k: 0.85 + hx * 0.3 }));
  }
  // posts every 3 tiles (and at both ends), the back ones up to the rail, the front ones to knee height
  const posts = [X0 + 0.12];
  for (let x = X0 + 3; x < X1 - 1.5; x += 3) posts.push(x);
  posts.push(X1 - 0.12);
  const backTop = Y + 0.92, frontTop = Y + 0.42;
  for (const px of posts) {
    parts.push(part(new THREE.CylinderGeometry(0.055, 0.07, backTop - Y + 0.35, 7), WOOD.post, { p: [px, (backTop + Y - 0.35) / 2, -0.56], r: [0, 0, (h2(px, 2) - 0.5) * 0.06] }));
    parts.push(part(new THREE.CylinderGeometry(0.05, 0.065, frontTop - Y + 0.3, 7), WOOD.post, { p: [px, (frontTop + Y - 0.3) / 2, 0.56], r: [0, 0, (h2(px, 5) - 0.5) * 0.06] }));
    parts.push(part(new THREE.TorusGeometry(0.075, 0.026, 4, 8), WOOD.ropeDk, { p: [px, backTop - 0.08, -0.56], r: [Math.PI / 2, 0, 0] }));
    parts.push(part(new THREE.TorusGeometry(0.07, 0.024, 4, 8), WOOD.ropeDk, { p: [px, frontTop - 0.06, 0.56], r: [Math.PI / 2, 0, 0] }));
  }
  // rails: a catenary per bay between posts (hemp), the hangers down to the plank ends
  const rail = (z, top, sagK, rad) => {
    for (let b = 0; b + 1 < posts.length; b++) {
      const a = posts[b], c = posts[b + 1], L = c - a, sag = sagK * Math.min(1.4, L / 3);
      const pts = [];
      for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(new THREE.Vector3(a + t * L, top - 0.1 - sag * 4 * t * (1 - t), z)); }
      parts.push(rope(pts, rad, WOOD.rope));
      for (let x = Math.ceil(a + 0.6); x < c - 0.4; x += 1) {
        const t = (x - a) / L, y = top - 0.1 - sag * 4 * t * (1 - t);
        parts.push(part(new THREE.CylinderGeometry(0.014, 0.014, y - Y + 0.02, 3), WOOD.ropeDk, { p: [x, (y + Y - 0.02) / 2, z] }));
      }
    }
  };
  rail(-0.56, backTop, 0.2, 0.034);
  rail(0.56, frontTop, 0.1, 0.03);
  return parts;
}

/** Mark the kit bridge template (before the level builder clones it) so its instanced copies can be found and hidden. */
function markKitBridge() {
  if (!hasAsset('rope_bridge_segment')) return;
  const t = cloneAsset('rope_bridge_segment');   // (shares the template's geometries)
  t.traverse((m) => {
    if (m.isMesh && !m.geometry.attributes.aKitBridge) m.geometry.setAttribute('aKitBridge', new THREE.BufferAttribute(new Float32Array(m.geometry.attributes.position.count), 1));
  });
}

/** Floating ruin blocks that hang from the canopy on roots, per level: [x0, x1 (tile range), bottom y, top y, seed]. */
const ROOT_HANGS = { '1-1': [[77, 80, 9, 11, 3.7]] };
function buildBridges(level) {
  const map = level.map, spans = [];
  for (let ty = 0; ty < map.h; ty++) {
    let x = 0;
    while (x < map.w) {
      if (!map.isOneWay(x, ty)) { x++; continue; }
      const x0 = x;
      while (x < map.w && map.isOneWay(x, ty)) x++;
      spans.push({ x0, x1: x - 1, ty });
    }
  }
  const bySeg = new Map();
  for (const s of spans) {
    const k = Math.floor((s.x0 + s.x1 + 1) / 2 / TILE_SEG);
    let b = bySeg.get(k); if (!b) bySeg.set(k, (b = []));
    b.push(...bridgeSpan(s.x0, s.x1, s.ty, s.x0 * 7.3 + s.ty));
  }
  // (early-b4, critic early-c3: "the masonry block at 1-1 x80 hangs with no support") a floating ruin block hangs from the
  // canopy: lianas out of the frame draped over it and an aerial root, merged into the rope bridge of the same x-segment
  // (kit material, no extra draw; skipped when that segment has no bridge)
  for (const [bx0, bx1, byBot, byTop, seed] of ROOT_HANGS[level.def?.id] ?? []) {
    const k = Math.floor((bx0 + bx1) / 2 / TILE_SEG), b = bySeg.get(k);
    if (!b) continue;
    // (early-b5, critic early-c4: "stiff straight dowels with bulb tips — they read as sticks") the block's top is at the
    // frame's top edge, so what ties it to the canopy is what hangs over it: two LIANAS come down out of the frame, drape
    // in slack loops across its front face (just proud of it) and under it, leafy along their lower run; and one short
    // aerial root curls under its belly. Merged into the bridge mesh (no extra draw)
    // (early-b6, critic early-close-c1: "each loop is two straight spans meeting in a hard V; the leaves are flat green
    // rectangles") each loop is a true CATENARY y = yLow + a·(cosh((x − xm)/a) − 1) — a round belly (radius a = 0.6 / 0.33)
    // whose sides steepen up out of the frame — sampled densest at the belly, 0.05 thick at its ends tapering to 0.035
    // under the block; the leaves are lanceolate blades (a pointed ellipse) folded on a midrib, a lit half #4f8f2e and a
    // shade half #2f5f22, 0.7-1.2× in size, rolled ±35°
    const loops = [[bx0 - 0.2, byBot - 1.6, 0.6, 1.56], [bx0 + 0.35, byBot - 0.8, 0.33, 1.62]];   // [xm, yLow, a, z] (clear of the coin row right of it)
    loops.forEach(([xm, yLow, a, zf], i) => {
      const yTop = byTop + 7, xEnd = a * Math.acosh(1 + (yTop - yLow) / a), pts = [], N = 40;
      for (let j = 0; j <= N; j++) {
        const t = j / N, sgn = t < 0.5 ? -1 : 1, v = Math.abs(2 * t - 1) ** 1.6;   // (densest at the belly)
        const dx = sgn * xEnd * v, y = yLow + a * (Math.cosh(dx / a) - 1);
        const up = Math.max(0, y - byTop + 1);                                      // (above the block: a slow sway, back into the canopy)
        pts.push(new THREE.Vector3(xm + dx + 0.18 * Math.sin(y * 0.9 + i * 2) * Math.min(1, up / 3), y, zf + 0.1 * (1 - v) - Math.min(1.2, up * 0.15)));
      }
      b.push(taperRope(pts, (t) => 0.035 + 0.015 * Math.abs(2 * t - 1), i ? 0x4a4128 : 0x3f3a24));
      // leaves along the lower part of the loop (both sides, alternating)
      for (let j = 3; j < N - 2; j++) {
        const q = pts[j];
        if (q.y > byTop - 0.2 || h2(seed + j, i) < 0.3) continue;
        const sd = j % 2 ? 1 : -1, L = 0.36 * (0.7 + 0.5 * h2(j, seed + i)), roll = (h2(j * 1.7, i + 3) - 0.5) * 1.22;
        const ang = sd > 0 ? -0.55 + roll : Math.PI + 0.55 + roll, dark = h2(j * 3, i) < 0.35 ? 0.82 : 1;
        b.push(...leafBlade(L, L * 0.34, [q.x + sd * 0.03, q.y - 0.02, q.z + 0.04], ang, sd, dark));
      }
    });
    {   // the aerial root: from under the block, down and curling at its tip
      const pts = [], x0 = bx0 + 2.1;
      for (let j = 0; j <= 14; j++) {
        const t = j / 14, y = byBot + 0.1 - 1.1 * Math.min(1, t * 1.3), curl = Math.max(0, t - 0.7) / 0.3;
        pts.push(new THREE.Vector3(x0 + 0.05 * Math.sin(t * 5) + 0.16 * Math.sin(curl * 5.5), y + 0.16 * (1 - Math.cos(curl * 5.5)), 1.5));
      }
      b.push(rope(pts, 0.035, 0x3a3020));
    }
  }
  const group = new THREE.Group();
  group.name = 'env-rope-bridges';
  for (const parts of bySeg.values()) {
    const geo = withInk(mergeGeometries(parts, false), 0.014);
    for (const p of parts) p.dispose();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, kitMaterial());
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
    mesh.name = 'env-rope-bridge';
    group.add(mesh);
  }
  return { group, spans: spans.length };
}

// ------------------------------------------------------------------------------------------------ glyph signs
let _arrowGeo = null;
/** The carved arrow: a dark groove (the arrow grown by ≈ 0.06) behind a jade inlay (vertex colour r: 1 inlay, 0 groove). */
function carvedArrowGeometry() {
  if (_arrowGeo) return _arrowGeo;
  const shape = (k) => {
    const s = new THREE.Shape();
    const P = [[0, 0.36], [0.3, 0.02], [0.11, 0.02], [0.11, -0.34], [-0.11, -0.34], [-0.11, 0.02], [-0.3, 0.02]];
    P.forEach(([x, y], i) => { const X = x * k, Y = (y - 0.01) * k + 0.01; if (i) s.lineTo(X, Y); else s.moveTo(X, Y); });
    s.closePath();
    return s;
  };
  // the chiselled lip catching the light (up-left), the dark groove, the inlay (vertex colour g = 1 lip, r = 1 inlay)
  // (early-b3) a thin dark groove outline; the lighter chisel lip shows on the arrow's LOWER edge (cut into the face)
  const lip = part(new THREE.ShapeGeometry(shape(1.2)), 0x00ff00, { p: [0.01, -0.035, -0.008] });
  const groove = part(new THREE.ShapeGeometry(shape(1.16)), 0x000000, { p: [0, 0, -0.004] });
  const inlay = part(new THREE.ExtrudeGeometry(shape(0.92), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1 }), 0xffffff, { p: [0, 0, -0.02] });
  _arrowGeo = mergeGeometries([lip, groove, inlay], false);
  lip.dispose(); groove.dispose(); inlay.dispose();
  return _arrowGeo;
}

function inlayMaterial(pulseColor) {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true });
  m.color = pulseColor;   // (the entity's own pulsing colour, shared by reference: 0.75 … 1.25 × glyphGlow)
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`);
  };
  m.customProgramCacheKey = () => 'kit-inlay-v3';
  return m;
}

// ------------------------------------------------------------------------------------------------ relic blocks
const _relicGeo = new Map();
/** The kit relic block recoloured (classified by its own vertex colours and position) + an ink hull. */
function relicGeometry(src) {
  if (_relicGeo.has(src.uuid)) return _relicGeo.get(src.uuid);
  const g = src.index ? src.toNonIndexed() : src.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  g.computeBoundingBox();
  const bb = g.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
  const hx = (bb.max.x - bb.min.x) / 2, hy = (bb.max.y - bb.min.y) / 2, hz = (bb.max.z - bb.min.z) / 2;
  const pos = g.attributes.position, col = g.attributes.color, n = pos.count;
  const out = new Float32Array(n * 3), st = new Float32Array(n);
  const bronze = new THREE.Color(0x6a4526), bronzeDk = new THREE.Color(0x4a2f1a), sand = new THREE.Color(0xb49a70), sandDk = new THREE.Color(0x8c7556), gold = new THREE.Color(0xd6a13c);
  for (let i = 0; i < n; i++) {
    const x = (pos.getX(i) - cx) / hx, y = (pos.getY(i) - cy) / hy, z = (pos.getZ(i) - cz) / hz;
    const r = col ? col.getX(i) : 0.5, gg = col ? col.getY(i) : 0.5;
    const edge = [Math.abs(x) > 0.82, Math.abs(y) > 0.82, Math.abs(z) > 0.82].filter(Boolean).length;
    let c, s = 1;
    if (edge >= 3) { c = gold; s = 2; }                                     // corner studs: the only gold
    else if (r > 0.2 && r > gg * 1.6) c = h2(x * 3 + z, y * 3) < 0.5 ? bronze : bronzeDk;   // the frame (was the coins' orange)
    else { c = _c.copy(sand).lerp(sandDk, h2(Math.round(x * 4) + Math.round(z * 4) * 7, Math.round(y * 4))).clone(); }   // the carved panels
    out[i * 3] = c.r; out[i * 3 + 1] = c.g; out[i * 3 + 2] = c.b; st[i] = s;
  }
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  g.setAttribute('aStone', new THREE.BufferAttribute(st, 1));
  // (no baked ink hull here: a spent block takes the entity's plain stone material, which would paint the hull pale)
  g.computeBoundingSphere();
  g.userData.persistent = true;
  _relicGeo.set(src.uuid, g);
  return g;
}

// ------------------------------------------------------------------------------------------------ the goal Sun Totem
const SUN_Y = 6.15, BANNER_Y = 5.05;
function chipBlock(w, h, d, r, seed, segs = 2) {
  const g = new RoundedBoxGeometry(w, h, d, segs, r);
  const pos = g.attributes.position, v = new THREE.Vector3();
  const bites = [];
  for (let i = 0; i < 3; i++) bites.push({ c: new THREE.Vector3((h2(seed, i) < 0.5 ? -1 : 1) * w / 2, (h2(seed + 1, i) < 0.65 ? 1 : -1) * h / 2, (h2(seed + 2, i) < 0.7 ? 1 : -1) * d / 2), r: 0.08 + 0.09 * h2(seed + 3, i) });
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    for (const bt of bites) { const dd = v.distanceTo(bt.c); if (dd < bt.r) v.multiplyScalar(1 - ((bt.r - dd) * 0.6) / Math.max(0.2, v.length())); }
    v.x += (h2(v.y * 7 + seed, v.z * 5) - 0.5) * 0.016; v.z += (h2(v.y * 5 + seed, v.x * 7) - 0.5) * 0.016;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
/** A weathered drum: a 10-sided cylinder, its rim a little irregular (worn). */
function drum(rTop, rBot, h, seed) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, 10, 1);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), a = Math.atan2(z, x);
    const k = 1 + (h2(Math.round(a * 10) + seed, y > 0 ? 1 : 2) - 0.5) * 0.08;
    pos.setXYZ(i, x * k, y + (h2(Math.round(a * 10), seed) - 0.5) * 0.02, z * k);
  }
  g.computeVertexNormals();
  return g;
}
const TOTEM_LOOK = {
  base: { stone: [0x9b9480, 0x8f8a78, 0xa49d87], plinth: [0x6d7066, 0x7b7c70, 0x858476], moss: 0x3b5530, mossLit: 0x566a38, groove: 0x2a1e15, gold: 0xd4a23e, band: 1, wood: 0x4a3423 },
  // (early-b3r3, critic early-c2: one stone across World 1) 'wet' is the house limestone a step darker and damp, not teal
  wet: { stone: [0x7e786a, 0x746f62, 0x857f70], plinth: [0x55544a, 0x5f5d52, 0x67645a], moss: 0x243d2c, mossLit: 0x34523a, groove: 0x141512, gold: 0xb8913f, band: 1, wood: 0x33271c },
  gilded: { stone: [0xb09a74, 0xa48f6c, 0xb8a27a], plinth: [0x857a64, 0x8f846c, 0x978b72], moss: 0x4a5a2e, mossLit: 0x6a7438, groove: 0x3a2412, gold: 0xe8b44a, band: 2, wood: 0x5a3d22 },
};
const _totemGeo = new Map();
function sunTotemGeometry(look) {
  if (_totemGeo.has(look)) return _totemGeo.get(look);
  const L = TOTEM_LOOK[look];
  const st = (g, hex, o = {}) => part(g, hex, { ...o, stone: 1 });
  const parts = [
    // the stepped masonry plinth (chipped, a little off-true), moss pads on its ledges (olive, lumpy: no flat lime cap)
    st(chipBlock(1.95, 0.42, 1.55, 0.06, 11), L.plinth[0], { p: [0.02, 0.21, 0], r: [0, 0.04, 0] }),
    st(chipBlock(1.46, 0.42, 1.22, 0.06, 12), L.plinth[1], { p: [-0.01, 0.62, 0.01], r: [0, -0.05, 0.01] }),
    st(chipBlock(1.02, 0.3, 0.9, 0.05, 13), L.plinth[2], { p: [0.01, 0.97, 0], r: [0, 0.07, -0.01] }),
    part(new THREE.SphereGeometry(0.2, 7, 5), L.mossLit, { p: [-0.62, 0.44, 0.5], s: [1.6, 0.4, 1.0] }),
    part(new THREE.SphereGeometry(0.15, 7, 5), L.moss, { p: [0.55, 0.43, 0.56], s: [1.8, 0.36, 0.8] }),
    part(new THREE.SphereGeometry(0.14, 7, 5), L.moss, { p: [0.7, 0.44, -0.4], s: [1.3, 0.4, 1.4] }),
    part(new THREE.SphereGeometry(0.12, 6, 5), L.mossLit, { p: [-0.42, 0.85, 0.4], s: [1.5, 0.4, 1.0] }),
    part(new THREE.SphereGeometry(0.1, 6, 4), L.moss, { p: [0.35, 1.13, 0.3], s: [1.4, 0.38, 1.0] }),
    part(new THREE.SphereGeometry(0.1, 6, 5), L.moss, { p: [-0.72, 0.3, 0.62], s: [0.7, 1.8, 0.25] }),   // a tongue down the base
  ];
  // the pole: stacked limestone drums, joints between them, carved glyph bands on two, one gold inlay ring near the top
  const top = SUN_Y - 0.62;
  let y = 1.12;
  const H = top - y, nD = 6, dh = H / nD;
  for (let i = 0; i < nD; i++) {
    const r = 0.31 + (h2(i, 4) - 0.5) * 0.03;   // (early-b3: the shaft ≈ 25 % stouter against its plinth and sun head)
    parts.push(st(drum(r, r + 0.012, dh - 0.05, 20 + i), L.stone[i % 3], { p: [0, y + dh / 2, 0], r: [0, h2(i, 9) * 3, 0], k: 0.94 + h2(i, 6) * 0.12 }));
    parts.push(part(new THREE.CylinderGeometry(r - 0.035, r - 0.035, 0.07, 10), L.groove, { p: [0, y + dh - 0.01, 0] }));   // the joint
    if (i === 1 || i === 3 || i === 5) {   // (early-b3: one more carved band)
      const by = y + dh * 0.5;
      parts.push(part(new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.05, 10), L.groove, { p: [0, by + 0.13, 0] }));
      parts.push(part(new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.05, 10), L.groove, { p: [0, by - 0.13, 0] }));
      for (let k = 0; k < 7; k++) {   // step-fret glyphs cut between the two lines (front half)
        const a = -Math.PI / 2 + (k - 3) * 0.42;
        parts.push(part(new THREE.BoxGeometry(0.05, 0.13, 0.03), L.groove, { p: [Math.sin(a) * (r + 0.004), by, Math.cos(a) * (r + 0.004)], r: [0, a, (k % 2 ? 0.5 : -0.5)] }));
      }
    }
    if (L.band === 2 && i % 2 === 0) parts.push(part(new THREE.CylinderGeometry(r + 0.012, r + 0.012, 0.045, 12), L.gold, { p: [0, y + dh - 0.04, 0], stone: 2 }));
    y += dh;
  }
  parts.push(part(new THREE.CylinderGeometry(0.328, 0.328, 0.06, 14), L.gold, { p: [0, top - 0.42, 0], stone: 2 }));   // gold inlay ring
  parts.push(st(drum(0.42, 0.32, 0.26, 40), L.stone[0], { p: [0, top + 0.08, 0] }));                                   // capital
  parts.push(part(new THREE.CylinderGeometry(0.4, 0.39, 0.06, 14), L.gold, { p: [0, top + 0.23, 0], stone: 2 }));       // its gilded lip
  // the banner's crossbar: dark wood on an iron strap
  parts.push(part(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 6), L.wood, { p: [-0.62, BANNER_Y + 0.02, 0], r: [0, 0, Math.PI / 2] }));
  parts.push(part(new THREE.CylinderGeometry(0.335, 0.335, 0.07, 10), 0x2c2622, { p: [0, BANNER_Y + 0.02, 0] }));
  const geo = withInk(mergeGeometries(parts, false), 0.018, 0x2a1400);
  for (const p of parts) p.dispose();
  geo.computeBoundingSphere();
  geo.userData.persistent = true;
  _totemGeo.set(look, geo);
  return geo;
}

// ------------------------------------------------------------------------------------------------ glyph stele (early-b3)
// (critic early-c1: "on light stone the sign is still a smooth grey concrete box with a large saturated jade arrow that
// reads as a UI decal") the tablet becomes a chipped STELE of the house stone: chamfered, chipped corners, a small
// overhanging cap and a footing block, olive moss pads on the cap, weathered in kitMaterial (per-face value, lichen,
// streaks). The arrow is carved in: a thin dark groove outline, a lighter chisel lip on its LOWER edge, a deep jade
// inlay (#2d6b5e) whose pulse is capped at 0.25 — the same read on light stone as on dark.
const STELE_LOOK = {
  base: { face: 0x9b9480, cap: 0x8f8a78, foot: 0x6d7066, moss: 0x5f7a3a, mossDk: 0x44582c },
  wet: { face: 0x7e7a6a, cap: 0x747062, foot: 0x55544a, moss: 0x3e5a36, mossDk: 0x2c4228 },
  gilded: { face: 0xa8977a, cap: 0x9c8b6e, foot: 0x7a705e, moss: 0x5f7a3a, mossDk: 0x44582c },
};
const _steleGeo = new Map();
function steleGeometry(look) {
  if (_steleGeo.has(look)) return _steleGeo.get(look);
  const L = STELE_LOOK[look] ?? STELE_LOOK.base;
  const st = (g, hex, o = {}) => part(g, hex, { ...o, stone: 1 });
  const parts = [
    st(chipBlock(1.05, 1.3, 0.28, 0.06, 31, 1), L.face, { p: [0, 0.8, 0], r: [0, 0, 0.03] }),
    st(chipBlock(1.22, 0.2, 0.42, 0.05, 32, 1), L.foot, { p: [0, 0.1, 0], r: [0, 0.02, 0] }),
    st(chipBlock(1.2, 0.15, 0.4, 0.04, 33, 1), L.cap, { p: [0.03, 1.52, 0.01], r: [0, -0.03, 0.035] }),
    part(new THREE.SphereGeometry(0.2, 7, 5), L.moss, { p: [-0.33, 1.6, 0.06], s: [1.5, 0.42, 1.05] }),
    part(new THREE.SphereGeometry(0.14, 7, 5), L.mossDk, { p: [0.3, 1.6, -0.06], s: [1.4, 0.38, 1.2] }),
    part(new THREE.SphereGeometry(0.09, 6, 4), L.moss, { p: [-0.52, 1.42, 0.16], s: [0.6, 1.6, 0.3] }),   // a tongue over the cap's edge
    part(new THREE.SphereGeometry(0.12, 6, 4), L.mossDk, { p: [0.48, 0.24, 0.18], s: [1.4, 0.5, 0.8] }),
  ];
  const geo = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  geo.computeBoundingSphere();
  geo.userData.persistent = true;
  _steleGeo.set(look, geo);
  return geo;
}

// ------------------------------------------------------------------------------------------------ platform glyphs (early-b3)
// (critic: "the rune strips still read as cyan LED dashes") a carved glyph groove per tile: a dark inset with a thin jade
// core drawn from the glyph set (step-fret, square spiral, alternating), emissive ≤ 0.25 (vertex colour r = core).
const _runeKit = new Map();
// (early-b3r3, critic early-c2: "the rune platform reads as grey metal or plastic") the moving platform's body is the house
// limestone: one chipped block per tile (two tones), a moss cap over its top fifth with tongues over the edge, moss drips
// and a root under it; kitMaterial's weathering, no spec (its ink: the entity's own outline child gets this geometry)
const _platKit = new Map();
function platformKitGeometry(w) {
  if (_platKit.has(w)) return _platKit.get(w);
  const st = (g, hex, o = {}) => part(g, hex, { ...o, stone: 1 });
  const parts = [];
  for (let i = 0; i < w; i++) {
    const x = i + 0.5, a = h2(i, w * 3.1);
    parts.push(st(chipBlock(0.97, 0.47, 1.25, 0.07, 60 + i * 3 + w, 1), a < 0.5 ? 0xb49a74 : 0xa58e6c, { p: [x, -0.31, 0], r: [0, 0, (a - 0.5) * 0.03] }));
    parts.push(part(chipBlock(0.99, 0.13, 1.29, 0.05, 90 + i, 1), 0x56722f, { p: [x, -0.07, 0.01] }));
    parts.push(part(new THREE.SphereGeometry(0.15, 7, 5), 0x4a6a2c, { p: [x - 0.25 + a * 0.4, -0.12, 0.6], s: [1.5, 0.55, 0.5] }));   // a tongue over the front edge
    parts.push(part(new THREE.SphereGeometry(0.19, 8, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0x3f5a2a, { p: [x + (i % 2 ? 0.12 : -0.1), -0.54, 0.05], s: [1.5, 0.7, 1.8] }));
    parts.push(part(new THREE.CylinderGeometry(0.014, 0.03, i % 2 ? 0.34 : 0.22, 5), 0x5e4630, { p: [x + (i % 2 ? 0.3 : -0.28), i % 2 ? -0.7 : -0.64, 0.3], r: [0, 0, (i % 2 ? 0.2 : -0.16)] }));
  }
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  g.computeBoundingSphere();
  g.userData.persistent = true;
  _platKit.set(w, g);
  return g;
}
function carvedRuneGeometry(w) {
  if (_runeKit.has(w)) return _runeKit.get(w);
  const parts = [];
  const seg = (x0, y0, x1, y1, t, z, hex) => {
    const L = Math.hypot(x1 - x0, y1 - y0) + t;
    parts.push(part(new THREE.PlaneGeometry(L, t), hex, { p: [(x0 + x1) / 2, (y0 + y1) / 2, z], r: [0, 0, Math.atan2(y1 - y0, x1 - x0)] }));
  };
  const STEP = [[-0.2, -0.08], [0.2, -0.08], [0.2, 0.08], [-0.05, 0.08], [-0.05, -0.01], [0.08, -0.01]];
  const SPIRAL = [[-0.18, 0.09], [0.18, 0.09], [0.18, -0.09], [-0.1, -0.09], [-0.1, 0.03], [0.09, 0.03], [0.09, -0.03]];
  for (let i = 0; i < w; i++) {
    const x = i + 0.5, y = -0.3, P = i % 2 ? SPIRAL : STEP, flip = h2(i, w) < 0.5 ? 1 : -1;
    for (let k = 0; k + 1 < P.length; k++) {
      const [ax, ay] = P[k], [bx, by] = P[k + 1];
      seg(x + ax * flip, y + ay, x + bx * flip, y + by, 0.075, 0.641, 0x000000);   // the groove (dark inset)
      seg(x + ax * flip, y + ay, x + bx * flip, y + by, 0.022, 0.646, 0xff0000);   // its jade core
    }
  }
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  g.userData.persistent = true;
  _runeKit.set(w, g);
  return g;
}
let _runeMat = null;
function runeKitMaterial() {
  if (_runeMat) return _runeMat;
  const m = new THREE.MeshBasicMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`);
  };
  m.customProgramCacheKey = () => 'kit-rune-v1';
  return (_runeMat = m);
}

// ------------------------------------------------------------------------------------------------ the Stone Guardian (early-b3)
// (critic early-c1: "still a teal cube with a lime cap … looks like a placeholder, the dormant jade eye is not readable")
// Rebuilt from the house stone: a chunky chipped torso block with a carved glyph band, a head block under a separate brow
// slab, two deep dark eye sockets with jade cores (+ soft glow cards: 0.6 dormant-dark / 1.2 awake, driven by the
// entity's own eye colour), blocky fists resting on the ground, olive moss pads (#5f7a3a) instead of the lime cap.
// Weathered by kitMaterial; its ink hull is kept (the entity's outline child gets the new geometry). Same entity,
// same hitbox, same animation (the torso mesh and its glow child are swapped in place).
const GUARD_LOOK = {
  base: { a: 0x8f8a78, b: 0x9b9480, c: 0x7f7b6c, dk: 0x5d5b50 },
  wet: { a: 0x767062, b: 0x827c6c, c: 0x6a6558, dk: 0x4a473f },
  gilded: { a: 0xa48f6c, b: 0xb09a74, c: 0x8f7c5e, dk: 0x6a5a44 },
};
const _guardKit = new Map();
function guardianGeometry(look) {
  if (_guardKit.has(look)) return _guardKit.get(look);
  const L = GUARD_LOOK[look] ?? GUARD_LOOK.base, moss = 0x5f7a3a, mossDk = 0x45592c, groove = 0x1a1612, socket = 0x0b0c0a;
  const st = (g, hex, o = {}) => part(g, hex, { ...o, stone: 1 });
  const parts = [
    st(chipBlock(1.14, 0.78, 0.86, 0.06, 51, 1), L.a, { p: [0, 0.62, -0.02], r: [0, 0, 0.02] }),          // torso block
    st(chipBlock(0.96, 0.5, 0.8, 0.06, 52, 1), L.b, { p: [0, 1.1, 0.04], r: [0, 0, -0.03] }),              // head block
    st(chipBlock(1.18, 0.2, 0.46, 0.05, 53, 1), L.c, { p: [0, 1.33, 0.26], r: [0.14, 0, 0.02] }),          // the brow slab
    st(chipBlock(0.84, 0.2, 0.38, 0.04, 54, 1), L.dk, { p: [0, 0.85, 0.32] }),                              // jaw
    st(chipBlock(0.34, 0.52, 0.44, 0.05, 55, 1), L.c, { p: [-0.68, 0.64, 0.04], r: [0, 0, 0.1] }),          // shoulders / arms
    st(chipBlock(0.34, 0.52, 0.44, 0.05, 56, 1), L.c, { p: [0.68, 0.64, 0.04], r: [0, 0, -0.1] }),
    st(chipBlock(0.4, 0.34, 0.46, 0.05, 57, 1), L.dk, { p: [-0.72, 0.17, 0.2], r: [0, 0.1, 0] }),          // fists on the ground
    st(chipBlock(0.4, 0.34, 0.46, 0.05, 58, 1), L.dk, { p: [0.72, 0.17, 0.2], r: [0, -0.1, 0] }),
    part(new THREE.BoxGeometry(0.3, 0.19, 0.08), socket, { p: [-0.24, 1.13, 0.43], r: [0, 0, -0.12] }), // deep eye sockets
    part(new THREE.BoxGeometry(0.3, 0.19, 0.08), socket, { p: [0.24, 1.13, 0.43], r: [0, 0, 0.12] }),
    part(new THREE.BoxGeometry(0.09, 0.2, 0.08), 0xc9bd9c, { p: [-0.28, 0.98, 0.47] }),                   // carved fangs
    part(new THREE.BoxGeometry(0.09, 0.2, 0.08), 0xc9bd9c, { p: [0.28, 0.98, 0.47] }),
    // the carved glyph band across the chest: two grooves with a step-fret run between them
    part(new THREE.BoxGeometry(1.0, 0.035, 0.03), groove, { p: [0, 0.76, 0.415] }),
    part(new THREE.BoxGeometry(1.0, 0.035, 0.03), groove, { p: [0, 0.46, 0.415] }),
    part(new THREE.SphereGeometry(0.22, 6, 4), moss, { p: [-0.26, 1.36, 0.02], s: [1.5, 0.45, 1.2] }),   // olive moss pads
    part(new THREE.SphereGeometry(0.17, 6, 4), mossDk, { p: [0.3, 1.36, -0.16], s: [1.5, 0.5, 1.3] }),
    part(new THREE.SphereGeometry(0.13, 6, 4), moss, { p: [-0.7, 0.92, 0.0], s: [1.3, 0.45, 1.3] }),
    part(new THREE.SphereGeometry(0.1, 6, 4), mossDk, { p: [0.52, 1.02, 0.3], s: [0.7, 1.5, 0.3] }),
  ];
  for (let k = 0; k < 6; k++) {
    const x = -0.4 + k * 0.16;
    parts.push(part(new THREE.BoxGeometry(0.035, 0.18, 0.03), groove, { p: [x, 0.61, 0.415], r: [0, 0, k % 2 ? 0.45 : -0.45] }));
  }
  const geo = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  geo.userData.persistent = true;
  _guardKit.set(look, geo);
  return geo;
}
let _guardGlowGeo = null;
/** The eye cores (in the sockets), the chest glyph core and two soft glow cards (uv radial falloff; aCard = 1). */
function guardianGlowGeometry() {
  if (_guardGlowGeo) return _guardGlowGeo;
  const parts = [];
  const add = (g, card, k, o) => {
    const q = part(g, 0xffffff, o);
    const n = q.attributes.position.count, a = new Float32Array(n * 2);
    const uv = g.attributes?.uv;
    for (let i = 0; i < n; i++) { a[i * 2] = card; a[i * 2 + 1] = k; }
    q.setAttribute('aCard', new THREE.BufferAttribute(a, 2));
    if (card) {
      // (PlaneGeometry → non-indexed by part(); rebuild local uv from the positions: ±0.5 of the card)
      const u = new Float32Array(n * 2), p = q.attributes.position;
      for (let i = 0; i < n; i++) { u[i * 2] = (p.getX(i) - o.p[0]) / o.s[0] + 0.5; u[i * 2 + 1] = (p.getY(i) - o.p[1]) / o.s[1] + 0.5; }
      q.setAttribute('uv', new THREE.BufferAttribute(u, 2));
    } else q.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    parts.push(q);
    void uv;
  };
  add(new THREE.BoxGeometry(0.17, 0.08, 0.04), 0, 1, { p: [-0.24, 1.13, 0.465], r: [0, 0, -0.12] });
  add(new THREE.BoxGeometry(0.17, 0.08, 0.04), 0, 1, { p: [0.24, 1.13, 0.465], r: [0, 0, 0.12] });
  add(new THREE.BoxGeometry(0.06, 0.14, 0.02), 0, 0.45, { p: [0, 0.61, 0.425] });
  add(new THREE.PlaneGeometry(1, 1), 1, 1, { p: [-0.24, 1.13, 0.5], s: [0.62, 0.42, 1] });
  add(new THREE.PlaneGeometry(1, 1), 1, 1, { p: [0.24, 1.13, 0.5], s: [0.62, 0.42, 1] });
  _guardGlowGeo = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  _guardGlowGeo.computeBoundingSphere();
  _guardGlowGeo.userData.persistent = true;
  return _guardGlowGeo;
}
function guardianGlowMaterial(color) {
  // the entity drives `color` (dark jade 0.13/0.23/0.2 dormant … 0.38/1.0/0.72 awake): the cores burn at 0.6 of it when
  // dormant-dark, ≈ 1.2 awake; the cards add a soft halo. Additive, no depth write (one draw, as the old glow).
  return new THREE.ShaderMaterial({
    uniforms: { uCol: { value: color } },
    vertexShader: /* glsl */`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
      void main(){ vC = aCard; vUv2 = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`uniform vec3 uCol; varying vec2 vC; varying vec2 vUv2;
      void main(){
        float awake = smoothstep(0.3, 0.9, uCol.g);
        vec3 core = uCol * mix(1.8, 1.2, awake);
        if (vC.x > 0.5) {
          vec2 q = (vUv2 - 0.5) * 2.0; float r = length(q);
          float a = pow(max(0.0, 1.0 - r), 2.0) * mix(0.35, 0.9, awake);
          if (a < 0.004) discard;
          gl_FragColor = vec4(uCol * a, 1.0);
        } else gl_FragColor = vec4(core * vC.y, 1.0);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

// ------------------------------------------------------------------------------------------------ the pass
/**
 * Call once when the environment is built (before the level builder adds its bridges) with `prepare: true`, then from
 * the environment's adopt passes (idempotent).
 * @returns {{group:THREE.Group|null, pass:(scene:THREE.Scene)=>number, dispose:()=>void}}
 */
export function createKitLook({ scene, level }) {
  markKitBridge();
  const br = buildBridges(level);
  if (br.spans) scene.add(br.group);
  const look = level.def?.id === '1-3' ? 'wet' : level.def?.id === '1-4' ? 'gilded' : 'base';
  const tuned = new WeakSet();
  const pass = () => {
    let n = 0;
    scene.traverse((o) => {
      if (!o.isMesh || tuned.has(o)) return;
      // the kit's bridge segments (replaced by env-rope-bridges): the builder's instanced planks and any kit rail props
      // placed over the same spans (1-4's footbridges)
      if (o.geometry?.attributes?.aKitBridge) { o.visible = false; tuned.add(o); n++; return; }
      const mv = o.material?.userData?.stoneVariant;
      // glyph sign: the tablet's sibling arrow
      if (mv === 'tablet') {
        tuned.add(o);
        o.geometry = steleGeometry(look); o.material = kitMaterial();
        for (const c of o.children) if (c.userData.isOutline) c.geometry = o.geometry;
        const g = o.parent, arrow = g?.children.find((c) => c.isMesh && c !== o && c.material?.isMeshBasicMaterial);
        if (arrow && !arrow.userData.kitCarved) {
          const carved = new THREE.Mesh(carvedArrowGeometry(), inlayMaterial(arrow.material.color));
          carved.position.copy(arrow.position); carved.position.z = 0.156; carved.rotation.copy(arrow.rotation);   // (the tablet face: +0.14)
          carved.userData.noOutline = true; carved.name = 'kit-carved-arrow';
          g.add(carved);
          arrow.visible = false; arrow.userData.kitCarved = true;
          n++;
        }
        return;
      }
      // moving platform: its rune strips
      if (mv === 'slab') {
        tuned.add(o);
        for (const c of o.parent?.children ?? []) {
          if (c.isMesh && c.material?.isMeshBasicMaterial && !c.userData.kitRune) {
            // (early-b3) carved glyph grooves instead of LED dashes (the platform's width from its rune strip count)
            c.geometry.computeBoundingBox(); const bb = c.geometry.boundingBox, w = Math.round(bb.max.x - bb.min.x + 0.5);
            if (w > 0) { c.geometry = carvedRuneGeometry(w); c.material = runeKitMaterial(); }
            if (w > 0 && !o.userData.kitPlat) {   // (early-b3r3) the body: house limestone with a moss cap
              o.userData.kitPlat = true;
              o.geometry = platformKitGeometry(w); o.material = kitMaterial();
              for (const oc of o.children) if (oc.userData.isOutline) oc.geometry = o.geometry;
            }
            else { c.material.color.set(PALETTE.glyphGlow).multiplyScalar(0.36).add(_c.set(0x0b120f)); }
            c.userData.kitRune = true;
          }
        }
        return;
      }
      // the Stone Guardian: the torso mesh (its children: the eye glow and the hidden crack decal, both unlit)
      if (!o.userData.kitGuard && o.children.length >= 2) {
        const basic = o.children.filter((c) => c.isMesh && c.material?.isMeshBasicMaterial);
        const cracks = basic.find((c) => c.material.color.getHex() === 0x140e0a && c.visible === false);
        const glow = basic.find((c) => c !== cracks);
        if (cracks && glow) {
          tuned.add(o); o.userData.kitGuard = true;
          o.geometry = guardianGeometry(look); o.material = kitMaterial();
          for (const c of o.children) if (c.userData.isOutline) c.geometry = o.geometry;
          glow.geometry = guardianGlowGeometry(); glow.material = guardianGlowMaterial(glow.material.color);
          glow.renderOrder = 3;
          n++;
          return;
        }
      }
      // (early-b3, critic early-c1: "the swing ropes' orange/dark barber-pole spiral reads as candy cane or hazard tape and
      // shares the coins' orange") the living rope's strands → hemp (#8a6a42 / #6b4e2f, ≈ 15 % value contrast); the
      // liana material's colour table is set when its program (re)compiles (the tip's jade glow is kept)
      const key = o.material?.customProgramCacheKey?.() ?? '';
      if (key.startsWith('liana-rope') && !o.material.userData.kitHemp) {
        const mat = o.material, prevC = mat.onBeforeCompile, prevK = mat.customProgramCacheKey;
        mat.onBeforeCompile = (sh, rr) => {
          prevC.call(mat, sh, rr);
          const c = sh.uniforms.uRopeCol?.value;
          if (c) { c[0].set(0x7a5d3a); c[1].set(0x8a6a42); c[2].set(0x6b4e2f); }
        };
        mat.customProgramCacheKey = () => prevK.call(mat) + '-hemp';
        mat.userData.kitHemp = true; mat.needsUpdate = true;
        tuned.add(o); n++;
        return;
      }
      // relic block (kit 'relic_block' → mesh 'Relic')
      if (o.name === 'Relic' && o.parent?.name === 'relic_block' && !o.userData.kitRelic) {
        o.geometry = relicGeometry(o.geometry);
        o.material = kitMaterial();
        o.userData.kitRelic = true; tuned.add(o); n++;
        return;
      }
      // the goal Sun Totem: the group holding the 3 × 22 light shaft
      if (o.geometry?.parameters?.width === 3 && o.geometry.parameters.height === 22 && o.material?.blending === THREE.AdditiveBlending) {
        tuned.add(o);
        const body = o.parent?.children.find((c) => c.isMesh && c.material?.vertexColors && c.geometry?.userData?.persistent && !c.userData.kitTotem);
        if (body) {
          const geo = sunTotemGeometry(look);
          body.geometry = geo; body.material = kitMaterial();
          for (const c of body.children) if (c.userData.isOutline) c.visible = false;   // (the ink hull is baked in)
          body.userData.kitTotem = true; n++;
        }
      }
    });
    return n;
  };
  return {
    group: br.spans ? br.group : null,
    pass,
    dispose() {
      if (br.spans) { scene.remove(br.group); br.group.traverse((m) => m.geometry?.dispose()); }
    },
  };
}
