// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/envCommon.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Shared constants for the jungle atmosphere (artist B): the colour script, the "visual" sun used by the sky,
// fog in-scatter, mist, rays and water glitter, and small GLSL/JS noise helpers.
//
// Colour script (golden hour in a humid basin):
//   warm   : sun glow / in-scatter / ray gold          -> ENV.sunGold, ENV.fogWarm, ENV.ray
//   cool   : jade shadows / mist away from the sun     -> ENV.fogCool, ENV.mistCool, ENV.waterDeep
//   value  : far = light + low-sat, mid = mid-value hazed, gameplay = most saturated, foreground = darkest
import * as THREE from 'three';
import { PALETTE } from '../../art/palette.js';

export const ENV = {
  // sky
  skyZenith: 0x2f86b0,     // desaturated teal-blue (never pure blue: it's seen through wet air)
  skyMid: 0x7cc4bc,        // jade
  skyHorizon: 0xcfe6c0,    // pale gold-green haze
  skyWarm: 0xffc66e,       // horizon glow toward the sun (hot gold)
  skyWarmHi: 0xffe3a8,     // higher up on the sun side
  skyCoolLo: 0x9cc4c2,     // right side of the sky: cool jade-teal (r3: was grey-olive 0xa7bdb3)
  skyCoolHi: 0x80b2bf,
  sunCore: PALETTE.sunCore,
  sunGlow: 0xffbf5a,
  cloudLit: 0xfff1d2,
  cloudShade: 0x93b9b0,
  // fog / mist
  fogCool: 0x7cb2b0,       // humid cool jade-teal (scene.fog colour, FAR haze) — the cool half of the colour script
  fogMid: 0x2f6f74,        // deep teal in-scatter at MID distance (critic r3 #5: mid shadows 0.25-0.3, not khaki)
  fogWarm: 0xf4d59a,       // golden in-scatter toward the sun
  mistCool: 0x8cc2c2,      // cooler / bluer than the old 0x98c6bc (the olive-khaki band behind the gameplay plane)
  mistWarm: 0xffe2a8,
  // the layer artist's per-plane height mist, tinted by depth (atmosphere.js): near stays darker than the water
  mistNear: 0x2c605f,
  mistMid: 0x4a8a8a,
  mistFar: 0x7db4b0,
  // light
  sunLight: 0xffdcaa,
  hemiSky: 0xa6dccb,
  hemiGround: 0x51702f,
  ray: 0xffe7a6,
  mote: 0xfff2c0,
  // water
  waterDeep: 0x0d3329,     // pass2 r2: jade, less cyan (was 0x0a3431)
  waterMid: 0x1b594a,      // (was 0x145c52)
  waterShallow: 0x378a70,  // (was 0x2b8f78)
  waterReflCanopy: 0x1e5a3c,
  waterReflMist: 0x9fcfb0,
  foam: 0xeaf7e8,
  waterMist: 0x7fb8b8,     // mist lying on the water (view-depth term in waterJungle.js)
};

/** Direction toward the sun as SEEN in the sky (upper-left, low, behind the canopy). Screen ≈ (18%, 12%). */
export const VISUAL_SUN = (() => {
  const el = THREE.MathUtils.degToRad(7.5), az = THREE.MathUtils.degToRad(-19);
  return new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az)).normalize();
})();

/** Default key-light direction (toward the light) for shading & shadows: upper-left-front. */
export const DEFAULT_SUN_DIR = new THREE.Vector3(-0.5, 0.75, 0.45).normalize();

export const lin = (hex) => new THREE.Color(hex); // THREE.Color from hex = linear working space
export const glslVec3 = (c) => `vec3(${c.r.toFixed(5)}, ${c.g.toFixed(5)}, ${c.b.toFixed(5)})`;

export const NOISE_GLSL = /* glsl */`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;

export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/** World-space point where the camera's view axis crosses the z=0 gameplay plane (≈ the game camera focus). */
export function cameraFocus(camera, out = new THREE.Vector3()) {
  const d = new THREE.Vector3();
  camera.getWorldDirection(d);
  const t = Math.abs(d.z) > 1e-4 ? -camera.position.z / d.z : 16;
  return out.copy(camera.position).addScaledVector(d, t);
}

/**
 * Dappled canopy light cookie (critic r2 #3) for any env shader that has NOISE_GLSL: returns 0..1 light
 * through the leaves at world point `wp` (slowly scrolling with the wind). Suggested use on near trunks /
 * leaves (artist A's envMaterials): `outgoingLight *= 1.0 + envDapple(wp, uTime) * 0.35 * sunFacing;`.
 * The water (waterJungle.js) and the ground (groundLook.js) already use the same pattern.
 */
export const DAPPLE_GLSL = /* glsl */`
float envDapple(vec3 wp, float t) {
  vec2 p = wp.xy * vec2(0.55, 0.4) + vec2(wp.z * 0.3 + t * 0.035, -t * 0.02);
  float n = evn(p) * 0.65 + evn(p * 2.7 + 5.3 - t * 0.05) * 0.35;
  return smoothstep(0.56, 0.74, n);
}`;

/**
 * Smooth PCF for one material (pass2 r2 #4: grass-tuft shadows on the moss cap were dithered — three r186's PCF is
 * 5 Vogel-disk taps rotated by interleaved-gradient noise, which leaves pixel noise + texel steps on a flat lit
 * surface with no TAA to resolve it). Call inside onBeforeCompile: swaps the directional/spot getShadow() of THIS
 * program for an n×n grid of hardware-filtered taps (fixed pattern, no noise; ≈ an (n+1)-texel tent penumbra).
 * n = 4 (high) / 3 (med) / 2 (low). Falls back to the stock chunk if three's chunk text changes.
 */
export function softShadowPCF(shader, n = 4) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment;
  const re = /float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;
  if (!re.test(chunk) || !shader.fragmentShader.includes('#include <shadowmap_pars_fragment>')) return false;
  const k = Math.max(2, Math.min(5, n | 0));
  const grid = `
				float sAcc = 0.0;
				for (int j = 0; j < ${k}; j++) for (int i = 0; i < ${k}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((k - 1) / 2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1 / (k * k)).toFixed(6)};`;
  shader.fragmentShader = shader.fragmentShader.replace('#include <shadowmap_pars_fragment>', chunk.replace(re, grid));
  return true;
}
