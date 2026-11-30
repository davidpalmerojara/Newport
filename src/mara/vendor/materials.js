// Vendored from plataformgame (Mara Vey) — src/render/materials.js @ 9d73d6c. Changes: imports; per-material uniform
// objects kept in mat.userData.toon (so a scene can relight Mara at runtime: rim colour / strength / own direction and a
// flat fill `uFill` that lifts her in dark scenes). Defaults reproduce the original shading exactly.
// Stylized "soft cel" material system shared by every lit object in Petalwind.
// MeshToonMaterial (keeps three's shadows / fog / lights) + a soft ramp, a
// sun-side warm rim light and a subtle sky-fresnel sheen injected via onBeforeCompile.
import * as THREE from 'three';
import { PALETTE } from './palette.js';

let _ramp = null;
/** Soft 3-tone ramp: deep shade -> mid -> lit, with smooth transitions (not hard cel bands). */
export function getRamp() {
  if (_ramp) return _ramp;
  const n = 256;
  const data = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1);
    const s = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    // shadow floor 0.52, soft terminator near 0.5, gentle second band
    let v = 0.52 + 0.30 * s(0.40, 0.52, x) + 0.18 * s(0.62, 0.80, x);
    const b = Math.round(v * 255);
    data[i * 4] = b; data[i * 4 + 1] = b; data[i * 4 + 2] = b; data[i * 4 + 3] = 255;
  }
  _ramp = new THREE.DataTexture(data, n, 1, THREE.RGBAFormat);
  _ramp.magFilter = THREE.LinearFilter;
  _ramp.minFilter = THREE.LinearFilter;
  _ramp.generateMipmaps = false;
  _ramp.needsUpdate = true;
  return _ramp;
}

// Shader quality: the low tier strips the rim / sheen / spec extras from world materials (hero and pickups, which
// use rim >= 0.8, keep them for readability). Read at compile time; renderer.js sets it per tier before a level
// builds (a tier swap creates a new WebGL context, so every program recompiles with the new value).
export const shaderQuality = { low: false };
/** @param {'low'|'med'|'high'} tier */
export function setShaderQuality(tier) { shaderQuality.low = tier === 'low'; }

// Shared uniforms so a single sun direction drives every material's rim.
export const sharedUniforms = {
  uSunDirView: { value: new THREE.Vector3(0.5, 0.6, 0.4) },
  uTime: { value: 0 },
  uGloss: { value: 1 },   // global rim / sheen / spec multiplier (on-device diagnostic toggle, src/debug/flickerDiag.js)
};
const _tmpV = new THREE.Vector3();
/** Call once per frame (before render) with the world-space sun direction. */
export function updateSharedUniforms(camera, sunDirWorld, time) {
  _tmpV.copy(sunDirWorld).transformDirection(camera.matrixWorldInverse);
  sharedUniforms.uSunDirView.value.copy(_tmpV);
  sharedUniforms.uTime.value = time;
}

/**
 * @param {object} o
 * @param {number|THREE.Color} [o.color]
 * @param {boolean} [o.vertexColors]
 * @param {number} [o.rim]          rim strength (0..1.5)
 * @param {number} [o.rimColor]
 * @param {number} [o.rimPower]
 * @param {number} [o.sheen]        cool sky fresnel on the shadow side
 * @param {number} [o.emissive]
 * @param {number} [o.emissiveIntensity]
 * @param {THREE.Texture} [o.map]
 * @param {number} [o.spec]          stylized specular blob strength (0 = none)
 * @param {boolean} [o.softSpec]     broad, gradual highlight instead of the tight blob: flat faces (coin faces, gem facets)
 *                                   have ONE normal, so the tight lobe lit a whole face in a single frame as it turned —
 *                                   a strobe on every spinning pickup; the soft lobe gleams in over ~25° of rotation
 */
export function toonMaterial(o = {}) {
  const mat = new THREE.MeshToonMaterial({
    color: o.color ?? 0xffffff,
    vertexColors: !!o.vertexColors,
    gradientMap: getRamp(),
    map: o.map ?? null,
    emissive: o.emissive ?? 0x000000,
    emissiveIntensity: o.emissiveIntensity ?? 1,
    transparent: !!o.transparent,
    opacity: o.opacity ?? 1,
    side: o.side ?? THREE.FrontSide,
  });
  const rim = o.rim ?? 0.55;
  const rimColor = new THREE.Color(o.rimColor ?? PALETTE.rimWarm);
  const rimPower = o.rimPower ?? 3.0;
  const sheen = o.sheen ?? 0.18;
  const spec = o.spec ?? 0.0;
  const [specPow, specLo, specHi] = o.softSpec ? [10, 0.25, 0.95] : [60, 0.5, 0.62];
  const lite = () => shaderQuality.low && rim < 0.8;
  const U = mat.userData.toon = {
    uRim: { value: rim }, uRimColor: { value: rimColor }, uRimPower: { value: rimPower },
    uSheen: { value: sheen }, uSheenColor: { value: new THREE.Color(PALETTE.hemiSky) }, uSpec: { value: spec },
    uSpecShape: { value: new THREE.Vector3(specPow, specLo, specHi) },
    uRimDir: { value: new THREE.Vector3(0, 0, 1) }, uRimDirOn: { value: 0 }, uFill: { value: new THREE.Color(0, 0, 0) },
  };
  mat.onBeforeCompile = (shader) => {
    if (lite()) return;            // plain soft-cel ramp: no rim / sheen / spec
    shader.uniforms.uSunDirView = sharedUniforms.uSunDirView;
    shader.uniforms.uGloss = sharedUniforms.uGloss;
    Object.assign(shader.uniforms, U);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform vec3 uRimColor; uniform float uRimPower;
uniform float uSheen; uniform vec3 uSheenColor; uniform float uSpec; uniform float uGloss; uniform vec3 uSpecShape;
uniform vec3 uRimDir; uniform float uRimDirOn; uniform vec3 uFill;`)
      .replace('#include <opaque_fragment>', `
{
  vec3 nV = normalize(normal);
  vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(dot(nV, vV), 0.0, 1.0);
  vec3 rimDir = normalize(mix(uSunDirView, uRimDir, uRimDirOn));
  float sunFacing = clamp(dot(nV, rimDir) * 0.5 + 0.5, 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * uFill;
  float rimMask = smoothstep(0.55, 0.95, pow(fres, uRimPower * 0.5)) ;
  outgoingLight += uRimColor * rimMask * uRim * uGloss * smoothstep(0.35, 0.9, sunFacing) * diffuseColor.rgb * 1.2;
  outgoingLight += uSheenColor * pow(fres, 2.5) * uSheen * uGloss * (1.0 - sunFacing);
  vec3 h = normalize(uSunDirView + vV);
  float sp = pow(max(dot(nV, h), 0.0), uSpecShape.x);
  outgoingLight += vec3(1.0, 0.97, 0.9) * smoothstep(uSpecShape.y, uSpecShape.z, sp) * uSpec * uGloss;
}
#include <opaque_fragment>`);
  };
  // Rim / sheen / spec strengths are uniforms, so every toon material shares ONE program per variant (the cache
  // key used to embed the values, which compiled a separate identical program per combination).
  mat.customProgramCacheKey = () => (lite() ? 'toon-v2-lite' : 'toon-v2');
  mat.userData.toonLite = lite;
  return mat;
}

/** Inverted-hull outline (Super Mario 3D World style ink line) for characters and key props. */
export function outlineMaterial(color = 0x2a1650, thickness = 0.03) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uThickness: { value: thickness } },
    vertexShader: /* glsl */`
      uniform float uThickness;
      #include <common>
      #include <skinning_pars_vertex>
      void main() {
        // skinning chunks are no-ops unless the hull is a SkinnedMesh (USE_SKINNING)
        #include <skinbase_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        transformed += normalize(objectNormal) * uThickness;
        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide,
    // push the ink hull behind the object's own faces: stops depth-fighting shimmer on mobile GPUs
    polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4,
  });
  return mat;
}

/** Adds an inverted hull outline child to every mesh under root (skips flagged meshes). */
export function addOutlines(root, color = 0x2a1650, thickness = 0.03) {
  const mat = outlineMaterial(color, thickness);
  const targets = [];
  root.traverse((o) => { if (o.isMesh && !o.userData.noOutline && !o.userData.isOutline) targets.push(o); });
  for (const m of targets) {
    const hull = new THREE.Mesh(m.geometry, mat);
    hull.userData.isOutline = true;
    hull.castShadow = false;
    hull.receiveShadow = false;
    m.add(hull);
  }
  return mat;
}
