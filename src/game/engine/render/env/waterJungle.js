// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/waterJungle.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Jungle water (1 draw call): a dark jade basin that reflects the canopy, not an empty turquoise sea.
//   • depth colour: a thin shallow-teal band hugging every shore → mid → very dark jade in the open
//   • cheap planar "reflection" (no extra pass): near water mirrors the DARK canopy silhouettes (trunk streaks,
//     crown blobs); only far, grazing water picks up the pale mist; sky gaps are rare and narrow
//   • value cap: outside the glint band / light pools the water never exceeds ≈0.55 display value (critic r2 #6:
//     the old golden sky reflection turned the near water into a beige plank floor)
//   • light: narrow, bright sun column + twinkling glints under the sun; warm LIGHT POOLS where the god rays land
//     (rays.pools → setPools) with a sparkle band across them; a faint scrolling dapple cookie on the near water
//   • animated ripples (sum of travelling waves + noise) bend the reflection; insect/drip ring ripples
//   • foam at every shore: gameplay pillars (boxes), props standing in the water and waterfall bases
//     (circles; kind 1 = churning white water with breathing rings). Up to 20 boxes + 20 circles are
//     streamed to the GPU each frame, nearest to the camera first.
//   • MIST LYING ON THE WATER (critic r3 #1): a view-depth term (patchy, drifting, cool jade; warm only in the
//     sun's cone and inside light pools) replaces the old vertical mist bands — continuous, so no seam can
//     cross the water, and nothing standing in the basin gets a pale skirt.
//   • foam (critic r3 #2/#3): rounded boxes, world-noise-wobbled outlines (never a ruled edge or a perfect
//     ellipse), a broken contact line that fades under the waterfall churn, a faint 30-40 % offshore ring
//     (none on low); light pools are additive warm glitter on the existing ripples, not an opaque fill (#4).
//   • fogged by the jungle height fog like everything else.
import * as THREE from 'three';
import { ENV, VISUAL_SUN, NOISE_GLSL } from './envCommon.js';
import { sharedUniforms } from '../materials.js';

const MAX_BOX = 20, MAX_CIRC = 20, MAX_POOLS = 8;

const vert = /* glsl */`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const frag = /* glsl */`
#define MAX_BOX ${MAX_BOX}
#define MAX_CIRC ${MAX_CIRC}
#define MAX_POOLS ${MAX_POOLS}
uniform vec4 uPools[MAX_POOLS];  // god-ray landings: x, z, half width, intensity
uniform int uNPools;
uniform float uTime;
uniform vec4 uBoxes[MAX_BOX];   // x0, z0, x1, z1
uniform float uBoxR[MAX_BOX];   // corner radius
uniform vec4 uCircs[MAX_CIRC];  // x, z, r, kind
uniform int uNBox, uNCirc;
uniform vec3 uDeep, uMid, uShallow, uReflCanopy, uReflMist, uFoam, uSunGlow, uSunCore, uWarmSky;
uniform vec3 uSun;
uniform float uDetail, uLowMist;
uniform vec3 uMistCool, uMistWarm;
varying vec3 vWPos;
#include <fog_pars_fragment>
${NOISE_GLSL}
float sminw(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float boxDist(vec2 p, vec4 b, float r) {
  vec2 c = (b.xy + b.zw) * 0.5, e = (b.zw - b.xy) * 0.5;
  r = min(r, min(e.x, e.y));
  vec2 q = abs(p - c) - (e - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// returns x = distance to any shore, y = churn weight (waterfall bases)
vec2 shore(vec2 p) {
  float d = 1e4, churn = 0.0;
  for (int i = 0; i < MAX_BOX; i++) { if (i >= uNBox) break; d = sminw(d, boxDist(p, uBoxes[i], uBoxR[i]), 0.35); }
  for (int i = 0; i < MAX_CIRC; i++) {
    if (i >= uNCirc) break;
    vec4 c = uCircs[i];
    float dc = length((p - c.xy) * vec2(1.0, 1.25)) - c.z;
    if (c.w > 0.5) { churn = max(churn, 1.0 - smoothstep(0.0, c.z * 2.2 + 2.0, dc)); d = sminw(d, dc, 0.35); }
    else d = sminw(d, dc + (evn(p * 0.55 + c.xy * 0.37) - 0.5) * min(c.z, 3.0) * 0.45, 0.35);   // never a perfect ellipse
  }
  return vec2(d, churn);
}
vec2 rippleGrad(vec2 p, float t) {
  vec2 g = vec2(0.0), k;
  k = vec2(0.9, 0.35);  g += 0.09 * k * cos(dot(k, p) + t * 1.3);
  k = vec2(-0.45, 1.3); g += 0.07 * k * cos(dot(k, p) + t * 1.7);
  k = vec2(1.9, -0.8);  g += 0.05 * k * cos(dot(k, p) - t * 2.3);
  k = vec2(0.6, 2.6);   g += 0.04 * k * cos(dot(k, p) + t * 2.9);
  k = vec2(-2.7, 1.2);  g += 0.03 * k * cos(dot(k, p) - t * 3.4);
  vec2 q = p * vec2(0.9, 1.6) + vec2(t * 0.15, -t * 0.05);
  g += (vec2(evn(q), evn(q + 17.3)) - 0.5) * 0.12;
  return g;
}
// expanding drip/insect rings on a sparse cell grid
float drips(vec2 p, float t) {
  vec2 cp = p / 3.2;
  vec2 ci = floor(cp);
  vec2 cf = fract(cp);
  float h = eh21(ci + 3.7);
  float period = 3.0 + h * 4.0;
  float ph = fract(t / period + h * 9.1);
  vec2 c0 = 0.25 + 0.5 * eh22(ci + floor(t / period + h * 9.1));
  float r = length((cf - c0) * vec2(1.0, 1.6)) * 3.2;
  float rad = ph * 1.4;
  float ring = smoothstep(0.08, 0.0, abs(r - rad)) * (1.0 - ph) * step(0.45, h);
  return ring;
}
void main() {
  vec2 p = vWPos.xz;
  float t = uTime;
  vec3 toCam = cameraPosition - vWPos;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float detail = (1.0 - smoothstep(35.0, 110.0, dist)) * uDetail;

  vec2 sh = shore(p);
  float d = sh.x, churn = sh.y;
  float wob = evn(p * 0.6 + vec2(t * 0.2, -t * 0.15)) * 2.0 - 1.0;
  float dw = d + wob * 0.25 + (evn(p * 0.23 + 4.1) - 0.5) * 0.5;   // low-frequency wander: no ruled edges

  // ripples bend the surface; fade with distance (and flatten near foam)
  vec2 g = rippleGrad(p, t) * mix(0.12, 0.32, detail);
  g += (vec2(evn(p * 2.3 + t * 0.6), evn(p * 2.3 - t * 0.5 + 9.0)) - 0.5) * churn * 0.9;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

  // --- body colour: dark jade, shallow teal only in a thin band at the shores
  vec3 col = mix(uShallow, uMid, smoothstep(0.05, 1.6, dw));
  col = mix(col, uDeep, smoothstep(1.2, 7.0, dw));
  col *= 0.9 + 0.2 * evn(p * 0.05 + 3.0);

  // --- planar reflection approximation (no extra pass)
  // near water mirrors the DARK canopy silhouettes standing over it (trunks = vertical streaks, crowns = blobs);
  // only far, grazing water may pick up the pale mist; sky gaps are rare, narrow and warm only near the sun column.
  vec3 R = reflect(-V, N);
  float re = R.y;
#ifdef WATER_LITE
  float trunk = evn(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#else
  float trunk = efbm3(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#endif
  vec3 canopy = uReflCanopy * (0.45 + 0.75 * smoothstep(0.35, 0.75, trunk));
  float farW = smoothstep(45.0, 120.0, dist);
  float gaps = smoothstep(0.7, 0.85, evn(vec2(p.x * 0.12 + R.x * 2.0, re * 5.0 + 1.3))) * (0.35 + 0.65 * farW);
  vec2 rxz = normalize(R.xz + 1e-5), sxz = normalize(uSun.xz);
  float sunAz = pow(max(dot(rxz, sxz), 0.0), 120.0);
  canopy = mix(canopy, mix(uReflMist * 0.8, uWarmSky, sunAz), gaps * 0.4);
  vec3 mistR = mix(uReflMist, uWarmSky, sunAz * 0.5);
  vec3 refl = mix(canopy, mistR, (1.0 - smoothstep(0.0, 0.06, re)) * farW);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.2 + 0.7 * pow(1.0 - ndv, 4.0);
  col = mix(col, refl, fres);

  // --- dappled canopy light (scrolling leaf-shadow cookie) — only a gentle warm lift on the near water
  float dap = smoothstep(0.55, 0.75, evn(p * vec2(0.42, 0.7) + vec2(t * 0.03, -t * 0.02)) * 0.7 + evn(p * 1.3 - t * 0.05) * 0.3);
  col += uSunGlow * dap * 0.035 * detail;

  // never lighter than ~0.55 display value outside the glint band / light pools (linear ≈ 0.26)
  {
    float mx = max(col.r, max(col.g, col.b));
    col *= min(1.0, 0.26 / max(mx, 1e-4));
  }

  // --- god-ray light pools (critic r3 #4): NOT a fill — additive warm light that only rides the ripple crests
  // (so the existing water detail shows through), with a soft, noise-broken edge; the glitter below does the rest
  float pool = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 q = uPools[i];
    vec2 dq = (p - q.xy) / vec2(q.z * 1.25 + 0.4, q.z * 0.7 + 0.8);
    float e = dot(dq, dq) + (efbm3(p * 0.9 + vec2(t * 0.08, 0.0)) - 0.5) * 0.9;
    pool = max(pool, (1.0 - smoothstep(0.2, 1.0, e)) * q.w);
  }
  {
    float crest = smoothstep(0.08, 0.22, dot(g, normalize(vec2(-0.6, 0.8))) + (evn(p * 3.1 - t * 0.4) - 0.5) * 0.18);
    col += uSunCore * pool * (0.008 + 0.06 * crest);   // pale gold on the crests only (tan fill read as sand)
  }

  // --- sun column + glints: narrow and bright under the sun, sparkling inside the light pools
  // (the column is mostly glitter: a continuous band read as a beige plank floor at x6 — critic r2 #6)
  float column = pow(max(dot(rxz, sxz), 0.0), 900.0) * smoothstep(0.5, 0.05, re);
  float lobe = pow(max(dot(R, uSun), 0.0), 600.0);
  col += uSunGlow * (column * 0.07 + lobe * 0.35);
  {
    vec2 sp = p / vec2(0.55, 0.3);
    vec2 ci = floor(sp), cf = fract(sp) - 0.5;
    float hr = eh21(ci);
    vec2 dd = cf - (eh22(ci + 7.7) - 0.5) * 0.5;
    float tw = pow(max(0.0, sin(t * (1.5 + 2.5 * hr) + hr * 60.0)), 12.0);
    float star = max(0.0, 1.0 - length(dd * vec2(1.0, 2.2)) * 5.0);
    float resolve = smoothstep(2.0, 6.0, 1.0 / max(fwidth(sp.y), 1e-4));
    col += uSunCore * star * tw * resolve * (column * 5.0 + lobe * 3.0 + pool * 1.6 + 0.03 * detail);
  }

  // --- drip rings (near-mid only)
#ifndef WATER_LITE
  float dr = drips(p, t) * detail * smoothstep(0.8, 2.0, dw);
  col = mix(col, uReflMist, dr * 0.35);
#endif

  // --- foam: contact line + broken offshore line + churn at waterfall bases
  float aa = max(fwidth(dw), 1e-3);
  float lap = 0.18 + 0.1 * sin(t * 1.4 + wob * 2.0);
  // contact line: a broken band hugging the (wobbled) footprint, fading under the waterfall churn
  float foamA = (1.0 - smoothstep(lap - aa * 1.5, lap + aa * 1.5 + 0.06, dw)) * smoothstep(-0.45, -0.1, dw);   // a band, never a filled disc
  foamA *= smoothstep(0.34, 0.54, evn(p * 1.6 + vec2(t * 0.12, -t * 0.05)) * 0.75 + evn(p * 4.3 - t * 0.2) * 0.25);
  foamA *= 1.0 - smoothstep(0.12, 0.5, churn);
  foamA *= mix(0.45, 0.7, detail);   // r5: softer (the low-tier ring around islets read as a white outline)
  // offshore ring: faint, only 30-40 % of it survives, dim (never a drawn target outline); none on low
  float foamB = 0.0;
#ifndef WATER_LITE
  float rB = 0.75 + 0.15 * sin(t * 0.9 + p.x * 0.3) + 0.12 * wob;
  foamB = (1.0 - smoothstep(0.05, 0.1 + aa, abs(dw - rB))) * smoothstep(0.6, 0.7, evn(p * 0.8 + vec2(t * 0.1, 0.0)) * 0.7 + evn(p * 2.6 - t * 0.15) * 0.3);
  foamB *= 1.0 - smoothstep(0.1, 0.4, churn);
#endif
  float glow = (1.0 - smoothstep(0.0, 0.9, dw)) * smoothstep(-0.6, 0.0, dw) * 0.22;
  vec2 cp = p * 1.4 + vec2(0.0, t * 0.9);
  float churnN = churn > 0.001 ? efbm3(cp) : 0.0;
  float foamC = smoothstep(0.62 - churn * 0.35, 0.7 - churn * 0.35, churnN) * churn;
  float rings = churn * smoothstep(0.1, 0.0, abs(fract(d * 0.35 - t * 0.35) - 0.5) - 0.38) * 0.7;
  col = mix(col, mix(uShallow, uFoam, 0.4), glow * detail);
  col = mix(col, uFoam * 0.45, foamB * 0.35 * detail);        // ≤ 0.7 display value, 0.35 opacity
  col = mix(col, uFoam * 0.72, foamA);                         // contact line: soft off-white, never a UI stroke
  float foam = clamp(max(foamC, rings), 0.0, 1.0);
  col = mix(col, uFoam, foam * mix(0.55, 0.92, detail));

  // --- mist lying on the water: a continuous view-depth term (replaces the vertical bands: no seams)
  {
    float md = smoothstep(16.0, 85.0, dist);
    float patchy = efbm3(p * vec2(0.045, 0.09) + vec2(t * 0.012, -t * 0.004));
    float m = md * mix(0.35, 1.0, smoothstep(0.3, 0.75, patchy)) * uLowMist;
    vec3 v = -V;
    float s = max(dot(v, uSun), 0.0);
    // gold only right under the sun, and a pale luminous gold-jade, never a tan fill (critic r4: sand reflections)
    float warm = clamp(pow(s, 60.0) * 0.5 + pool * 0.35, 0.0, 1.0);
    col = mix(col, mix(uMistCool, uMistWarm, warm), m);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#ifdef USE_FOG
  // aerial perspective on the water with a COOLER haze than the air (the warm in-scatter is kept for the air)
  {
    // r3: the cool (distance-graded teal) half of the in-scatter, only a quarter of the warm cone (khaki)
    vec3 coolF = mix(linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb, fogColor, smoothstep(45.0, 150.0, vFogDepth));
    // pass2 r2: the near water read as saturated cyan (hue ≈180°, sat 0.7) — pull the water's haze toward jade
    coolF *= vec3(0.92, 1.0, 0.82);
    vec3 fc = mix(coolF, jfColor(vFogWorld), 0.12);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, jfAmount(vFogWorld, vFogDepth) * 0.9);
  }
#endif
}`;

/**
 * @param {object} o
 * @param {number} [o.waterY=-3.2]
 * @param {number} [o.zNear=6]    front edge (toward the camera)
 * @param {number} [o.zFar=-560]  back edge (behind the far canopy wall)
 * @param {number} [o.width=1200]
 * @param {'low'|'med'|'high'} [o.tier]
 */
export function createJungleWater(o = {}) {
  const waterY = o.waterY ?? -3.2;
  // far edge pushed out to ~0.6° under the horizon so the sky's far-shore forest line meets it (critic r4: ruler horizon)
  const zNear = o.zNear ?? 6, zFar = o.zFar ?? -560, width = o.width ?? 1200;
  const geo = new THREE.PlaneGeometry(width, zNear - zFar, 4, 8);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, (zNear + zFar) / 2);
  const C = (h) => new THREE.Color(h);
  const boxes = [], circs = [];
  for (let i = 0; i < MAX_BOX; i++) boxes.push(new THREE.Vector4(1e5, 1e5, 1e5, 1e5));
  for (let i = 0; i < MAX_CIRC; i++) circs.push(new THREE.Vector4(1e5, 1e5, 0.1, 0));
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    uBoxes: { value: [] }, uCircs: { value: [] }, uNBox: { value: 0 }, uNCirc: { value: 0 }, uPools: { value: [] }, uNPools: { value: 0 },
    uDeep: { value: C(ENV.waterDeep) }, uMid: { value: C(ENV.waterMid) }, uShallow: { value: C(ENV.waterShallow) },
    uReflCanopy: { value: C(ENV.waterReflCanopy) }, uReflMist: { value: C(ENV.waterReflMist) }, uFoam: { value: C(ENV.foam) },
    uSunGlow: { value: C(ENV.sunGlow) }, uSunCore: { value: C(ENV.sunCore) }, uWarmSky: { value: C(0xdfe6b2) }, // pale gold-jade (critic r4: the value cap turned hot gold into tan)
    uSun: { value: VISUAL_SUN.clone() }, uDetail: { value: o.tier === 'low' ? 0.6 : 1.0 },
    uLowMist: { value: o.lowMist ?? 0.3 }, uMistCool: { value: C(ENV.waterMist ?? ENV.mistCool) }, uMistWarm: { value: C(0xd9ecc4) },
    uBoxR: { value: [] },
  }]);
  uniforms.uTime = sharedUniforms.uTime;
  uniforms.uBoxes.value = boxes;
  const boxR = new Array(MAX_BOX).fill(0.3);
  uniforms.uBoxR.value = boxR;
  uniforms.uCircs.value = circs;
  const poolV = [];
  for (let i = 0; i < MAX_POOLS; i++) poolV.push(new THREE.Vector4(1e5, 1e5, 1, 0));
  uniforms.uPools.value = poolV;
  let allPools = [];
  const material = new THREE.ShaderMaterial({ name: 'JungleWater', uniforms, vertexShader: vert, fragmentShader: frag, fog: true, defines: o.tier === 'low' ? { WATER_LITE: 1 } : {} });
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'env-water';
  mesh.position.y = waterY;
  mesh.frustumCulled = false;

  const allBoxes = [], allCircs = [];
  const maxBox = o.tier === 'low' ? 10 : MAX_BOX, maxCirc = o.tier === 'low' ? 10 : MAX_CIRC;
  let lastX = NaN;
  const api = {
    mesh, material,
    /** Axis-aligned footprint of something standing in the water (world x0,z0,x1,z1), rounded by `radius`. */
    addShoreBox(x0, z0, x1, z1, radius = 0.3) { allBoxes.push({ x0, z0, x1, z1, r: radius, cx: (x0 + x1) / 2 }); lastX = NaN; },
    /** Round footprint; kind 1 = waterfall base (churning white water). */
    addShoreCircle(x, z, r, kind = 0) { allCircs.push({ x, z, r, kind, cx: x }); lastX = NaN; },
    /** God-ray landing points on the water ({x, z, w, i}); nearest MAX_POOLS are streamed. */
    setPools(list) { allPools = list.slice(); lastX = NaN; },
    /** The pools currently streamed to the GPU (nearest first) — the mist bands light the same ones. */
    visiblePools: [],
    update(camX) {
      mesh.position.x = Math.round(camX / 4) * 4;
      if (Math.abs(camX - lastX) < 1) return;
      lastX = camX;
      const ps = allPools.filter((q) => Math.abs(q.x - camX) < 40 + Math.max(0, -q.z) * 0.75).sort((a, b) => Math.abs(a.x - camX) - Math.abs(b.x - camX)).slice(0, MAX_POOLS);
      for (let i = 0; i < MAX_POOLS; i++) { const q = ps[i]; if (q) poolV[i].set(q.x, q.z, q.w, q.i); else poolV[i].set(1e5, 1e5, 1, 0); }
      uniforms.uNPools.value = ps.length;
      api.visiblePools = ps;
      // only shapes inside the visible wedge (the frustum widens with depth); nearest first
      const vis = (x0, x1, z) => x1 > camX - 26 - Math.max(0, -z) * 0.75 && x0 < camX + 26 + Math.max(0, -z) * 0.75;
      const byDist = (a, b) => Math.abs(a.cx - camX) - Math.abs(b.cx - camX);
      const bs = allBoxes.filter((b) => vis(b.x0, b.x1, b.z1)).sort(byDist).slice(0, maxBox);
      bs.forEach((b, i) => { boxes[i].set(b.x0, b.z0, b.x1, b.z1); boxR[i] = b.r; });
      uniforms.uNBox.value = bs.length;
      const cs = allCircs.filter((c) => vis(c.x - c.r, c.x + c.r, c.z)).sort(byDist).slice(0, maxCirc);
      cs.forEach((c, i) => circs[i].set(c.x, c.z, c.r, c.kind));
      uniforms.uNCirc.value = cs.length;
    },
    dispose() { geo.dispose(); material.dispose(); },
  };
  return api;
}
