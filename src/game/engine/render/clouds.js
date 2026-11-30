// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/clouds.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Petalwind — puffy stylized cumulus layer.
// Every cloud is a cluster of smooth low-poly spheres with a flat, knife-cut bottom;
// all clouds of a layer are merged into ONE geometry / ONE draw call. Drift and
// wraparound happen in the vertex shader (per-cloud origin attribute), so update()
// only touches two uniforms.
// Shading: lilac shade -> pure white with a soft terminator from sunDir, warm rim on
// the sun-facing silhouette (silver lining when backlit), bottom darkening, and a
// distance haze into scene fog / horizon colour.
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const vertexShader = /* glsl */`
attribute vec3 aOrigin;
attribute vec2 aInfo;      // x: 0 at the flat base -> 1 at the top, y: per-cloud random
uniform float uOffset;
uniform float uTime;
uniform vec3 uWrap;        // xMin, xMax, margin
varying vec3 vN;
varying vec3 vWPos;
varying vec2 vInfo;
#include <fog_pars_vertex>
void main() {
  float range = uWrap.y - uWrap.x;
  float ox = uWrap.x + mod(aOrigin.x + uOffset - uWrap.x, range);
  // grow / shrink near the wrap seam so clouds never pop
  float edge = smoothstep(uWrap.x, uWrap.x + uWrap.z, ox) * (1.0 - smoothstep(uWrap.y - uWrap.z, uWrap.y, ox));
  // slow "breathing" of the puffs
  vec3 lp = position * (1.0 + 0.012 * sin(uTime * 0.7 + aInfo.y * 40.0 + position.x * 0.15));
  vec3 p = vec3(ox, aOrigin.y, aOrigin.z) + lp * edge;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vWPos = world.xyz;
  vInfo = aInfo;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const fragmentShader = /* glsl */`
uniform vec3 uSunDir;
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uRimCol;
uniform vec3 uHaze;
uniform float uFogAmount;
varying vec3 vN;
varying vec3 vWPos;
varying vec2 vInfo;
#include <fog_pars_fragment>
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vWPos);
  vec3 L = normalize(uSunDir);
  // stylized key: the sun mirrored to the camera side and kept above the clouds, so
  // cumulus always read as white, sun-side-lit puffs with lilac undersides
  vec3 Lk = normalize(vec3(L.x, max(L.y, 0.45), abs(L.z) + 0.25));
  float ndl = dot(N, Lk);

  // soft terminator: lilac shade -> pure white
  float lit = smoothstep(-0.22, 0.38, ndl);
  float up = N.y * 0.5 + 0.5;                          // skylight from above
  vec3 shade = mix(uShade * 0.9, mix(uShade, uLit, 0.25), up);
  vec3 col = mix(shade, uLit, lit);

  // subtle bottom darkening (the flat underside and lower puffs)
  float bottom = 1.0 - smoothstep(0.0, 0.42, vInfo.x);
  col = mix(col, uShade * 0.84, bottom * 0.5);

  // warm rim on the sun-facing silhouette, silver lining when backlit
  float fres = 1.0 - clamp(dot(N, V), 0.0, 1.0);
  float rimMask = smoothstep(0.5, 0.92, fres) * smoothstep(-0.75, -0.35, N.y); // not on the flat base
  float sunSide = smoothstep(-0.1, 0.6, dot(N, L));
  float back = pow(clamp(dot(-V, L), 0.0, 1.0), 10.0);       // silver lining near the sun
  col = mix(col, uRimCol * 1.08, rimMask * clamp(sunSide * 0.7 + back * 1.2, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);

  // haze: distant cloud bases melt into the horizon colour, then scene fog
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, bottom * fogFactor * 0.6);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor * uFogAmount);
  #endif

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Unit-space puff layout for one cumulus (x ~ -1.8..1.8, flat base at y = 0). */
function cloudPuffs(rnd) {
  const j = (a) => (rnd() - 0.5) * 2 * a;
  const P = [];
  const stretch = 1.0 + rnd() * 0.35;
  // central dome
  P.push([j(0.08), 0.42 + j(0.05), 0, 1.0 + j(0.06)]);
  // shoulders
  P.push([-0.95 * stretch + j(0.08), 0.22 + j(0.05), 0.12 + j(0.1), 0.74 + j(0.06)]);
  P.push([0.92 * stretch + j(0.08), 0.18 + j(0.05), 0.08 + j(0.1), 0.68 + j(0.06)]);
  // small end puffs
  if (rnd() < 0.85) P.push([-1.72 * stretch + j(0.08), 0.08, 0.1 + j(0.1), 0.48 + j(0.06)]);
  if (rnd() < 0.8) P.push([1.62 * stretch + j(0.08), 0.06, 0.12 + j(0.1), 0.44 + j(0.05)]);
  // crown bumps
  if (rnd() < 0.8) P.push([-0.42 + j(0.1), 0.98 + j(0.06), -0.08, 0.6 + j(0.06)]);
  if (rnd() < 0.65) P.push([0.5 + j(0.1), 0.86 + j(0.06), 0.02, 0.52 + j(0.06)]);
  // front bottom bumps (give the base a scalloped silhouette from below)
  P.push([-0.35 + j(0.1), 0.02, 0.45, 0.55 + j(0.05)]);
  P.push([0.45 + j(0.1), 0.0, 0.4, 0.5 + j(0.05)]);
  // back mass for volume
  P.push([0.2 + j(0.2), 0.45, -0.55, 0.85 + j(0.06)]);
  return P;
}

/**
 * @param {object} o
 * @param {number} [o.count=8]
 * @param {number} [o.seed=1]
 * @param {{xMin:number,xMax:number,yMin:number,yMax:number,zMin:number,zMax:number}} [o.area]
 * @param {[number,number]} [o.scale=[5,10]]   half-width range of a cloud, world units
 * @param {THREE.Vector3} [o.sunDir]            world, normalized (kept by reference)
 * @param {number} [o.speed=0.6]                drift speed, units / second (+X)
 * @param {number} [o.fogAmount=0.55]           0..1 how much scene fog applies (clouds are huge & far)
 * @returns {{ group: THREE.Group, update: (t:number, dt?:number)=>void, material: THREE.ShaderMaterial }}
 */
export function createClouds({
  count = 8,
  seed = 1,
  area = { xMin: -160, xMax: 160, yMin: 14, yMax: 40, zMin: -220, zMax: -120 },
  scale = [5, 10],
  sunDir = new THREE.Vector3(0.4, 0.6, 0.5).normalize(),
  speed = 0.6,
  fogAmount = 0.55,
  segments = [18, 12],   // puff sphere tessellation ([12, 8] halves the triangles; plenty for distant clouds)
} = {}) {
  const rnd = mulberry32((seed * 9973 + 17) | 0);
  const sphere = new THREE.SphereGeometry(1, segments[0], segments[1]);
  const sp = sphere.attributes.position.array;
  const sn = sphere.attributes.normal.array;
  const sidx = sphere.index.array;
  const vPer = sp.length / 3;

  const pos = [], nor = [], org = [], info = [], idx = [];
  const range = area.xMax - area.xMin;
  const base = 0.0;
  const top = 1.55;
  let vOff = 0;
  for (let c = 0; c < count; c++) {
    const s = scale[0] + (scale[1] - scale[0]) * rnd();
    const ox = area.xMin + ((c + 0.5 + (rnd() - 0.5) * 0.7) / count) * range;
    const oy = area.yMin + (area.yMax - area.yMin) * rnd();
    const oz = area.zMin + (area.zMax - area.zMin) * rnd();
    const r = rnd();
    const flipX = rnd() < 0.5 ? -1 : 1;
    const puffs = cloudPuffs(rnd);
    for (const [px, py, pz, pr] of puffs) {
      for (let v = 0; v < vPer; v++) {
        let x = sp[v * 3] * pr + px * flipX;
        let y = sp[v * 3 + 1] * pr + py;
        let z = sp[v * 3 + 2] * pr * 0.85 + pz;
        let nx = sn[v * 3], ny = sn[v * 3 + 1], nz = sn[v * 3 + 2];
        // blend with the cloud-level normal so the cluster reads as one soft mass
        let cx = x * 0.6, cy = (y - 0.35) * 1.1, cz = z;
        const cl = Math.hypot(cx, cy, cz) || 1;
        nx = nx * 0.72 + (cx / cl) * 0.28; ny = ny * 0.72 + (cy / cl) * 0.28; nz = nz * 0.72 + (cz / cl) * 0.28;
        if (y < base) { y = base; nx = 0; ny = -1; nz = 0; } // knife-flat bottom
        const nl = Math.hypot(nx, ny, nz) || 1;
        pos.push(x * s, y * s, z * s);
        nor.push(nx / nl, ny / nl, nz / nl);
        org.push(ox, oy, oz);
        info.push(Math.min(1, Math.max(0, (y - base) / (top - base))), r);
      }
      for (let k = 0; k < sidx.length; k++) idx.push(sidx[k] + vOff);
      vOff += vPer;
    }
  }
  sphere.dispose();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('aOrigin', new THREE.Float32BufferAttribute(org, 3));
  geo.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 2));
  geo.setIndex(vOff > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));

  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    uOffset: { value: 0 },
    uTime: { value: 0 },
    uWrap: { value: new THREE.Vector3(area.xMin, area.xMax, Math.min(range * 0.08, 14)) },
    uSunDir: { value: sunDir },
    uLit: { value: new THREE.Color(PALETTE.cloudLit) },
    uShade: { value: new THREE.Color(PALETTE.cloudShade) },
    uRimCol: { value: new THREE.Color(PALETTE.cloudRim) },
    uHaze: { value: new THREE.Color(PALETTE.skyHorizon) },
    uFogAmount: { value: fogAmount },
  }]);
  uniforms.uSunDir.value = sunDir; // keep the caller's vector by reference

  const material = new THREE.ShaderMaterial({
    name: 'PetalwindClouds',
    uniforms,
    vertexShader,
    fragmentShader,
    fog: true,
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'clouds';
  mesh.frustumCulled = false; // vertices drift in the shader
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  const group = new THREE.Group();
  group.name = 'cloudLayer';
  group.add(mesh);

  let last = null;
  let offset = 0;
  return {
    group,
    material,
    update(t, dt) {
      if (dt === undefined) dt = last === null ? 0 : t - last;
      last = t;
      offset = (offset + dt * speed) % (area.xMax - area.xMin);
      uniforms.uOffset.value = offset;
      uniforms.uTime.value = t;
    },
  };
}
