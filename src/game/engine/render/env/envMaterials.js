// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/envMaterials.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT environment materials: the shared soft-cel toonMaterial + three environment-only patches.
//  * Layer grade (per depth plane): saturation, multiply, lift and a height mist that swallows the base of
//    every layer in humid jade haze near the water line. This is the colour script of the backdrop — value
//    and saturation fall off with depth so the gameplay plane stays the brightest, most saturated layer.
//    (scene.fog, owned by the atmosphere module, still applies on top.)
//  * Leaf cards: alpha-tested atlas with mip-aware coverage (thin leaves don't dissolve at distance),
//    double-sided with a consistent (volumetric) normal on both faces, wind sway + flutter, and
//    translucency: leaves glow warm-lime where they are sun-exposed (COLOR_0.a) and when the view looks
//    toward the low sun behind the canopy.
import * as THREE from 'three';
import { PALETTE } from '../../art/palette.js';
import { toonMaterial, sharedUniforms } from '../materials.js';

/** Uniforms shared by every env material; jungleEnvironment updates them per frame. */
export const envUniforms = {
  uBackSunView: { value: new THREE.Vector3(-0.4, 0.5, -0.75) }, // view-space dir toward the visual (back) sun
  uWind: { value: 1 },
};

/**
 * Per-layer grade. mistY = [y where mist is full, y where it is gone]; mist = strength 0..1.
 * @param {{sat?:number, mul?:number|THREE.Color, lift?:number, liftColor?:number, mist?:number, mistY?:number[], mistColor?:number}} g
 */
export function makeGrade(g = {}) {
  const mul = g.mul instanceof THREE.Color ? g.mul : new THREE.Color().setScalar(g.mul ?? 1);
  return {
    uGradeSat: { value: g.sat ?? 1 },
    uGradeMul: { value: mul },
    uGradeLift: { value: new THREE.Color(g.liftColor ?? PALETTE.fog).multiplyScalar(g.lift ?? 0) },
    uMistColor: { value: new THREE.Color(g.mistColor ?? PALETTE.fog) },
    uMist: { value: new THREE.Vector3(g.mist ?? 0, g.mistY?.[0] ?? -3, g.mistY?.[1] ?? 4) },
    // warm golden kiss on sun-exposed foliage vs cool jade in the shadowed interior (colour script)
    uKiss: { value: new THREE.Vector2(g.kiss ?? 0.3, g.cool ?? 0.35) },
    // … their colours (a level's light script may re-tint them: 1-5's dusk sends the shade violet, the kiss orange)
    uKissCol: { value: new THREE.Vector3(1.0, 0.72, 0.32) },
    uCoolTint: { value: new THREE.Vector3(0.62, 0.86, 0.92) },
  };
}
const KISS_DEFAULT = { uKissCol: { value: new THREE.Vector3(1.0, 0.72, 0.32) }, uCoolTint: { value: new THREE.Vector3(0.62, 0.86, 0.92) } };

const GRADE_PARS = /* glsl */`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`;
const GRADE_APPLY = /* glsl */`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`;

const SWAY_PARS = /* glsl */`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;

function patchCommon(shader, grade, { sway = null } = {}) {
  Object.assign(shader.uniforms, KISS_DEFAULT, grade);
  shader.uniforms.uTime = sharedUniforms.uTime;
  shader.uniforms.uWind = envUniforms.uWind;
  shader.uniforms.uBackSunView = envUniforms.uBackSunView;
  shader.uniforms.uSway = { value: new THREE.Vector4(sway?.amp ?? 0, sway?.h ?? 10, sway?.flutter ?? 0, sway?.y0 ?? 0) };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${SWAY_PARS}`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
{
  vec3 wo = envWorld(vec3(0.0)).xyz;
  float h = clamp((position.y - uSway.w) / uSway.y, 0.0, 1.5);
  float ph = wo.x * 0.13 + wo.z * 0.07;
  float gust = smoothstep(0.35, 1.0, sin(uTime * 0.4 + wo.x * 0.02) * 0.5 + 0.5);
  float s = (sin(uTime * 1.05 + ph + position.x * 0.12) * 0.6 + sin(uTime * 2.1 + ph * 1.7) * 0.25) * (0.6 + gust * 0.8);
  transformed.x += s * uSway.x * h * h * uWind;
  transformed.z += cos(uTime * 0.9 + ph) * uSway.x * 0.3 * h * h * uWind;
  #ifdef ENV_LEAVES
  float fl = sin(uTime * 4.3 + dot(position, vec3(2.1, 1.3, 1.7)));
  transformed += normal * fl * uSway.z * uWind;
  #endif
}`)
    .replace('#include <project_vertex>', `#include <project_vertex>
  vEnvY = envWorld(transformed).y;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${GRADE_PARS}\nuniform vec3 uBackSunView;`)
    .replace('#include <color_fragment>', `
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`)
    .replace('#include <tonemapping_fragment>', `${GRADE_APPLY}\n#include <tonemapping_fragment>`);
}

const cache = new Map();

/** Solid vertex-colour env mesh (trunks, stone, rocks) graded for its layer. */
export function envSolidMaterial(grade, { rim = 0.45, sheen = 0.12, sway = null, key = '' } = {}) {
  const mat = toonMaterial({ vertexColors: true, rim, sheen });
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader, r) => { base(shader, r); patchCommon(shader, grade, { sway }); };
  const bk = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => `${bk()}-envsolid`;
  mat.userData.grade = grade;
  return mat;
}

/**
 * Alpha-tested foliage card material.
 * @param {object} grade  from makeGrade()
 * @param {{map:THREE.Texture, sway?:object, trans?:number, alphaTest?:number, rim?:number}} o
 */
export function envLeafMaterial(grade, o = {}) {
  const mat = toonMaterial({ vertexColors: true, rim: o.rim ?? 0.6, sheen: 0.1, map: o.map, side: THREE.DoubleSide });
  mat.alphaTest = o.alphaTest ?? 0.45;
  // Plain alpha test by default: crisp cut-out silhouettes, identical on every GPU (alpha-to-coverage leaves
  // dithered halos on some implementations and costs extra on tiled mobile GPUs). Opt in: globalThis.__ENV_A2C.
  mat.alphaToCoverage = !!globalThis.__ENV_A2C;
  mat.defines = { ENV_LEAVES: '' };
  const trans = o.trans ?? 0.35;
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader, r) => {
    base(shader, r);
    patchCommon(shader, grade, { sway: o.sway });
    shader.uniforms.uTrans = { value: trans };
    shader.uniforms.uTransColor = { value: new THREE.Color(PALETTE.grassTip).lerp(new THREE.Color(PALETTE.sunGlow), 0.35) };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uTrans; uniform vec3 uTransColor;')
      // atlas: R = grey detail, G = silhouette edge band, A = mask.
      // keep coverage stable down the mip chain (Golus-style alpha scaling by mip level)
      .replace('#include <map_fragment>', `
float envEdge = 0.0;
float envLod = 0.0;
float envEdgeSun = 0.4;
#if defined( USE_MAP ) && defined( USE_COLOR_ALPHA )
{
  // merged solid parts (trunks, stone) carry vertex alpha 0: opaque, untextured
  float solidPart = 1.0 - step(0.03, vColor.a);
  vec4 tx = texture2D(map, vMapUv);
  vec2 ts = vec2(textureSize(map, 0));
  vec2 dx = dFdx(vMapUv * ts), dy = dFdy(vMapUv * ts);
  float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));
  envLod = lod;
  tx.a *= 1.0 + lod * 0.28;   // keep coverage stable down the mip chain (Golus-style)
  tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  diffuseColor *= vec4(tx.rrr, tx.a);
  envEdge = tx.g;
  // which side of the silhouette is this edge on? the edge band rises toward the cut-out, so its screen gradient
  // points outward: only edges facing the (upper-left) sun get the golden rim — no omnidirectional halo (critic r4)
  vec2 eg = vec2(dFdx(tx.g), dFdy(tx.g));
  float egl = length(eg);
  vec2 sun2 = normalize(uBackSunView.xy + vec2(1e-4));
  envEdgeSun = egl > 1e-3 ? smoothstep(-0.05, 0.75, dot(eg / egl, sun2)) : 0.25;
}
#endif`)
      // same normal on both faces: cards shade as one soft foliage volume
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/normal \*= faceDirection;/, ''))
      .replace('#include <opaque_fragment>', `
{
  vec3 vV = normalize(vViewPosition);
  float toward = clamp(dot(-vV, uBackSunView), 0.0, 1.0);
  float tr = uTrans * envExpo * (0.3 + 0.7 * pow(toward, 3.0));
  outgoingLight += uTransColor * diffuseColor.rgb * tr * 2.2;
  // colour script: cool jade interiors, golden sun-kissed crowns
  outgoingLight = mix(outgoingLight, outgoingLight * uCoolTint, (1.0 - envExpo) * uKiss.y);
  outgoingLight += uKissCol * uKiss.x * envExpo * envExpo * (0.35 + diffuseColor.g);
  // golden rim on sun-side leaf silhouettes
  // (fades out down the mip chain: distant crowns must not read as outlined cut-outs)
  outgoingLight += vec3(1.0, 0.8, 0.45) * envEdge * envEdgeSun * smoothstep(0.35, 0.9, envExpo) * uKiss.x * 1.5 * (0.5 + 0.5 * toward)
    * (1.0 - smoothstep(0.8, 2.2, envLod));
}
#include <opaque_fragment>`);
  };
  const bk = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => `${bk()}-envleaf`;
  mat.userData.grade = grade;
  return mat;
}

export function clearEnvMaterialCache() { cache.clear(); }
