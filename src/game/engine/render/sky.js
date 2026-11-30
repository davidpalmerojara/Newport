// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/sky.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Petalwind — stylized afternoon sky dome.
// One draw call: an inverted sphere that is always centred on the camera (done in
// the vertex shader, so the mesh never needs to follow the camera) and pinned to
// the far plane (so it never clips, whatever the camera's far distance is).
// Fragment: rich cerulean gradient, crisp soft-edged sun disk + warm bloom halo,
// warm sun-side horizon tint, faint drifting cirrus streaks, ordered dithering.
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';

const vertexShader = /* glsl */`
varying vec3 vDir;
void main() {
  // world-space view direction (the mesh's rotation is honoured, its translation is not)
  vDir = mat3(modelMatrix) * position;
  vec4 wp = vec4(cameraPosition + vDir, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  gl_Position.z = gl_Position.w * 0.99999; // glue to the far plane
}`;

const fragmentShader = /* glsl */`
uniform vec3 uZenith;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uBelow;
uniform vec3 uSunCore;
uniform vec3 uSunGlow;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uSunSize;   // angular radius (radians)
uniform float uCirrus;    // 0..1
varying vec3 vDir;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}

void main() {
  vec3 d = normalize(vDir);
  vec3 L = normalize(uSunDir);
  float h = d.y;
  float hp = max(h, 0.0);

  // --- vertical gradient: thin luminous horizon band -> cerulean -> deep zenith
  float tMid = 1.0 - exp(-hp * 16.0);
  float tZen = pow(smoothstep(0.02, 0.55, hp), 0.75);
  vec3 col = mix(uHorizon, uMid, tMid);
  col = mix(col, uZenith, tZen);

  // --- warm sun-side tint hugging the horizon (very large scale, subtle)
  vec2 dxz = d.xz / max(length(d.xz), 1e-4);
  vec2 lxz = L.xz / max(length(L.xz), 1e-4);
  float az = dot(dxz, lxz) * 0.5 + 0.5;
  float horizonBand = 1.0 - smoothstep(0.0, 0.28, hp);
  // screen blend keeps it luminous (a plain mix of blue + orange goes grey)
  col = 1.0 - (1.0 - col) * (1.0 - uSunGlow * pow(az, 4.0) * horizonBand * horizonBand * 0.35);

  // --- faint high cirrus streaks, drifting slowly (plane projection)
  if (uCirrus > 0.0) {
    vec2 uv = d.xz / (hp + 0.16);
    uv = mat2(0.94, -0.34, 0.34, 0.94) * uv;
    uv.x += uTime * 0.012;
    vec2 q = uv * vec2(0.55, 2.6);
    float n = vnoise(q) * 0.55 + vnoise(q * 2.03 + 7.1) * 0.3 + vnoise(q * 4.1 + 3.3) * 0.15;
    float streak = smoothstep(0.52, 0.8, n);
    streak *= smoothstep(0.05, 0.22, h) * (1.0 - smoothstep(0.55, 0.95, h));
    col = mix(col, mix(uHorizon, vec3(1.0), 0.6), streak * 0.32 * uCirrus);
  }

  // --- below the horizon: settle into the sea-horizon haze
  col = mix(col, uBelow, smoothstep(0.0, -0.035, h));

  // --- sun: warm bloom halo + crisp soft-edged disk
  float cosA = clamp(dot(d, L), -1.0, 1.0);
  float ang = acos(cosA);
  float above = smoothstep(-0.02, 0.01, h);
  float halo = exp(-ang / 0.045) * 0.9 + exp(-ang / 0.16) * 0.42 + exp(-ang / 0.55) * 0.16;
  vec3 glow = uSunGlow * clamp(halo * above, 0.0, 1.0);
  col = 1.0 - (1.0 - col) * (1.0 - glow);                     // screen: warm & luminous
  float aa = max(fwidth(ang) * 1.5, 0.0012);
  float disk = 1.0 - smoothstep(uSunSize - aa, uSunSize + aa, ang);
  float corona = 1.0 - smoothstep(uSunSize, uSunSize * 1.6, ang);
  col = mix(col, mix(uSunGlow, uSunCore, 0.6) * 1.1, corona * corona * 0.7 * above);
  col = mix(col, uSunCore * 1.5, disk * above);

  // --- tiny ordered dither against gradient banding
  col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/**
 * @param {object} o
 * @param {THREE.Vector3} o.sunDir  world-space, normalized, pointing toward the sun (kept by reference)
 * @param {number} [o.sunSize=0.05] angular radius of the disk in radians
 * @param {number} [o.cirrus=1]     0 disables the cirrus streaks
 * @returns {{ mesh: THREE.Mesh, update: (t:number)=>void, uniforms: object }}
 */
export function createSky({ sunDir = new THREE.Vector3(0.4, 0.5, -0.7).normalize(), sunSize = 0.05, cirrus = 1 } = {}) {
  const horizon = new THREE.Color(PALETTE.skyHorizon);
  const uniforms = {
    uZenith: { value: new THREE.Color(PALETTE.skyZenith) },
    uMid: { value: new THREE.Color(PALETTE.skyMid) },
    uHorizon: { value: horizon },
    uBelow: { value: seaHorizonColor() },
    uSunCore: { value: new THREE.Color(PALETTE.sunCore) },
    uSunGlow: { value: new THREE.Color(PALETTE.sunGlow) },
    uSunDir: { value: sunDir },
    uTime: { value: 0 },
    uSunSize: { value: sunSize },
    uCirrus: { value: cirrus },
  };
  const material = new THREE.ShaderMaterial({
    name: 'PetalwindSky',
    uniforms,
    vertexShader,
    fragmentShader,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(450, 48, 24), material);
  mesh.name = 'sky';
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;
  return {
    mesh,
    uniforms,
    update(t) { uniforms.uTime.value = t; },
  };
}

/** Colour the sky uses below the horizon; water fades into the same colour at its far edge. */
export function seaHorizonColor() {
  return new THREE.Color(PALETTE.skyHorizon).lerp(new THREE.Color(PALETTE.waterMid), 0.22);
}
