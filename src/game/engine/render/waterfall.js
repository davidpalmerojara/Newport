// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/waterfall.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Petalwind — stylized waterfall.
// `position` is the centre of the cliff lip (where the water leaves the cliff); the
// ribbon falls `height` units down (put the lip `height` above the water level) and
// arcs slightly outward along `facing`. Three draw calls:
//   1. ribbon  — scrolling streaky cyan/white shader, alpha-tested ragged edges + gaps
//   2. foam    — ONE InstancedMesh of toon-white puffs: the bulging lip on top and the
//                churning cluster at the base (bobbing / breathing / rising, all in the
//                vertex shader)
//   3. splash  — one flat quad at the base drawing two expanding wobbly foam rings
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';
import { sharedUniforms } from './materials.js';

const NOISE = /* glsl */`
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
}`;

// ---------------------------------------------------------------- ribbon
const ribbonVert = /* glsl */`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const ribbonFrag = /* glsl */`
uniform float uTime;
uniform vec2 uSize;
uniform vec3 uCyan;
uniform vec3 uDeep;
uniform vec3 uWhite;
uniform vec3 uShallow;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWPos;
#include <fog_pars_fragment>
${NOISE}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                  // 0 at the lip -> 1 at the base
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  // water accelerates as it falls
  float flow = y + v * v * uSize.y * 0.6 - uTime * 4.2;

  float side = abs(u - 0.5) * 2.0;
  // ragged, flickering side edges (alpha test)
  float en = vnoise(vec2(u * 3.0 + step(0.5, u) * 7.0, flow * 0.45));
  float edgeLimit = 0.80 + 0.2 * en - 0.1 * smoothstep(0.6, 1.0, v) + 0.08 * (1.0 - smoothstep(0.0, 0.15, v));
  if (side > edgeLimit) discard;
  // torn gaps drifting down the sheet (alpha-tested bands)
  float gap = vnoise(vec2(x * 1.1 + 4.0, flow * 0.32));
  float gapMask = smoothstep(0.12, 0.3, v) * (1.0 - smoothstep(0.72, 0.88, v));
  if (gap < 0.2 * gapMask) discard;

  // streaks
  float s1 = vnoise(vec2(x * 3.4, flow * 0.22));
  float s2 = vnoise(vec2(x * 8.0 + 13.0, flow * 0.5));
  float streak = s1 * 0.62 + s2 * 0.38;
  float aa = max(fwidth(streak), 1e-3);
  vec3 col = uCyan;
  col = mix(col, uDeep, (1.0 - smoothstep(0.34 - aa, 0.34 + aa, streak)) * 0.55);
  col = mix(col, uShallow, smoothstep(0.46 - aa, 0.46 + aa, streak) * 0.6);
  col = mix(col, uWhite, smoothstep(0.6 - aa, 0.6 + aa, streak));
  // white rim along the torn edges and around gaps
  col = mix(col, uWhite, smoothstep(edgeLimit - 0.12, edgeLimit - 0.04, side));
  col = mix(col, uWhite, (1.0 - smoothstep(0.2 * gapMask, 0.2 * gapMask + 0.06, gap)) * gapMask);
  // whiter at the lip and churning base
  col = mix(col, uWhite, 1.0 - smoothstep(0.0, 0.12, v));
  col = mix(col, uWhite, smoothstep(0.75, 0.97, v) * smoothstep(0.25, 0.5, streak + 0.1));
  // roundness: darker toward the sides, cool fresnel
  col *= mix(0.84, 1.0, 1.0 - side * side);
  vec3 V = normalize(cameraPosition - vWPos);
  float fres = 1.0 - abs(dot(normalize(vN), V));
  col = mix(col, uShallow, fres * 0.25);

  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------------------------------------------------------------- foam puffs
const foamVert = /* glsl */`
attribute vec4 aAnim;   // phase, speed, kind (0 lip, 1 bobbing base puff, 2 rising puff), amplitude
uniform float uTime;
varying vec3 vNView;
varying vec3 vViewPos;
#include <fog_pars_vertex>
void main() {
  float ph = aAnim.x, sp = aAnim.y, kind = aAnim.z, amp = aAnim.w;
  vec3 p = position;
  vec3 off = vec3(0.0);
  float k = 1.0;
  if (kind < 0.5) {                    // lip: gentle churn
    k = 1.0 + 0.1 * sin(uTime * sp + ph);
    off.y = 0.04 * sin(uTime * sp * 1.3 + ph * 2.0);
  } else if (kind < 1.5) {             // base: bob + breathe
    k = 1.0 + 0.16 * sin(uTime * sp + ph);
    off.y = amp * 0.22 * sin(uTime * sp * 0.8 + ph * 1.7);
  } else {                             // rising puff: spawn, swell, rise, shrink
    float life = fract(uTime * sp + ph);
    k = sin(life * 3.14159) * (0.7 + 0.3 * life);
    off.y = life * amp;
    off.x = sin(ph * 12.0) * life * 0.35;
  }
  // wobbly silhouette
  p *= k * (1.0 + 0.06 * sin(position.y * 5.0 + uTime * 3.0 + ph));
  vec4 inst = instanceMatrix * vec4(p, 1.0);
  inst.xyz += off;
  vec4 mvPosition = modelViewMatrix * inst;
  vViewPos = -mvPosition.xyz;
  vNView = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const foamFrag = /* glsl */`
uniform vec3 uSunDirView;
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uRimCol;
varying vec3 vNView;
varying vec3 vViewPos;
#include <fog_pars_fragment>
void main() {
  vec3 N = normalize(vNView);
  vec3 V = normalize(vViewPos);
  float ndl = dot(N, normalize(uSunDirView));
  float lit = smoothstep(-0.15, 0.35, ndl);
  float up = N.y * 0.5 + 0.5;
  vec3 col = mix(mix(uShade * 0.95, uShade, up), uLit, lit);
  float fres = 1.0 - clamp(dot(N, V), 0.0, 1.0);
  col = mix(col, uRimCol, smoothstep(0.55, 0.9, fres) * smoothstep(-0.2, 0.5, ndl) * 0.8);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------------------------------------------------------------- splash rings
const splashVert = /* glsl */`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const splashFrag = /* glsl */`
uniform float uTime;
uniform vec3 uFoam;
uniform vec3 uTint;
varying vec2 vUv;
#include <fog_pars_fragment>
${NOISE}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float ring = 0.0;
  for (int i = 0; i < 2; i++) {
    float life = fract(uTime * 0.42 + float(i) * 0.5);
    float wob = (vnoise(vec2(a * 2.5 + float(i) * 9.0, uTime * 0.8)) - 0.5) * 0.12;
    float rad = mix(0.42, 0.96, life) + wob;
    float hw = mix(0.075, 0.012, life);
    float aa = fwidth(r) * 1.2;
    float band = 1.0 - smoothstep(hw - aa, hw + aa, abs(r - rad));
    // break the ring up as it ages
    band *= step(life * 0.75, vnoise(vec2(a * 3.0 + float(i) * 4.0, float(i))));
    ring = max(ring, band);
  }
  // churn disk under the puffs
  float disk = 1.0 - smoothstep(0.3, 0.34, r + (vnoise(vec2(a * 3.0, uTime)) - 0.5) * 0.08);
  float m = max(ring, disk);
  if (m < 0.5) discard;
  vec3 col = mix(uTint, uFoam, m);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ribbon: u across, v down. Arcs outward like a projectile from the lip, slightly convex across. */
function ribbonGeometry(width, height, reach) {
  const sx = 12, sy = 48;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= sy; j++) {
    const v = j / sy;
    const vv = v * 1.03; // dip a little below the water line
    for (let i = 0; i <= sx; i++) {
      const u = i / sx;
      const c = 2 * u - 1;
      const x = c * 0.5 * width * (1 + 0.14 * vv);
      const y = -vv * height;
      const z = reach * Math.sqrt(vv) + 0.18 * width * 0.5 * (1 - c * c) * (0.4 + 0.6 * Math.min(1, vv * 3));
      pos.push(x, y, z);
      uv.push(u, 1 - v);
    }
  }
  for (let j = 0; j < sy; j++) {
    for (let i = 0; i < sx; i++) {
      const a = j * (sx + 1) + i, b = a + 1, c = a + sx + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * @param {object} o
 * @param {number} [o.width=2.2]
 * @param {number} [o.height=8]
 * @param {THREE.Vector3} o.position   centre of the cliff lip (top of the fall), world
 * @param {THREE.Vector3} [o.facing=+Z] horizontal direction the water pours toward
 * @param {number} [o.seed=1]
 * @returns {{ group: THREE.Group, update:(t:number)=>void }}
 */
export function createWaterfall({
  width = 2.2,
  height = 8,
  position = new THREE.Vector3(),
  facing = new THREE.Vector3(0, 0, 1),
  seed = 1,
  foamDetail = 2,   // icosahedron detail of a foam puff (1 = 80 tris instead of 320: plenty for distant falls)
} = {}) {
  const rnd = mulberry32(seed * 7919 + 3);
  const group = new THREE.Group();
  group.name = 'waterfall';
  group.position.copy(position);
  const f = facing.clone(); f.y = 0;
  if (f.lengthSq() < 1e-6) f.set(0, 0, 1);
  f.normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), f);

  const reach = Math.min(1.2, 0.18 * height + 0.2);
  const time = { value: 0 };
  const fogU = () => THREE.UniformsUtils.clone(THREE.UniformsLib.fog);

  // 1. ribbon
  const ribbonMat = new THREE.ShaderMaterial({
    name: 'PetalwindWaterfall',
    uniforms: {
      ...fogU(),
      uTime: time,
      uSize: { value: new THREE.Vector2(width, height) },
      uCyan: { value: new THREE.Color(PALETTE.waterMid).lerp(new THREE.Color(PALETTE.waterShallow), 0.35) },
      uDeep: { value: new THREE.Color(PALETTE.waterDeep).lerp(new THREE.Color(PALETTE.waterMid), 0.35) },
      uShallow: { value: new THREE.Color(PALETTE.waterShallow) },
      uWhite: { value: new THREE.Color(PALETTE.waterFoam) },
    },
    vertexShader: ribbonVert,
    fragmentShader: ribbonFrag,
    side: THREE.DoubleSide,
    fog: true,
  });
  const ribbon = new THREE.Mesh(ribbonGeometry(width, height, reach), ribbonMat);
  ribbon.name = 'waterfallRibbon';
  group.add(ribbon);

  // 2. foam puffs (lip + base) — one instanced draw call
  const puffs = [];
  const lipN = Math.max(4, Math.round(width / 0.38));
  for (let i = 0; i < lipN; i++) {
    const u = lipN === 1 ? 0.5 : i / (lipN - 1);
    const x = (u - 0.5) * width * 0.98;
    const s = 0.26 + 0.1 * rnd() + 0.08 * (1 - Math.abs(u - 0.5) * 2);
    puffs.push({ p: [x, 0.02 + 0.05 * rnd(), 0.12 + 0.08 * rnd()], s: [s * 1.15, s * 0.8, s], anim: [rnd() * 6.28, 2.0 + rnd() * 1.5, 0, 0] });
  }
  const baseZ = reach + 0.05;
  const baseN = Math.max(7, Math.round(width * 4.5));
  for (let i = 0; i < baseN; i++) {
    const a = (i / baseN) * Math.PI * 2 + rnd() * 0.5;
    const rr = (0.35 + 0.35 * rnd()) * width * 0.55;
    const s = (0.34 + 0.3 * rnd()) * Math.min(1.4, 0.55 + width * 0.25);
    puffs.push({
      p: [Math.cos(a) * rr * 1.2, -height + 0.05 + 0.1 * rnd(), baseZ + Math.sin(a) * rr * 0.6],
      s: [s, s * 0.9, s], anim: [rnd() * 6.28, 1.6 + rnd() * 1.4, 1, 1],
    });
  }
  // a big central churn
  puffs.push({ p: [0, -height + 0.1, baseZ], s: [width * 0.38, width * 0.3, width * 0.32], anim: [0, 1.8, 1, 0.6] });
  const riseN = Math.max(5, Math.round(width * 3));
  for (let i = 0; i < riseN; i++) {
    const s = (0.22 + 0.2 * rnd()) * Math.min(1.4, 0.55 + width * 0.25);
    puffs.push({
      p: [(rnd() - 0.5) * width * 0.9, -height + 0.25, baseZ + (rnd() - 0.3) * 0.5],
      s: [s, s, s], anim: [i / riseN + rnd() * 0.1, 0.45 + rnd() * 0.25, 2, 0.9 + rnd() * 0.8],
    });
  }
  const foamGeo = new THREE.IcosahedronGeometry(1, foamDetail);
  const anim = new Float32Array(puffs.length * 4);
  puffs.forEach((q, i) => anim.set(q.anim, i * 4));
  foamGeo.setAttribute('aAnim', new THREE.InstancedBufferAttribute(anim, 4));
  const foamMat = new THREE.ShaderMaterial({
    name: 'PetalwindFoamPuffs',
    uniforms: {
      ...fogU(),
      uTime: time,
      uSunDirView: sharedUniforms.uSunDirView,
      uLit: { value: new THREE.Color(PALETTE.waterFoam) },
      uShade: { value: new THREE.Color(PALETTE.cloudShade).lerp(new THREE.Color(PALETTE.waterShallow), 0.35) },
      uRimCol: { value: new THREE.Color(PALETTE.cloudRim) },
    },
    vertexShader: foamVert,
    fragmentShader: foamFrag,
    fog: true,
  });
  const foam = new THREE.InstancedMesh(foamGeo, foamMat, puffs.length);
  foam.name = 'waterfallFoam';
  const m = new THREE.Matrix4();
  const qI = new THREE.Quaternion();
  puffs.forEach((q, i) => {
    m.compose(new THREE.Vector3(...q.p), qI, new THREE.Vector3(...q.s));
    foam.setMatrixAt(i, m);
  });
  foam.instanceMatrix.needsUpdate = true;
  // puffs are displaced in the vertex shader (rising puffs climb up to ~amp, everything breathes): cull against the
  // instance bounds padded for that motion instead of never culling (the foam used to draw even off screen)
  foam.computeBoundingSphere();
  foam.boundingSphere.radius += 2.5;
  group.add(foam);

  // 3. splash rings on the water
  const R = width * 1.25 + 0.6;
  const splashGeo = new THREE.PlaneGeometry(R * 2, R * 2);
  splashGeo.rotateX(-Math.PI / 2);
  const splashMat = new THREE.ShaderMaterial({
    name: 'PetalwindSplash',
    uniforms: {
      ...fogU(),
      uTime: time,
      uFoam: { value: new THREE.Color(PALETTE.waterFoam) },
      uTint: { value: new THREE.Color(PALETTE.caustic) },
    },
    vertexShader: splashVert,
    fragmentShader: splashFrag,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
  });
  const splash = new THREE.Mesh(splashGeo, splashMat);
  splash.name = 'waterfallSplash';
  splash.position.set(0, -height + 0.1, baseZ);
  group.add(splash);

  return {
    group,
    update(t) { time.value = t; },
  };
}
