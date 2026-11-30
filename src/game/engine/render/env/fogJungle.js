// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/fogJungle.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Humid height fog with golden sun in-scatter — the single biggest "depth" cue of the jungle basin.
//
// three.js' THREE.Fog is a flat distance blend. This swaps the four fog shader chunks (at runtime, no file
// edits) for:
//   • exponential distance fog starting at `near` (the gameplay plane at ~17 units stays crisp),
//   • height attenuation: densest on the water, thinner up in the canopy (tree bases dissolve, crowns read),
//   • in-scatter: fog turns golden toward the visual sun (upper-left), cool jade elsewhere.
// Every lit material, the kit, water, waterfalls and custom ShaderMaterials with `fog: true` inherit it.
// scene.fog must be a THREE.Fog (its color / near / far uniforms drive the patch). Tunables that are not
// uniforms are baked as #defines when installed; `uninstallJungleFog()` restores the stock chunks
// (programs compiled in between keep the patched code until recompiled).
import * as THREE from 'three';
import { ENV, VISUAL_SUN, lin, glslVec3 } from './envCommon.js';

const KEYS = ['fog_pars_vertex', 'fog_vertex', 'fog_pars_fragment', 'fog_fragment'];
let saved = null;

/**
 * @param {object} o
 * @param {number} [o.waterY=-3.2]   base of the height fog
 * @param {number} [o.falloff=0.075] per-unit decay of density above the water
 * @param {number} [o.top=0.5]       fraction of density that remains high up
 * @param {number} [o.max=0.93]      never fully erase silhouettes
 * @param {number} [o.warm=0.85]     in-scatter strength toward the sun
 * @param {THREE.Vector3} [o.sun]    visual sun direction (world, toward the sun)
 * @param {number} [o.warmCol]       golden in-scatter colour (hex; default ENV.fogWarm)
 * @param {number} [o.midCol]        cool in-scatter at mid distance (hex; default ENV.fogMid — the canopy's is paler)
 * @param {number[]} [o.coolRange]   distances over which the mid colour gives way to scene.fog's (default 45..150)
 */
export function installJungleFog(o = {}) {
  const waterY = o.waterY ?? -3.2;
  const sun = (o.sun ?? VISUAL_SUN).clone().normalize();
  if (!saved) { saved = {}; for (const k of KEYS) saved[k] = THREE.ShaderChunk[k]; }
  const defs = `
#define JF_BASE_Y ${waterY.toFixed(3)}
#define JF_FALL ${(o.falloff ?? 0.075).toFixed(4)}
#define JF_TOP ${(o.top ?? 0.5).toFixed(3)}
#define JF_MAX ${(o.max ?? 0.93).toFixed(3)}
#define JF_WARM ${(o.warm ?? 0.85).toFixed(3)}
#define JF_SUN vec3(${sun.x.toFixed(4)}, ${sun.y.toFixed(4)}, ${sun.z.toFixed(4)})
#define JF_WARM_COL ${glslVec3(lin(o.warmCol ?? ENV.fogWarm))}
#define JF_MID_COL ${glslVec3(lin(o.midCol ?? ENV.fogMid))}
#define JF_COOL_NEAR ${(o.coolRange?.[0] ?? 45).toFixed(1)}
#define JF_COOL_FAR ${(o.coolRange?.[1] ?? 150).toFixed(1)}
`;
  THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`;
  THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`;
  THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
${defs}
  // fog amount + colour for a world point seen from the camera (also used by env shaders directly)
  float jfAmount(vec3 wp, float depth) {
  #ifdef FOG_EXP2
    float d = 1.0 - exp(-fogDensity * fogDensity * depth * depth);
  #else
    float x = max(depth - fogNear, 0.0) * 2.2 / max(fogFar - fogNear, 1.0);
    float d = 1.0 - exp(-x * sqrt(x));   // slow start (midground stays saturated), strong far haze
  #endif
    float h = exp(-max(wp.y - JF_BASE_Y, 0.0) * JF_FALL);
    return min(d * mix(JF_TOP, 1.0, h), JF_MAX);
  }
  vec3 jfColor(vec3 wp) {
    vec3 dv = wp - cameraPosition;
    float dist = length(dv);
    vec3 v = dv / max(dist, 1e-4);
    float s = max(dot(v, JF_SUN), 0.0);
    // gold ONLY in a cone around the visual sun (critic r3 #5: the whole basin had turned sepia)
    float w = (pow(s, 14.0) * 0.4 + pow(s, 48.0) * 0.6) * JF_WARM;
    // cool colour script: deep teal in-scatter at mid distance -> pale jade haze far away
    vec3 mid = linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb;
    vec3 cool = mix(mid, fogColor, smoothstep(JF_COOL_NEAR, JF_COOL_FAR, dist));
    vec3 warm = linearToOutputTexel(vec4(JF_WARM_COL, 1.0)).rgb;
    return mix(cool, warm, clamp(w, 0.0, 1.0));
  }
#endif`;
  THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));
#endif`;
  return { uninstall: uninstallJungleFog };
}

export function uninstallJungleFog() {
  if (!saved) return;
  for (const k of KEYS) THREE.ShaderChunk[k] = saved[k];
  saved = null;
}
