// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/actors/totems.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Level landmarks built from primitives: the checkpoint totem (stone post + brazier + flying banner) and the goal
// Sun Totem (limestone-and-gold pole, glowing sun, light shaft, glyph ring). Readability rules (QA P1-3 / P1-6):
//   • the goal fits the gameplay frame at 16:9 and phone aspect when you stand next to it (≈ 7.4 tiles tall) and is
//     the only gold + glowing vertical thing in the level; its light shaft marks it from far away
//   • the checkpoint banner flies above head height, waves (vertex shader), and fades from weathered grey to
//     jade/crimson with a gold sun when activated (a uniform tween: no material swaps / allocations)
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PALETTE } from '../art/palette.js';
import { toonMaterial, addOutlines, sharedUniforms, shaderQuality } from '../render/materials.js';
import { NOISE_GLSL } from '../render/env/envCommon.js';

// ---------------------------------------------------------------- small geometry helpers
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  g.applyMatrix4(_m.compose(_v.set(...p), _q.setFromEuler(_e.set(...r)), _s.set(...s)));
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  _c.set(color);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
function bake(parts) { const g = mergeGeometries(parts, false); g.computeBoundingSphere(); g.userData.persistent = true; return g; }
let _baked = null;
const bakedMat = () => (_baked ??= toonMaterial({ vertexColors: true, rim: 0.6, spec: 0.2 }));

// ---------------------------------------------------------------- banner cloth (shared by checkpoint + goal)
const _bannerTex = new Map();
/** Two-tone jade/crimson banner with a gold sun emblem. mode 'fly' = attached on the left, swallowtail on the right;
 *  'hang' = attached on top, swallowtail at the bottom. */
function bannerTexture(mode) {
  if (_bannerTex.has(mode)) return _bannerTex.get(mode);
  const fly = mode === 'fly';
  const W = fly ? 256 : 160, H = fly ? 160 : 224;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  // cloth silhouette with a swallowtail notch at the free end
  x.beginPath();
  if (fly) { x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W * 0.8, H / 2); x.lineTo(W, H); x.lineTo(0, H); }
  else { x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, H); x.lineTo(W / 2, H * 0.8); x.lineTo(0, H); }
  x.closePath(); x.save(); x.clip();
  const split = fly ? H * 0.5 : H * 0.46;
  let g = x.createLinearGradient(0, 0, 0, split);
  g.addColorStop(0, '#2fc596'); g.addColorStop(1, '#148a64');
  x.fillStyle = g; x.fillRect(0, 0, W, split);
  g = x.createLinearGradient(0, split, 0, H);
  g.addColorStop(0, '#e82a36'); g.addColorStop(1, '#9e1220');
  x.fillStyle = g; x.fillRect(0, split, W, H - split);
  x.fillStyle = '#ffc21a'; x.fillRect(0, split - 5, W, 10);                        // gold band at the split
  x.strokeStyle = '#ffd35a'; x.lineWidth = 5; x.setLineDash([10, 7]);              // gold stitching
  x.strokeRect(9, 9, W - 18, H - 18); x.setLineDash([]);
  // sun emblem on the split
  const cx = fly ? W * 0.4 : W / 2, cy = split, R = Math.min(W, H) * 0.2;
  x.fillStyle = '#6a3a00';
  x.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? R * 1.28 : R * 1.62; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill();
  x.fillStyle = '#ffc21a';
  x.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? R * 1.18 : R * 1.5; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill();
  x.fillStyle = '#6a3a00'; x.beginPath(); x.arc(cx, cy, R * 1.02, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff07a'; x.beginPath(); x.arc(cx, cy, R * 0.9, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#ffc21a'; x.beginPath(); x.arc(cx, cy, R * 0.55, 0, Math.PI * 2); x.fill();
  x.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData.persistent = true;
  _bannerTex.set(mode, t);
  return t;
}

/**
 * Waving cloth. Geometry is a subdivided plane whose attached edge sits at the origin: 'fly' extends toward +x,
 * 'hang' toward -y. `uAct` (0..1) fades the cloth from weathered grey to full colour + a glowing gold emblem.
 */
export function createBanner({ mode = 'fly', w = 1.1, h = 0.72, active = 1, amp = 0.11, speed = 4.2, sat = 1, val = 1, dye = null } = {}) {
  const fly = mode === 'fly';
  const geo = new THREE.PlaneGeometry(w, h, fly ? 10 : 5, fly ? 4 : 8);
  geo.translate(fly ? w / 2 : 0, fly ? 0 : -h / 2, 0);
  const uAct = { value: active };
  const uGrade = { value: new THREE.Vector2(sat, val) };   // (a level's grade: saturation, value — 1, 1 by default)
  // (a level's dyes: the crimson and jade halves recoloured, keeping the cloth's own gradient; the gold untouched)
  const uDye = { value: dye ? 1 : 0 }, uDyeR = { value: new THREE.Color(dye?.red ?? 0xffffff) }, uDyeG = { value: new THREE.Color(dye?.green ?? 0xffffff) };
  const mat = toonMaterial({ map: bannerTexture(mode), rim: 0.8, spec: 0.05, side: THREE.DoubleSide });
  mat.alphaTest = 0.5;
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => {
    prev(sh);
    Object.assign(sh.uniforms, { uTime: sharedUniforms.uTime, uAct, uGrade, uDye, uDyeR, uDyeG, uLen: { value: fly ? w : h }, uAmp: { value: amp }, uSpd: { value: speed } });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime; uniform float uLen; uniform float uAmp; uniform float uSpd;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  {
    float along = ${fly ? 'transformed.x' : '-transformed.y'};   // 0 at the attached edge
    float across = ${fly ? 'transformed.y' : 'transformed.x'};
    float k = clamp(along / uLen, 0.0, 1.0);
    float wv = sin(uTime * uSpd - along * 5.2 + across * 1.6) + 0.35 * sin(uTime * uSpd * 1.9 - along * 9.0);
    transformed.z += wv * uAmp * k;
    ${fly ? 'transformed.y -= k * k * 0.06 + wv * 0.018 * k;' : 'transformed.x += wv * 0.03 * k;'}
  }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uAct, uDye; uniform vec2 uGrade; uniform vec3 uDyeR, uDyeG;')
      .replace('#include <map_fragment>', `#include <map_fragment>
  float bnDye = 0.0;                                                             // (the dyed cloth: 0 on the gold)
  {
    vec3 col = diffuseColor.rgb;
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 dull = mix(vec3(l), col, 0.15) * vec3(0.72, 0.76, 0.72);
    float gold = smoothstep(0.62, 0.8, col.g) * smoothstep(0.55, 0.2, col.b);   // gold emblem / band / stitches
    if (uDye > 0.5) {
      float redK = smoothstep(0.05, 0.2, col.r - 3.0 * col.g - col.b);           // the crimson half (never the gold)
      float grnK = smoothstep(0.05, 0.15, col.g - 2.0 * col.r);                  // the jade half
      col = mix(col, uDyeR * (col.r / 0.58), redK);
      col = mix(col, uDyeG * (col.g / 0.41), grnK);
      bnDye = max(redK, grnK);
    }
    diffuseColor.rgb = mix(dull, col, uAct);
    // (the level's grade; on a dyed banner the gold stamp keeps its own saturation)
    float gKeep = uDye > 0.5 ? 1.0 - bnDye : 0.0;
    diffuseColor.rgb = mix(mix(vec3(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114))), diffuseColor.rgb, uGrade.x), diffuseColor.rgb, gKeep) * uGrade.y;
    totalEmissiveRadiance += col * gold * uAct * 0.45 * uGrade.y;
  }`)
      // (a dyed cloth's saturation held AFTER the light, the gold stamp untouched: under a warm low key its blue and green
      //  collapse and the grade's S-curve crushes them further, so a dark red read at full saturation whatever its
      //  albedo — held at 0.6 here, it measures ≈ 0.63 on the phone)
      .replace('#include <opaque_fragment>', `
  if (uDye > 0.5) {
    float mxD = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), mnD = min(outgoingLight.r, min(outgoingLight.g, outgoingLight.b));
    float sD = (mxD - mnD) / max(mxD, 1e-4);
    vec3 capD = mix(vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))), outgoingLight, min(1.0, 0.6 / max(sD, 1e-3)));
    outgoingLight = mix(outgoingLight, capD, bnDye);
  }
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => `banner-${mode}-v2${shaderQuality.low ? '-lite' : ''}`;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.noOutline = true;
  mesh.userData.act = uAct;
  mesh.castShadow = true;
  // shadow pass: alpha-tested cut-out silhouette (no waving; the offset is a few cm)
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: mat.map, alphaTest: 0.5 });
  return mesh;
}

// ---------------------------------------------------------------- checkpoint totem
// pass 3 (env artist B; critic p2r5 lead note "checkpoint totem = cream stacked blocks"): the post is carved from the
// same weathered grey-olive stone as the gameplay masonry (three block tones, a darker plinth / capital), its moss is
// the curtains' olive moss (no emerald / lime patches) and the sun glyph an umber groove. The stone parts carry
// `stoneK` = 1 and get object-space weathering in the shader (mottling, damp stains, pitting, lichen, grime toward
// the foot, cool dark under-sides); wood, iron and the gold finial keep their colours. setActive() still drives the
// banner + brazier (nothing on the body is animated). Same single draw (+ its outline hull) as before.
const TOTEM_STONE = { a: 0x7b877f, b: 0x6b7466, c: 0x827c6c, base: 0x525a53, moss: 0x3b5530, mossLit: 0x566a38, groove: 0x2a1e15 };
function stoneTag(g, k) { g.setAttribute('stoneK', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(k), 1)); return g; }
let _cpMat = null;
function checkpointMat() {
  if (_cpMat) return _cpMat;
  const m = toonMaterial({ vertexColors: true, rim: 0.35, spec: 0.0, sheen: 0.1 });
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvStK = stoneK; vStP = position; vStN = objectNormal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vStK; varying vec3 vStP; varying vec3 vStN;' + NOISE_GLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
if (vStK > 0.5) {
  vec3 q = vStP;
  vec2 u = abs(vStN.y) > 0.6 ? q.xz : (abs(vStN.x) > 0.6 ? q.zy : q.xy);      // face-aligned (no smearing)
  float n = evn(u * 4.3 + 3.1) * 0.55 + evn(u * 11.0 + 7.7) * 0.3 + evn(u * 29.0) * 0.15;
  vec3 c = diffuseColor.rgb * (0.72 + 0.5 * n);
  c *= mix(1.0, 0.84, smoothstep(0.5, 0.85, evn(u * 1.3 + vec2(5.0, q.y * 0.6))));   // large damp stains
  c *= 1.0 - smoothstep(0.8, 0.92, evn(u * 41.0 + 1.3)) * 0.3;                        // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 6.5 + 11.0)) * step(-0.3, vStN.y);
  c = mix(c, vec3(0.6, 0.62, 0.5), li * 0.2);                                          // lichen crusts
  c = mix(c, c * vec3(0.8, 0.86, 0.7), smoothstep(0.5, 0.75, evn(vec2(u.x * 9.0, q.y * 1.3))) * 0.4);   // rain runs
  c *= mix(0.7, 1.0, smoothstep(0.1, 1.2, q.y));                                       // grime / damp toward the foot
  c *= mix(vec3(1.0), vec3(0.78, 0.84, 0.86), smoothstep(0.1, -0.7, vStN.y));         // under-sides: cool, dark
  diffuseColor.rgb = c;
}`);
  };
  m.customProgramCacheKey = () => `totem-stone-v1${shaderQuality.low ? '-lite' : ''}`;
  return (_cpMat = m);
}
// pass 3 (env artist A, geometry — B owns the material above): the stack was four sharp boxes and a flat moss slab
// ("cream stacked blocks" even once graded). Now rounded, CHIPPED blocks (RoundedBox + 2-3 corner bites + a slight
// face wobble) of different sizes, set off-true on each other, and the plinth moss is lumpy olive clumps creeping
// over the ledge with one tongue down the lowest block — no flat slab.
const _h = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
function stoneBlock(w, h, d, r, seed) {
  const g = new RoundedBoxGeometry(w, h, d, 2, r);
  const pos = g.attributes.position, v = new THREE.Vector3();
  const bites = [];
  for (let i = 0; i < 3; i++) {
    if (i === 2 && _h(seed, 9) < 0.5) break;
    const c = new THREE.Vector3((_h(seed, i) < 0.5 ? -1 : 1) * w / 2, (_h(seed + 1, i) < 0.65 ? 1 : -1) * h / 2, (_h(seed + 2, i) < 0.7 ? 1 : -1) * d / 2);
    bites.push({ c, r: 0.07 + 0.07 * _h(seed + 3, i) });
  }
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    for (const bt of bites) {   // vertices inside a bite sphere are pushed toward the block centre: a chipped corner
      const dd = v.distanceTo(bt.c);
      if (dd < bt.r) v.multiplyScalar(1 - ((bt.r - dd) * 0.6) / Math.max(0.2, v.length()));
    }
    v.x += (_h(v.y * 7 + seed, v.z * 5) - 0.5) * 0.014; v.z += (_h(v.y * 5 + seed, v.x * 7) - 0.5) * 0.014;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
let _cpGeo = null;
function checkpointGeo() {
  if (_cpGeo) return _cpGeo;
  const T = TOTEM_STONE;
  const st = (g) => stoneTag(g, 1), no = (g) => stoneTag(g, 0);
  const body = [
    st(part(stoneBlock(1.0, 0.24, 0.97, 0.05, 1), T.base, { p: [0.02, 0.12, 0], r: [0, 0.05, 0] })),   // plinth
    st(part(stoneBlock(0.6, 0.64, 0.57, 0.06, 2), T.a, { p: [0.01, 0.56, 0], r: [0, 0.08, 0.014] })),  // carved blocks
    st(part(stoneBlock(0.5, 0.58, 0.5, 0.05, 3), T.b, { p: [-0.02, 1.17, 0.01], r: [0, -0.07, 0.02] })),
    st(part(stoneBlock(0.57, 0.6, 0.55, 0.06, 4), T.c, { p: [0.01, 1.76, -0.01], r: [0, 0.05, -0.016] })),
    st(part(stoneBlock(0.74, 0.14, 0.71, 0.04, 5), T.base, { p: [0, 2.13, 0], r: [0, -0.03, 0.01] })), // capital
    no(part(new THREE.CylinderGeometry(0.36, 0.22, 0.28, 10), 0x3a302a, { p: [0, 2.33, 0] })),       // brazier bowl (fire FX at +2.45)
    no(part(new THREE.TorusGeometry(0.34, 0.035, 5, 14), 0x2e241e, { p: [0, 2.46, 0], r: [Math.PI / 2, 0, 0] })),
    // moss: lumpy olive clumps on the plinth ledge / block shoulders and a tongue down the lowest block
    no(part(new THREE.SphereGeometry(0.17, 7, 5), T.mossLit, { p: [-0.32, 0.27, 0.3], s: [1.5, 0.42, 1.0] })),
    no(part(new THREE.SphereGeometry(0.13, 7, 5), T.moss, { p: [-0.02, 0.26, 0.4], s: [1.7, 0.38, 0.75] })),
    no(part(new THREE.SphereGeometry(0.13, 7, 5), T.moss, { p: [0.36, 0.26, -0.22], s: [1.3, 0.42, 1.4] })),
    no(part(new THREE.SphereGeometry(0.1, 6, 4), T.moss, { p: [-0.38, 0.26, -0.3], s: [1.2, 0.4, 1.2] })),
    no(part(new THREE.SphereGeometry(0.1, 6, 5), T.moss, { p: [-0.15, 0.6, 0.285], s: [0.75, 2.0, 0.25] })),
    no(part(new THREE.SphereGeometry(0.1, 6, 4), T.mossLit, { p: [0.22, 0.9, 0.22], s: [1.4, 0.42, 1.0] })),
    no(part(new THREE.SphereGeometry(0.09, 6, 4), T.moss, { p: [0.21, 1.47, 0.22], s: [1.4, 0.4, 1.0] })),
    no(part(new THREE.SphereGeometry(0.09, 6, 4), T.moss, { p: [-0.26, 2.2, 0.26], s: [1.3, 0.35, 0.9] })),
    // wooden flag pole behind the post, rising above the brazier
    no(part(new THREE.CylinderGeometry(0.05, 0.065, 3.75, 6), PALETTE.woodDark, { p: [0, 1.875, -0.36] })),
    no(part(new THREE.SphereGeometry(0.1, 8, 6), PALETTE.gold, { p: [0, 3.8, -0.36] })),
  ];
  // carved sun glyph on the front of the middle block (dark groove)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    body.push(no(part(new THREE.BoxGeometry(0.035, 0.1, 0.02), T.groove, { p: [Math.cos(a) * 0.15, 1.15 + Math.sin(a) * 0.15, 0.26], r: [0, 0, a + Math.PI / 2] })));
  }
  body.push(no(part(new THREE.TorusGeometry(0.09, 0.022, 4, 12), T.groove, { p: [0, 1.15, 0.255] })));
  const embers = [part(new THREE.CylinderGeometry(0.27, 0.27, 0.03, 12), 0xffffff, { p: [0, 2.4, 0] })];
  _cpGeo = { body: bake(body), embers: bake(embers) };
  return _cpGeo;
}
/** Checkpoint totem visual. Returns { group, setActive(k 0..1), update(t) }. */
export function createCheckpointTotem() {
  const G = checkpointGeo();
  const group = new THREE.Group();
  const body = new THREE.Mesh(G.body, checkpointMat());
  body.castShadow = true; body.receiveShadow = true;
  addOutlines(body, 0x1a0e08, 0.015);
  const emberMat = new THREE.MeshBasicMaterial({ color: 0x2a1208 });
  const embers = new THREE.Mesh(G.embers, emberMat); embers.userData.noOutline = true;
  const banner = createBanner({ mode: 'fly', w: 1.45, h: 0.92, active: 0 });
  banner.position.set(0.05, 3.22, -0.36);          // top of the pole: bottom edge ≈ 2.76, well above the hero's head (1.62)
  group.add(body, embers, banner);
  const cold = new THREE.Color(0x2a1208), hot = new THREE.Color(0xff9a2a);
  return {
    group,
    setActive(k) { banner.userData.act.value = k; emberMat.color.copy(cold).lerp(hot, k); },
    update(t, k) { if (k > 0.99) emberMat.color.copy(hot).multiplyScalar(0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3)); },
  };
}

// ---------------------------------------------------------------- goal: Sun Totem
export const SUN_TOTEM = {
  grab: 6.0,     // pole height that scores (h01 = height / grab); a perfect run-up leap off the summit reaches ≈ 6.1
  sunY: 6.15,    // sun centre (rays reach ≈ +0.92): the whole totem is ≈ 7.1 tall → in frame when standing beside it
  bannerY: 5.05,
};
// Per-level pedestals (art pass r3, critic l5s-c2: "an untextured lime-green top slab, a placeholder primitive"): on the
// causeway (1-5) and in the vault (1-S) the pedestal is carved from the level's own paving stone — a stepped plinth,
// a top slab with a carved border and a gold inlay ring round the pole — and its gold is the levels' deeper gilt.
const PEDESTALS = {
  // art pass r4 (critic l5s-close-c1: "the 1-5 banner red still sat 0.90, the most saturated patch in the frame"): the
  // vault's muted treatment on the causeway too — the crimson dyed madder (0x8a3a2a), the jade a sage (0x3f6a4a), a step
  // lighter, and the lit cloth's saturation held after the light (≈ 0.63 measured: createBanner; the gold stamp kept)
  // art pass r5 (critic l5s-close-c2: "at x285 the sun ornament reaches up into the HUD band behind the score / timer"):
  // on the causeway the sun sits 0.35 lower and smaller (× 0.72: its rays' tips ≈ 0.45 lower), on a pole as much
  // shorter — the grab (SUN_TOTEM.grab, the goal's box) is unchanged, its top score now level with the sun's centre —
  // and its halo is smaller, so its glow stays out from under the pills
  causeway: { base: 0x857d70, mid: 0x9c9587, top: 0xaba393, groove: 0x4a4038, gold: 0xc8922e, banner: [0.6, 1.35], dye: { red: 0x8a3a2a, green: 0x3f6a4a }, sunDrop: 0.35, sunScale: 0.72, halo: 0.8 },
  sanctum: { base: 0x46564f, mid: 0x6b7d74, top: 0x8c9e90, groove: 0x16302a, gold: 0xb88a34, banner: [0.62, 0.78] },
};
export const pedestalOf = (biome) => PEDESTALS[biome] ?? null;
const _goalGeos = new Map();
function sunTotemGeo(ped = null) {
  const key = ped ? JSON.stringify(ped) : 'jungle';
  if (_goalGeos.has(key)) return _goalGeos.get(key);
  const sl = ped?.mid ?? PALETTE.stoneLight, sm = ped?.base ?? PALETTE.stoneMid, sc = PALETTE.stoneCream, gd = ped?.gold ?? PALETTE.gold, gl = PALETTE.goldLight, mj = PALETTE.mossJade;
  const top = SUN_TOTEM.sunY - (ped?.sunDrop ?? 0) - 0.62 * ((ped?.sunScale ?? 0.8) / 0.8);   // (the pole's top under the sun)
  const cap = ped
    ? [part(new THREE.BoxGeometry(1.6, 0.14, 1.4), ped.top, { p: [0, 1.02, 0], r: [0, 0.05, 0] }),       // the top slab, carved:
      part(new THREE.BoxGeometry(1.36, 0.02, 0.05), ped.groove, { p: [0, 1.1, 0.56], r: [0, 0.05, 0] }),   // a border groove,
      part(new THREE.BoxGeometry(1.36, 0.02, 0.05), ped.groove, { p: [0, 1.1, -0.56], r: [0, 0.05, 0] }),
      part(new THREE.BoxGeometry(0.05, 0.02, 1.12), ped.groove, { p: [0.66, 1.1, 0], r: [0, 0.05, 0] }),
      part(new THREE.BoxGeometry(0.05, 0.02, 1.12), ped.groove, { p: [-0.66, 1.1, 0], r: [0, 0.05, 0] }),
      part(new THREE.TorusGeometry(0.36, 0.035, 4, 28), gd, { p: [0, 1.095, 0], r: [Math.PI / 2, 0, 0] }),   // the gold inlay ring
      part(new THREE.BoxGeometry(1.52, 0.1, 1.32), ped.groove, { p: [0, 0.94, 0], r: [0, 0.05, 0] })]      // (the shadow line under it)
    : [part(new THREE.BoxGeometry(1.56, 0.1, 1.36), mj, { p: [0, 1.0, 0], r: [0, 0.05, 0] })];
  const body = [
    part(new THREE.BoxGeometry(1.9, 0.5, 1.6), sm, { p: [0, 0.25, 0] }),                              // stepped plinth
    part(new THREE.BoxGeometry(1.5, 0.5, 1.3), sl, { p: [0, 0.72, 0], r: [0, 0.05, 0] }),
    ...cap,
    part(new THREE.BoxGeometry(1.62, 0.08, 1.42), gd, { p: [0, 0.5, 0] }),                            // gold trim between steps
    part(new THREE.CylinderGeometry(0.15, 0.2, top - 1.0, 12), sc, { p: [0, 1.0 + (top - 1.0) / 2, 0] }),   // limestone pole
    part(new THREE.CylinderGeometry(0.34, 0.24, 0.3, 12), gd, { p: [0, top + 0.1, 0] }),              // gold capital
    part(new THREE.CylinderGeometry(0.24, 0.32, 0.14, 12), gl, { p: [0, top - 0.12, 0] }),
    part(new THREE.BoxGeometry(1.45, 0.09, 0.09), gd, { p: [-0.62, SUN_TOTEM.bannerY + 0.02, 0] }), // banner crossbar
  ];
  for (let i = 0; i < 5; i++) {                                                                      // gold bands up the pole
    const y = 1.35 + i * (top - 1.6) / 4;
    body.push(part(new THREE.CylinderGeometry(0.21, 0.21, 0.11, 12), gd, { p: [0, y, 0] }));
    if (i < 4) body.push(part(new THREE.BoxGeometry(0.08, 0.3, 0.04), 0x137a5c, { p: [0, y + 0.5, 0.18] }));  // jade glyph notches
  }
  const sun = [part(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 24), gd, { r: [Math.PI / 2, 0, 0] }),
    part(new THREE.CylinderGeometry(0.4, 0.4, 0.2, 20), gl, { r: [Math.PI / 2, 0, 0] })];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, L = i % 2 ? 0.34 : 0.5;
    sun.push(part(new THREE.ConeGeometry(0.12, L, 4), gd, { p: [Math.cos(a) * (0.72 + L / 2), Math.sin(a) * (0.72 + L / 2), 0], r: [0, 0, a - Math.PI / 2] }));
  }
  const G = { body: bake(body), sun: bake(sun) };
  _goalGeos.set(key, G);
  return G;
}

let _shaftTex = null, _glowTex = null, _ringTex = null;
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData.persistent = true; return t; }
function shaftTexture() {
  return (_shaftTex ??= canvasTex(64, 256, (x, w, h) => {
    const img = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = i / (w - 1) - 0.5, v = j / (h - 1);                    // v = 0 top
      const a = Math.max(0, 1 - Math.abs(u) * 2) ** 1.4 * (v ** 0.75);
      const o = (j * w + i) * 4; img.data[o] = 255; img.data[o + 1] = 222; img.data[o + 2] = 140; img.data[o + 3] = a * 255;
    }
    x.putImageData(img, 0, 0);
  }));
}
function glowTexture() {
  return (_glowTex ??= canvasTex(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 63);
    g.addColorStop(0, 'rgba(255,236,160,1)'); g.addColorStop(0.35, 'rgba(255,200,80,0.55)'); g.addColorStop(1, 'rgba(255,180,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }));
}
function ringTexture() {
  return (_ringTex ??= canvasTex(256, 256, (x) => {
    x.translate(128, 128);
    x.strokeStyle = 'rgba(120,255,210,0.95)'; x.lineWidth = 7;
    x.beginPath(); x.arc(0, 0, 112, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 92, 0, Math.PI * 2); x.stroke();
    x.fillStyle = 'rgba(120,255,210,0.95)';
    for (let i = 0; i < 12; i++) {                       // step-fret glyph marks between the rings
      x.save(); x.rotate((i / 12) * Math.PI * 2);
      x.fillRect(-10, -106, 20, 5); x.fillRect(-10, -106, 5, 12); x.fillRect(5, -99, 5, 7);
      x.restore();
    }
  }));
}

/** Goal Sun Totem visual. Returns { group, banner, sun, update(t) }. */
export function createSunTotem({ biome = null } = {}) {
  const ped = pedestalOf(biome);
  const G = sunTotemGeo(ped);
  const group = new THREE.Group();
  const body = new THREE.Mesh(G.body, bakedMat());
  body.castShadow = true; body.receiveShadow = true;
  const sunMat = toonMaterial({ vertexColors: true, rim: 1.0, rimColor: 0xfff2b0, spec: 0.7, emissive: 0xc86a00, emissiveIntensity: 0.4 });
  const sunY = SUN_TOTEM.sunY - (ped?.sunDrop ?? 0);
  const sun = new THREE.Mesh(G.sun, sunMat); sun.position.y = sunY; sun.scale.setScalar(ped?.sunScale ?? 0.8); sun.castShadow = true;
  const banner = createBanner({ mode: 'hang', w: 1.05, h: 1.0, active: 1, amp: 0.08, speed: 3.2, sat: ped?.banner[0] ?? 1, val: ped?.banner[1] ?? 1, dye: ped?.dye ?? null });
  banner.position.set(-0.78, SUN_TOTEM.bannerY, 0);
  group.add(body, sun, banner);
  addOutlines(group, 0x2a1400, 0.02);
  // glow halo behind the sun, a light shaft rising from the totem and a glyph ring on the ground (all additive)
  const add = (map, opacity) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const hs = 3.6 * (ped?.halo ?? 1);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(hs, hs), add(glowTexture(), 0.4));
  halo.position.set(0, sunY, -0.45); halo.renderOrder = 3;
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 22), add(shaftTexture(), 0.6));
  shaft.position.set(0, 11 - 0.2, -0.9); shaft.renderOrder = 3;
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), add(ringTexture(), 0.7));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; ring.renderOrder = 3;
  for (const m of [halo, shaft, ring]) { m.userData.noOutline = true; m.castShadow = false; }
  group.add(halo, shaft, ring);
  return {
    group, banner, sun,
    update(t, taken = false) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      sunMat.emissiveIntensity = 0.3 + pulse * 0.3 + (taken ? 0.3 : 0);
      sun.rotation.z = t * 0.6;
      halo.material.opacity = 0.28 + pulse * 0.2;
      halo.scale.setScalar(0.95 + pulse * 0.1);
      shaft.material.opacity = (taken ? 0.9 : 0.55) + pulse * 0.2;
      ring.rotation.z = t * 0.35;
      ring.material.opacity = 0.45 + pulse * 0.35;
    },
  };
}
