// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/waterfallJungle.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Jungle waterfall (artist B) — replaces the bright cyan src/render/waterfall.js ribbon in the backdrop.
// Same call shape as createWaterfall() so it is a drop-in:
//   createJungleWaterfall({ width, height, position /* centre of the lip */, seed, tier }) → { group, update(t), dispose() }
//
// Art direction (critic round 2): a waterfall in the BACK plane must never be the brightest, most saturated thing
// on screen. So:
//   • graded like the 'back' layer: dark jade core, pale jade streaks, white ONLY at the lip and the impact
//   • no alpha holes, no torn bands — alpha is continuous (0.7..0.95) with soft, feathered, flickering side edges
//   • aerial perspective: the jungle height fog (patched fog chunks) + in-scatter is applied like every mesh
//   • the result is capped in display space: value ≤ 0.85, saturation ≤ 0.5
//   • base: 3 soft billboard mist cards (one draw) — a rising plume + spray specks that catch the sun on the
//     upper-left side; the water shader draws the churning foam ring (kind-1 shore circle) under it
//   • round 3 (critic r3 #6): horizontal STEP BANDS scroll down with the water (bright front, thinning tail),
//     a rolled LIP crest with a darker under-curl, a darker translucent core (the cliff shows through), the
//     mid-section is the dimmest part and the base plume the brightest
// Draw calls: 2 per fall (ribbon + plume), both frustum-culled with honest bounds.
import * as THREE from 'three';
import { ENV, VISUAL_SUN, NOISE_GLSL } from './envCommon.js';
import { sharedUniforms } from '../materials.js';

// display-space clamp shared by ribbon + plume (value ≤ uCap.x, saturation ≤ uCap.y)
const CAP_GLSL = /* glsl */`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`;

const ribbonVert = /* glsl */`
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const ribbonFrag = /* glsl */`
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${NOISE_GLSL}
${CAP_GLSL}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                     // 0 at the lip -> 1 at the impact
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  float flow = y * 0.5 + v * v * uSize.y * 0.35 - uTime * 2.6;   // accelerating fall
  float side = abs(u - 0.5) * 2.0;

  // soft feathered sides (wobbling, a little narrower at the lip, spreading at the base)
  float en = evn(vec2(u * 4.0 + step(0.5, u) * 9.0 + uSeed, flow * 0.35));
  float edge = 0.78 + 0.16 * en + 0.06 * smoothstep(0.5, 1.0, v);
  float aa = max(fwidth(side), 1e-3) * 1.5;
  float feather = 1.0 - smoothstep(edge - 0.16 - aa, edge + aa, side);

  // strands: shorter than before (critic r3 #6: the ribbon read as a motion-blurred smear)
  float s1 = evn(vec2(x * 2.2 + uSeed, flow * 0.32));
  float s2 = evn(vec2(x * 6.5 + 13.0 + uSeed, flow * 0.7));
  float streak = s1 * 0.6 + s2 * 0.4;
  float st = smoothstep(0.42, 0.72, streak);

  // STEP BANDS: horizontal break-up fronts scrolling down with the water — a bright leading edge, then the sheet
  // thins a little behind it. Each front is broken into segments (steps) and only gently bowed, so they read as
  // water tumbling down ledges, never as ladder rungs or diagonal waves.
  float bph = flow * 0.3 + (evn(vec2(x * 0.7 + uSeed, 3.0)) - 0.5) * 0.35;
  float bid = floor(bph);
  float b = fract(bph);
  float seg = smoothstep(0.32, 0.5, evn(vec2(x * 1.6 + bid * 3.7 + uSeed, bid * 1.3)));
  float front = smoothstep(0.0, 0.035, b) * (1.0 - smoothstep(0.035, 0.28, b)) * seg;
  float thin = smoothstep(0.45, 0.95, b) * seg;
  float bandsOn = smoothstep(0.06, 0.16, v) * (1.0 - smoothstep(0.82, 0.95, v));

  // LIP: the water rolls over the rock edge (bright rounded crest), then a darker under-curl just below it
  float lipN = (s2 - 0.5) * 0.02;
  float lip = 1.0 - smoothstep(0.012, 0.05, v + lipN);
  float lipHi = exp(-pow((v + lipN - 0.018) / 0.012, 2.0));
  float underCurl = smoothstep(0.035, 0.06, v + lipN) * (1.0 - smoothstep(0.07, 0.14, v + lipN));

  // colour: dark translucent jade core, pale strands and step fronts; white only at the lip and the impact
  vec3 col = mix(uCore, uStreak, st * 0.75);
  col = mix(col, uStreak * 1.15, front * bandsOn * 0.7);
  col *= 1.0 - thin * bandsOn * 0.12;
  float mid = smoothstep(0.1, 0.3, v) * (1.0 - smoothstep(0.72, 0.9, v));
  col *= mix(1.0, 0.78, mid);                                     // the mid-section is the dimmest part
  col *= 1.0 - underCurl * 0.35;
  float impact = smoothstep(0.8, 0.97, v + (streak - 0.5) * 0.12);
  col = mix(col, uFoam, max(lip * 0.75 + lipHi * 0.25, impact * 0.9));
  // roundness + sun from the upper-left: the left flank catches warm light, the right one falls into shade
  col *= mix(0.74, 1.0, 1.0 - side * side);
  float sunSide = smoothstep(0.1, -0.9, (u - 0.5) * 2.0);
  col = mix(col, col * uWarm * 1.15, sunSide * 0.3);

  // alpha: a darker, more translucent core lets the cliff show through slightly; strands / fronts / lip / impact
  // are denser. Continuous (no holes).
  float a = mix(0.7, 0.92, st);
  a = max(a, front * bandsOn * 0.95);
  a *= 1.0 - thin * bandsOn * 0.12;
  a = max(a, max(lip, impact) * 0.95);
  a *= feather * smoothstep(0.0, 0.012, v) * (1.0 - smoothstep(0.93, 1.0, v) * 0.6);

  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  // cap: the ribbon body stays dim, only the lip and the impact approach the plume's brightness
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, vec2(mix(uCap.x * 0.84, uCap.x, max(lip, impact)), uCap.y));
}`;

// ---------------------------------------------------------------- base mist plume (billboards)
const plumeVert = /* glsl */`
attribute vec4 aCard;    // corner x (-1..1), corner y (0..1), seed, size scale
attribute vec2 aSize;    // half width, height
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = vec2(aCard.x, aCard.y);
  vCard = aCard.zw;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec4 mvPosition = viewMatrix * w;
  mvPosition.xy += vec2(aCard.x * aSize.x, aCard.y * aSize.y);
  vWPos = (inverse(viewMatrix) * mvPosition).xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const plumeFrag = /* glsl */`
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${NOISE_GLSL}
${CAP_GLSL}
void main() {
  float seed = vCard.x;
  vec2 p = vUv;                                     // x -1..1, y 0..1 (bottom = water)
  float n = efbm3(vec2(p.x * 1.6 + seed * 7.0, p.y * 1.4 - uTime * 0.22 + seed));
  float n2 = evn(vec2(p.x * 4.0 - uTime * 0.1 + seed * 3.0, p.y * 3.5 - uTime * 0.5));
  // soft dome: wide at the water, billowing, fading upward
  float r = length(vec2(p.x * (1.0 + p.y * 0.2), (p.y - 0.12) * 1.25));
  float body = 1.0 - smoothstep(0.35, 1.0, r + (n - 0.5) * 0.55);
  float a = body * (0.55 + 0.45 * n2) * smoothstep(0.0, 0.08, p.y);
  // spray specks: tiny bright droplets flung up and out, strongest low on the sun side
  vec2 sp = vec2(p.x * 18.0, p.y * 12.0 - uTime * 2.4 - seed * 5.0);
  vec2 ci = floor(sp);
  float h = eh21(ci + seed * 31.0);
  vec2 f = fract(sp) - 0.5 - (eh22(ci) - 0.5) * 0.6;
  float speck = step(0.8, h) * (1.0 - smoothstep(0.05, 0.16, length(f))) * (1.0 - smoothstep(0.1, 0.7, p.y)) * body;
  // colour: cool mist, warm on the sun (left) side and where it is thin, bright spray
  float warm = smoothstep(0.6, -1.0, p.x) * 0.7 + (1.0 - body) * 0.3;
  vec3 col = mix(uCool, uWarm, clamp(warm, 0.0, 1.0));
  col = mix(col, uSpray, body * body * 0.55);        // dense, sunlit core of the plume: whitest part of the fall
  col = mix(col, uSpray, speck);
  a = clamp(a * vCard.y + speck * 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, uCap);
}`;

/** Ribbon: u across, v down. Arcs outward from the lip, slightly convex across; overshoots the waterline a bit. */
function ribbonGeometry(width, height, reach) {
  const sx = 8, sy = 36;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= sy; j++) {
    const v = j / sy, vv = v * 1.02;
    for (let i = 0; i <= sx; i++) {
      const u = i / sx, c = 2 * u - 1;
      pos.push(c * 0.5 * width * (1 + 0.22 * vv), -vv * height, reach * Math.sqrt(vv) + 0.16 * width * 0.5 * (1 - c * c));
      uv.push(u, 1 - v);
    }
  }
  for (let j = 0; j < sy; j++) for (let i = 0; i < sx; i++) {
    const a = j * (sx + 1) + i, b = a + 1, c = a + sx + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeBoundingSphere();
  return g;
}

function plumeGeometry(cards) {
  const pos = [], card = [], size = [], idx = [];
  cards.forEach((c, k) => {
    const corners = [[-1, 0], [1, 0], [-1, 1], [1, 1]];
    for (const [cx, cy] of corners) { pos.push(c.x, c.y, c.z); card.push(cx, cy, c.seed, c.a); size.push(c.hw, c.h); }
    const b = k * 4;
    idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aCard', new THREE.Float32BufferAttribute(card, 4));
  g.setAttribute('aSize', new THREE.Float32BufferAttribute(size, 2));
  g.setIndex(idx);
  const R = Math.max(...cards.map((c) => Math.hypot(c.hw, c.h))) + 1;
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, cards[0].y + R * 0.4, cards[0].z), R * 1.2);
  return g;
}

/**
 * @param {{width?:number, height?:number, position?:THREE.Vector3, seed?:number, tier?:'low'|'med'|'high',
 *          cap?:[number, number]}} o
 * @returns {{group:THREE.Group, update(t:number):void, dispose():void, base:THREE.Vector3}}
 */
export function createJungleWaterfall(o = {}) {
  const width = o.width ?? 4, height = o.height ?? 24, seed = o.seed ?? 1;
  const group = new THREE.Group();
  group.name = 'env-waterfall';
  group.position.copy(o.position ?? new THREE.Vector3());
  const reach = Math.min(1.4, 0.05 * height + 0.3);
  const C = (h) => new THREE.Color(h);
  const cap = new THREE.Vector2(...(o.cap ?? [0.85, 0.5]));
  const fogU = () => THREE.UniformsUtils.clone(THREE.UniformsLib.fog);

  const ribbonMat = new THREE.ShaderMaterial({
    name: 'JungleWaterfall',
    uniforms: {
      ...fogU(),
      uTime: sharedUniforms.uTime, uSeed: { value: seed * 17.1 },
      uSize: { value: new THREE.Vector2(width, height) }, uCap: { value: cap },
      uCore: { value: C(0x2e5f58) }, uStreak: { value: C(0x9cc2b4) }, uFoam: { value: C(0xe4ece2) }, uWarm: { value: C(0xffd9a0) },
    },
    vertexShader: ribbonVert, fragmentShader: ribbonFrag,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true,
  });
  const ribbon = new THREE.Mesh(ribbonGeometry(width, height, reach), ribbonMat);
  ribbon.name = 'env-waterfall-ribbon';
  ribbon.renderOrder = 2;          // same bucket as the mist sheets → sorted back-to-front with them
  group.add(ribbon);

  // base plume: a wide low dome + two narrower rising puffs (the sun-side one taller)
  const baseY = -height, bz = reach + 0.6;
  const cards = [
    { x: 0, y: baseY - 0.3, z: bz + 0.4, hw: width * 1.35, h: width * 1.25, seed: seed * 1.3, a: 0.75 },
    { x: -width * 0.35, y: baseY - 0.2, z: bz + 0.9, hw: width * 0.8, h: width * 1.6, seed: seed * 2.7 + 5, a: 0.6 },
    { x: width * 0.4, y: baseY - 0.2, z: bz + 1.2, hw: width * 0.65, h: width * 1.05, seed: seed * 3.9 + 11, a: 0.5 },
  ];
  if (o.tier === 'low') cards.length = 1;
  const plumeMat = new THREE.ShaderMaterial({
    name: 'JungleWaterfallPlume',
    uniforms: {
      ...fogU(),
      uTime: sharedUniforms.uTime, uCap: { value: new THREE.Vector2(0.92, 0.3) },   // the plume is the brightest part of the fall
      uCool: { value: C(ENV.mistCool) }, uWarm: { value: C(ENV.mistWarm) }, uSpray: { value: C(0xfff4dc) },
    },
    vertexShader: plumeVert, fragmentShader: plumeFrag,
    transparent: true, depthWrite: false, fog: true,
  });
  const plume = new THREE.Mesh(plumeGeometry(cards), plumeMat);
  plume.name = 'env-waterfall-plume';
  plume.renderOrder = 2;
  group.add(plume);

  return {
    group, ribbon, plume,
    base: new THREE.Vector3(group.position.x, group.position.y - height, group.position.z + reach),
    update() {},   // animated by sharedUniforms.uTime
    dispose() { ribbon.geometry.dispose(); ribbonMat.dispose(); plume.geometry.dispose(); plumeMat.dispose(); },
  };
}

/** Drop-in alias with src/render/waterfall.js' signature ({width, height, position, seed}). */
export const createWaterfall = createJungleWaterfall;
