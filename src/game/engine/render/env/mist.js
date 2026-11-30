// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/mist.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Layered humid mist (artist B) — what sells depth between the planes.
//
// Two kinds of transparent sheets, all standing on the water and following the camera in x (their noise lives
// in world space, so nothing swims):
//   • AERIAL sheets (tall, behind the mid colonnade): density STRICTLY increases with distance (z -34 → -112),
//     so every plane is hazed a little more than the one in front — never the other way round. Billowing, slowly
//     drifting top edge; cool jade away from the sun, golden toward it.
//   • NO vertical sheet ever crosses the water with a straight line (critic r3 #1): every sheet fades to zero
//     alpha over its lowest ~3 units (noise-broken), so where it meets the water there is no seam; the old thin
//     WATER BANDS (z -12 / -21 / -29) are gone. 'Mist lying on the water' is now a view-depth term inside the
//     water shader (waterJungle.js), which is continuous by construction and also stops washing out the trunk
//     feet standing in the basin (critic r3 #8).
// One draw call per sheet: high 4, med 3, low 2.
import * as THREE from 'three';
import { ENV, VISUAL_SUN, NOISE_GLSL } from './envCommon.js';
import { sharedUniforms } from '../materials.js';

export const MAX_POOLS = 8;

const vert = /* glsl */`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const frag = /* glsl */`
#define MAX_POOLS ${MAX_POOLS}
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${NOISE_GLSL}
void main() {
  float y01 = clamp((vWPos.y - uBaseY) / (uTopY - uBaseY), 0.0, 1.0);
  vec2 q = vec2(vWPos.x * 0.03 * uScale + uTime * uDrift + uSeed, vWPos.y * 0.05 * uScale);
  float n = efbm(q);
  float n2 = evn(vec2(vWPos.x * 0.11 * uScale - uTime * uDrift * 2.3 + uSeed * 3.0, vWPos.y * 0.22 * uScale + uTime * 0.02));
  // billowing top edge: the fade height itself is displaced by noise
  float top = 1.0 - smoothstep(mix(0.15, 0.05, uBand), 0.95, y01 + (n - 0.5) * mix(0.75, 0.9, uBand) + (n2 - 0.5) * 0.18);
  float wisps = mix(0.5, 1.0, smoothstep(0.3, 0.75, n * 0.75 + n2 * 0.4));
  float a = clamp(top * wisps * mix(0.45 + 0.55 * smoothstep(0.0, 0.3, y01), 1.0, uBand), 0.0, 1.0) * uDensity;
  // soft contact with the water: no straight seam where the sheet plane dips under the surface. The fade
  // height is noise-broken so even the (very soft) transition never reads as a ruled line.
  float hw = vWPos.y - uWater;
  a *= smoothstep(0.0, 3.2 + (n - 0.5) * 2.0, hw + (n2 - 0.5) * 0.8);
  // colour: warm toward the sun side of the frame, cool elsewhere
  vec3 v = normalize(vWPos - cameraPosition);
  float s = max(dot(v, uSun), 0.0);
  // gold only in a cone around the sun (critic r3 #5), cool teal-jade everywhere else
  float warm = clamp(pow(s, 24.0) * 0.85 + pow(s, 10.0) * 0.12 + wisps * 0.03 - 0.03, 0.0, 1.0);
  // mist seen against the water stays cool (warm haze over the water read as a beige floor) — the god-ray
  // landings below still warm it locally
  warm *= mix(0.3, 1.0, smoothstep(-0.14, 0.0, v.y));
  // god-ray landings light the mist they fall through (x distance, rays are slanted slabs)
  float lit = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 p = uPools[i];
    // follow the slanted shaft (tan ≈ 0.45) instead of lighting a round blob around its foot (critic r3 #4)
    float dx = (vWPos.x + (vWPos.y - uWater) * 0.45 - p.x) / (p.z * 1.1 + 0.8);
    lit = max(lit, exp(-dx * dx * 2.5) * p.w * (1.0 - smoothstep(10.0, 24.0, abs(vWPos.z - p.y))));
  }
  // critic r4 (god-ray foot fog): the lit mist only warms, it no longer thickens under the shaft
  warm = clamp(warm + lit * 0.35, 0.0, 1.0);
  vec3 col = mix(uCool, uWarm, warm) * (1.0 + lit * 0.05);
  col *= mix(1.04, 0.92, y01);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// z, height of the top above the water, density (strictly increasing with distance), noise scale, drift
const SHEETS = [
  { z: -34, h: 8, d: 0.12, sc: 1.1, dr: 0.006, tiers: ['high'] },
  { z: -48, h: 13, d: 0.18, sc: 0.9, dr: -0.005, tiers: ['low', 'med', 'high'] },
  { z: -76, h: 20, d: 0.27, sc: 0.7, dr: 0.004, tiers: ['med', 'high'] },
  { z: -112, h: 30, d: 0.38, sc: 0.5, dr: -0.003, tiers: ['low', 'med', 'high'] },
];
// (critic r3 #1: the thin water bands were removed — their plane/water intersections drew straight seams)
const BANDS = [];

/**
 * @param {{waterY?:number, tier?:string, camZ?:number, aspect?:number, density?:number}} o
 * @returns {{group:THREE.Group, sheets:THREE.Mesh[], setPools(p:Array<{x:number,z:number,w:number,i:number}>):void,
 *            update(camX:number):void, dispose():void}}
 */
export function createMist(o = {}) {
  const waterY = o.waterY ?? -3.2, tier = o.tier ?? 'high';
  const camZ = o.camZ ?? 17, aspect = Math.max(1.6, o.aspect ?? 1.78);
  const group = new THREE.Group();
  group.name = 'env-mist';
  const sheets = [];
  const C = (h) => new THREE.Color(h);
  const pools = [];
  for (let i = 0; i < MAX_POOLS; i++) pools.push(new THREE.Vector4(1e5, 0, 1, 0));
  const nPools = { value: 0 };
  const build = (S, i, band) => {
    if (!S.tiers.includes(tier)) return;
    const dist = camZ - S.z;
    const width = dist * 0.3 * aspect * 2.4 + 40;
    const base = waterY - (band ? 0.15 : 0.6), top = waterY + S.h;
    const geo = new THREE.PlaneGeometry(width, top - base, 1, 1);
    geo.translate(0, (top + base) / 2, 0);
    const uniforms = {
      uTime: sharedUniforms.uTime,
      uDensity: { value: S.d * (o.density ?? 1) }, uBaseY: { value: base }, uTopY: { value: top }, uWater: { value: waterY },
      uSeed: { value: i * 17.3 + (band ? 5.1 : 0) }, uDrift: { value: S.dr }, uScale: { value: S.sc }, uBand: { value: band ? 1 : 0 },
      uCool: { value: C(ENV.mistCool) }, uWarm: { value: C(ENV.mistWarm) }, uSun: { value: VISUAL_SUN.clone() },
      uPools: { value: pools }, uNPools: nPools,
    };
    const mat = new THREE.ShaderMaterial({ name: band ? 'JungleMistBand' : 'JungleMist', uniforms, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, fog: false });
    const m = new THREE.Mesh(geo, mat);
    m.position.z = S.z;            // (not baked into the geometry) so transparent sorting sees the real depth
    m.frustumCulled = false;
    m.renderOrder = 2;
    m.userData.z = S.z;
    m.name = band ? 'env-mist-band' : 'env-mist-sheet';
    group.add(m); sheets.push(m);
  };
  SHEETS.forEach((S, i) => build(S, i, false));
  BANDS.forEach((S, i) => build(S, i, true));
  return {
    group, sheets,
    /** God-ray landing points ({x, z, w, i}); the nearest MAX_POOLS to the camera are used. */
    setPools(list) {
      const n = Math.min(MAX_POOLS, list.length);
      for (let i = 0; i < MAX_POOLS; i++) {
        if (i < n) pools[i].set(list[i].x, list[i].z, list[i].w, list[i].i);
        else pools[i].set(1e5, 0, 1, 0);
      }
      nPools.value = n;
    },
    update(camX) { for (const m of sheets) m.position.x = camX; },
    dispose() { for (const m of sheets) { m.geometry.dispose(); m.material.dispose(); } },
  };
}
