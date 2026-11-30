// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/grade.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Jungle colour grade + anti-aliasing (optional post). 'low': pass-through (the look is baked into materials:
// height fog in-scatter, mist, sky). 'med': FXAA only. 'high': bloom + grade + FXAA.
//
// high:  RenderPass → UnrealBloom (half-res, high threshold: only the sun, glints, glyphs and foam bloom)
//        → OutputPass (tone mapping + sRGB) → JungleGradeShader:
//          • split-toning: cool jade shadows / warm golden highlights (luma-weighted, not a flat tint)
//          • soft S-curve contrast + mid-tone saturation (the gameplay plane pops, the haze stays soft)
//          • warm sun veil: a broad glare fanning from the sun's screen position (upper-left)
//          • cool-dark vignette that frames the shot
// The shader is exported so the lead can also swap it into src/render/renderer.js' existing chain.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/examples/jsm/postprocessing/FXAAPass.js';
import { VISUAL_SUN } from './envCommon.js';

export const JungleGradeShader = {
  name: 'JungleGrade',
  uniforms: {
    tDiffuse: { value: null },
    uShadowTint: { value: new THREE.Vector3(0.82, 0.98, 1.1) },   // cool teal shadows (toward #1f4a48)
    uHighTint: { value: new THREE.Vector3(1.05, 1.0, 0.92) },      // golden highlights (toward #f2c46a)
    uContrast: { value: 0.12 },
    uSat: { value: 1.08 },
    uVignette: { value: 0.32 },
    uSunUV: { value: new THREE.Vector2(0.18, 0.88) },
    uSunVis: { value: 1 },
    uAspect: { value: 16 / 9 },
    uVeil: { value: 0.16 },
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
uniform sampler2D tDiffuse;
uniform vec3 uShadowTint, uHighTint;
uniform float uContrast, uSat, uVignette, uSunVis, uAspect, uVeil;
uniform vec2 uSunUV;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  // (a NaN / Inf from any scene shader must not survive the grade: on AMD / Direct3D it blacked the whole map)
  if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);
  vec3 col = c.rgb;
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // split tone
  float sh = 1.0 - smoothstep(0.05, 0.5, l);
  float hi = smoothstep(0.45, 0.95, l);
  col *= mix(vec3(1.0), uShadowTint, sh);
  col *= mix(vec3(1.0), uHighTint, hi);
  // S-curve around mid grey
  col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);
  // mid-tone saturation (protect near-black and near-white)
  float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float midW = smoothstep(0.02, 0.25, l2) * (1.0 - smoothstep(0.75, 1.0, l2));
  col = mix(vec3(l2), col, mix(1.0, uSat, midW));
  // anti-sepia: olive / khaki mid-tones away from the sun drift toward jade-teal (keeps the warm/cool script
  // readable instead of one mixed khaki band behind the gameplay plane — critic r3 #5)
  {
    vec2 ds = (vUv - uSunUV) * vec2(uAspect, 1.0);
    float away = smoothstep(0.35, 0.9, length(ds));
    float mx = max(col.r, max(col.g, col.b)), mn = min(col.r, min(col.g, col.b));
    float sat = mx > 1e-4 ? (mx - mn) / mx : 0.0;
    // only the low-saturation haze (sat < ~0.22): the tan gameplay bricks / hero skin are more saturated
    float olive = smoothstep(0.0, 0.06, col.r - col.b) * (1.0 - smoothstep(0.12, 0.22, sat)) * midW;
    float rb = (col.r - col.b) * olive * away;
    col.b += rb * 0.3;
    col.r -= rb * 0.1;
  }
  // sun veil: broad warm glare from the sun position + a faint diagonal fan
  vec2 d = (vUv - uSunUV) * vec2(uAspect, 1.0);
  float r = length(d);
  float veil = exp(-r * 3.6) * 0.7 + exp(-r * 9.0) * 0.55;   // gold only in a cone around the sun (critic r3 #5)
  vec2 dir = normalize(vec2(1.0, -1.2));
  float fan = r < 1.4 ? exp(-abs(dot(d, vec2(-dir.y, dir.x))) * 3.0) * smoothstep(1.4, 0.0, r) * step(0.0, dot(d, dir)) : 0.0;
  vec3 warm = vec3(1.0, 0.8, 0.5);
  col = 1.0 - (1.0 - col) * (1.0 - warm * (veil + fan * 0.25) * uVeil * uSunVis);
  // vignette (cool-dark, framing)
  vec2 v = vUv - 0.5;
  float vig = smoothstep(0.25, 0.95, length(v * vec2(1.0, 1.15)) * 1.2);
  col *= mix(vec3(1.0), vec3(0.72, 0.8, 0.82), vig * uVignette * 2.0);
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);   // (opaque: a stray alpha must never show the page behind the canvas)
}`,
};

/**
 * @param {{renderer:THREE.WebGLRenderer, scene:THREE.Scene, camera:THREE.Camera, tier?:string, bloom?:boolean,
 *          fxaa?:boolean, grade?:boolean}} o
 *   low : pass-through (look baked into materials)
 *   med : RenderPass → OutputPass → FXAA                        (+1 full-screen pass)
 *   high: RenderPass (MSAA RT) → half-res bloom → OutputPass → JungleGrade → FXAA
 * FXAA smooths the stair-steps of alpha-tested leaf cards and the waterfall/mist edges that MSAA cannot touch
 * (critic r2 #8), without alpha-to-coverage's dotted outlines.
 * @returns {{enabled:boolean, render():void, setSize(w:number,h:number):void, dispose():void, composer?:EffectComposer, gradePass?:ShaderPass}}
 */
export function createGrade(o) {
  const { renderer, scene, camera } = o;
  const tier = o.tier ?? 'high';
  if (tier === 'low') {
    return { enabled: false, render() { renderer.render(scene, camera); }, setSize() {}, dispose() {} };
  }
  const high = tier === 'high';
  const size = renderer.getSize(new THREE.Vector2());
  const pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(size.x * pr, size.y * pr, { type: THREE.HalfFloatType, samples: high ? 4 : 0 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  let bloom = null;
  if (high && o.bloom !== false) {
    bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.2, 0.45, 0.9);
    composer.addPass(bloom);
  }
  composer.addPass(new OutputPass());
  let gradePass = null;
  if (high && o.grade !== false) { gradePass = new ShaderPass(JungleGradeShader); composer.addPass(gradePass); }
  let fxaa = null;
  if (o.fxaa !== false) { fxaa = new FXAAPass(); fxaa.setSize(size.x * pr, size.y * pr); composer.addPass(fxaa); }
  const sunW = new THREE.Vector3();
  const u = gradePass?.uniforms;
  return {
    enabled: true, composer, gradePass, bloom, fxaa,
    render() {
      if (u) {
        // project the (infinitely far) visual sun to screen space
        sunW.copy(camera.position).addScaledVector(VISUAL_SUN, 1000).project(camera);
        u.uSunUV.value.set(sunW.x * 0.5 + 0.5, sunW.y * 0.5 + 0.5);
        u.uSunVis.value = sunW.z < 1 ? 1 : 0;
        u.uAspect.value = camera.aspect ?? 1.78;
      }
      composer.render();
    },
    setSize(w, h) {
      composer.setSize(w, h);
      const p = renderer.getPixelRatio();
      fxaa?.setSize(w * p, h * p);
    },
    dispose() { composer.dispose(); rt.dispose(); },
  };
}
