// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/water.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Petalwind — stylized lagoon water (one draw call).
// Shallow turquoise around the shore ellipses -> mid -> deep with distance, animated
// voronoi caustic web in the shallows, two wobbly cartoon foam rings hugging every
// shore, twinkling sun glints on the sun's reflection path, sky/horizon fresnel, and
// a gentle vertex swell. Shore ellipses (up to 16) live in uniforms; everything is
// evaluated in world space so the mesh can be moved / follow the camera freely.
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';
import { seaHorizonColor } from './sky.js';

const MAX_SHORES = 16;

const vertexShader = /* glsl */`
uniform float uTime;
uniform float uSwell;
varying vec3 vWPos;
varying vec2 vLocal;
#include <fog_pars_vertex>
void main() {
  vLocal = position.xz;
  vec4 world = modelMatrix * vec4(position, 1.0);
  float s = sin(world.x * 0.21 + uTime * 0.9) * 0.5
          + sin(world.z * 0.33 + world.x * 0.1 - uTime * 1.3) * 0.35
          + sin((world.x + world.z) * 0.13 + uTime * 0.6) * 0.4;
  world.y += s * uSwell;
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const fragmentShader = /* glsl */`
#define MAX_SHORES ${MAX_SHORES}
uniform float uTime;
uniform vec4 uShores[MAX_SHORES];
uniform int uShoreCount;
uniform vec3 uShallow;
uniform vec3 uMid;
uniform vec3 uDeep;
uniform vec3 uCaustic;
uniform vec3 uFoam;
uniform vec3 uSkyMid;
uniform vec3 uHorizon;
uniform vec3 uSeaHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunCore;
uniform vec3 uSunGlow;
uniform vec2 uHalf;      // half extents of the plane (local x, z)
uniform vec2 uFar;       // distance range of the horizon blend
varying vec3 vWPos;
varying vec2 vLocal;
#include <fog_pars_fragment>

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
// approximate signed distance (world units) to an axis-aligned ellipse
float ellipseDist(vec2 p, vec4 s) {
  vec2 q = (p - s.xy) / s.zw;
  float l = length(q);
  float g = length(q / s.zw);
  return (l - 1.0) * l / max(g, 1e-4);
}
float shoreField(vec2 p) {
  float d = 1e4;
  for (int i = 0; i < MAX_SHORES; i++) {
    if (i >= uShoreCount) break;
    d = smin(d, ellipseDist(p, uShores[i]), 2.5);
  }
  return d;
}
// F2 - F1 of an animated voronoi: 0 on the cell borders -> the caustic web
float voronoiEdge(vec2 x, float t) {
  vec2 n = floor(x), f = fract(x);
  float f1 = 8.0, f2 = 8.0;
  for (int j = -1; j <= 1; j++)
  for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 o = hash22(n + g);
    o = 0.5 + 0.4 * sin(t + 6.2831 * o);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
  }
  return sqrt(f2) - sqrt(f1);
}
// gradient of a small sum-of-sines ripple field (for glints)
vec2 rippleGrad(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 k;
  k = vec2(1.3, 0.4);   g += 0.10 * k * cos(dot(k, p) + t * 1.6);
  k = vec2(-0.5, 1.7);  g += 0.08 * k * cos(dot(k, p) + t * 2.1);
  k = vec2(2.3, -1.1);  g += 0.06 * k * cos(dot(k, p) - t * 2.7);
  k = vec2(0.7, 2.9);   g += 0.05 * k * cos(dot(k, p) + t * 3.1);
  return g;
}

void main() {
  vec2 p = vWPos.xz;
  float t = uTime;
  vec3 V = normalize(cameraPosition - vWPos);
  float dist = length(cameraPosition.xz - p);

  // --- shore distance field + wobble
  float d = shoreField(p);
  float wob  = vnoise(p * 0.55 + vec2(t * 0.22, -t * 0.17)) * 2.0 - 1.0;
  float wob2 = vnoise(p * 1.25 - vec2(t * 0.31, t * 0.12)) * 2.0 - 1.0;
  float dw = d + wob * 0.28 + wob2 * 0.12;

  // --- depth colour: shallow turquoise -> mid -> deep
  float tShallow = smoothstep(0.6, 6.5, dw + wob * 0.6);
  float tDeep = smoothstep(5.0, 32.0, d + wob * 2.0);
  vec3 col = mix(uShallow, uMid, tShallow);
  col = mix(col, uDeep, tDeep);
  // slow large-scale tonal variation in open water
  float big = vnoise(p * 0.035 + vec2(t * 0.01, 0.0));
  col *= 0.94 + 0.12 * big;

  // --- caustic web, strongest in the shallows
  float shallowMask = 1.0 - smoothstep(0.0, 11.0, d);
  float detailFade = 1.0 - smoothstep(35.0, 85.0, dist);
  if (shallowMask * detailFade > 0.001) {
    vec2 cp = p * 0.75;
    cp += 0.25 * vec2(sin(cp.y * 1.7 + t * 0.9), cos(cp.x * 1.5 - t * 0.8));
    float e1 = voronoiEdge(cp, t * 0.9);
    float w1 = max(fwidth(e1), 1e-4);
    float line = 1.0 - smoothstep(0.035, 0.035 + 1.5 * w1 + 0.06, e1);
#ifndef WATER_LITE
    float e2 = voronoiEdge(cp * 1.9 + 11.3, t * 1.2 + 2.0);   // fine second web (skipped on the low tier)
    float w2 = max(fwidth(e2), 1e-4);
    line = max(line, (1.0 - smoothstep(0.02, 0.02 + 1.5 * w2 + 0.05, e2)) * 0.55);
#endif
    col = mix(col, uCaustic, line * shallowMask * detailFade * 0.6);
  }

  // --- glints: ripple normal, sun reflection path (mirrored in front of the camera
  //     when the sun is behind it, so the sea always sparkles toward the sun side)
  vec3 G = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.06), -abs(uSunDir.z)));
  vec2 rg = rippleGrad(p, t);
  vec3 N = normalize(vec3(-rg.x, 1.0, -rg.y));
  vec3 R = reflect(-V, N);
  float sunPath = pow(max(dot(reflect(-V, vec3(0, 1, 0)), G), 0.0), 7.0);
  float lobe = pow(max(dot(R, G), 0.0), 28.0);

  // --- fresnel toward the sky, and the far horizon
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 5.0);
  col = mix(col, uSkyMid, fres * 0.45);
  col = mix(col, mix(uHorizon, uSunGlow, 0.25), sunPath * 0.22);
  float farT = smoothstep(uFar.x, uFar.y, dist);
  col = mix(col, uHorizon, farT * 0.75);

  // --- foam: ring A hugs the shore (lapping), ring B floats offshore (breathing, broken)
  float aa = max(fwidth(dw), 1e-3);
  float lap = 0.55 + 0.14 * sin(t * 1.3 + wob * 1.5);
  float foamA = 1.0 - smoothstep(lap - aa, lap + aa, dw);
  float rB = 1.45 + 0.22 * sin(t * 0.9 + 1.0) + 0.1 * wob2;
  float hwB = 0.14 + 0.05 * sin(t * 1.7 + wob * 3.0);
  float foamB = 1.0 - smoothstep(hwB - aa, hwB + aa, abs(dw - rB));
  foamB *= smoothstep(0.30, 0.38, vnoise(p * 0.8 + vec2(t * 0.07, 3.0)));
  // soft darker lip just outside ring A for definition
  float lip = smoothstep(lap, lap + 0.1, dw) * (1.0 - smoothstep(lap + 0.1, lap + 0.55, dw));
  col = mix(col, uMid * 0.92, lip * 0.28 * (1.0 - farT));
  float foam = max(foamA, foamB);
  col = mix(col, uFoam, foam);

  // --- twinkling sparkles
  vec2 sp = p / 0.65;
  vec2 ci = floor(sp);
  vec2 cf = fract(sp) - 0.5;
  float hr = hash12(ci);
  vec2 dd = cf - (hash22(ci + 7.7) - 0.5) * 0.55;
  float tw = pow(max(0.0, sin(t * (1.7 + 2.6 * hr) + hr * 60.0)), 14.0);
  float star = max(0.0, 1.0 - abs(dd.x) * 16.0) * max(0.0, 1.0 - abs(dd.y) * 3.0)
             + max(0.0, 1.0 - abs(dd.y) * 16.0) * max(0.0, 1.0 - abs(dd.x) * 3.0);
  star = clamp(star, 0.0, 1.0);
  float cellPx = 1.0 / max(fwidth(sp.y), 1e-4);           // sparkle cell size in pixels
  float resolve = smoothstep(3.0, 9.0, cellPx);
  float glint = star * tw * resolve * (lobe * 2.2 + sunPath * 0.35 + 0.06) * (1.0 - foam);
  col += uSunCore * glint * 1.6;
  col += uSunCore * lobe * 0.18 * (1.0 - foam);

  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>

  // --- melt the plane's outer edge into the sea-horizon colour (matches the sky below 0)
  float e = min(uHalf.x - abs(vLocal.x), uHalf.y - abs(vLocal.y));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uSeaHorizon, 1.0 - smoothstep(0.0, 30.0, e));

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/**
 * @param {object} o
 * @param {number} [o.width=400]
 * @param {number} [o.depth=200]
 * @param {[number,number]} [o.center=[0,-40]]   world x, z of the plane centre
 * @param {number} [o.y=0]                       water level
 * @param {{x:number,z:number,rx:number,rz:number}[]} [o.shores=[]]  up to 16 shore ellipses
 * @param {THREE.Vector3} [o.sunDir]             world, normalized (kept by reference)
 * @param {number} [o.swell=0.07]                vertex swell amplitude
 * @param {boolean} [o.followCamera=false]       slide the plane with the camera on X (for long levels)
 * @param {number} [o.detail=1]                  grid density multiplier (0.5 on the low tier: 4x fewer triangles)
 * @param {boolean} [o.lite=false]               cheaper fragment shader (single caustic web)
 * @returns {{ mesh: THREE.Mesh, update:(t:number)=>void, setShores:(arr:object[])=>void, material: THREE.ShaderMaterial }}
 */
export function createWater({
  width = 400,
  depth = 200,
  center = [0, -40],
  y = 0,
  shores = [],
  sunDir = new THREE.Vector3(0.4, 0.6, 0.5).normalize(),
  swell = 0.07,
  followCamera = false,
  detail = 1,
  lite = false,
} = {}) {
  const segX = Math.max(8, Math.round(Math.min(160, width / 2.5) * detail));
  const segZ = Math.max(8, Math.round(Math.min(100, depth / 2.5) * detail));
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const shoreArr = [];
  for (let i = 0; i < MAX_SHORES; i++) shoreArr.push(new THREE.Vector4(0, 0, 1, 1));

  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    uTime: { value: 0 },
    uSwell: { value: swell },
    uShores: { value: shoreArr },
    uShoreCount: { value: 0 },
    uShallow: { value: new THREE.Color(PALETTE.waterShallow) },
    uMid: { value: new THREE.Color(PALETTE.waterMid) },
    uDeep: { value: new THREE.Color(PALETTE.waterDeep) },
    uCaustic: { value: new THREE.Color(PALETTE.caustic) },
    uFoam: { value: new THREE.Color(PALETTE.waterFoam) },
    uSkyMid: { value: new THREE.Color(PALETTE.skyMid) },
    uHorizon: { value: new THREE.Color(PALETTE.skyHorizon) },
    uSeaHorizon: { value: seaHorizonColor() },
    uSunDir: { value: sunDir },
    uSunCore: { value: new THREE.Color(PALETTE.sunCore) },
    uSunGlow: { value: new THREE.Color(PALETTE.sunGlow) },
    uHalf: { value: new THREE.Vector2(width / 2, depth / 2) },
    uFar: { value: new THREE.Vector2(70, 190) },
  }]);
  uniforms.uSunDir.value = sunDir;       // by reference
  uniforms.uShores.value = shoreArr;     // merge() clones arrays; keep ours

  const material = new THREE.ShaderMaterial({
    name: 'PetalwindWater',
    uniforms,
    vertexShader,
    fragmentShader,
    fog: true,
  });
  if (lite) material.defines = { WATER_LITE: '' };
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'water';
  mesh.position.set(center[0], y, center[1]);
  mesh.receiveShadow = false;
  mesh.castShadow = false;

  if (followCamera) {
    const step = width / segX;
    mesh.frustumCulled = false;
    mesh.onBeforeRender = (renderer, scene, camera) => {
      const nx = Math.round(camera.position.x / step) * step;
      if (nx !== mesh.position.x) {
        mesh.position.x = nx;
        mesh.updateMatrixWorld();
      }
    };
  }

  function setShores(arr = []) {
    const n = Math.min(arr.length, MAX_SHORES);
    for (let i = 0; i < n; i++) {
      const s = arr[i];
      shoreArr[i].set(s.x, s.z, Math.max(0.05, s.rx), Math.max(0.05, s.rz ?? s.rx));
    }
    uniforms.uShoreCount.value = n;
  }
  setShores(shores);

  return {
    mesh,
    material,
    setShores,
    update(t) { uniforms.uTime.value = t; },
  };
}
