// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/foliage.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Instanced, wind-swayed foliage: grass tufts, flowers and drifting petals. One draw call per kind.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../art/palette.js';
import { sharedUniforms, getRamp, shaderQuality } from './materials.js';

const WIND_GLSL = /* glsl */`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;

/** Soft-cel lit instanced material with wind; supports per-instance color and shadows via toon. */
function windToonMaterial({ color = 0xffffff, wind = 0.25, vertexColors = true, rim = 0.5, side = THREE.DoubleSide } = {}) {
  const mat = new THREE.MeshToonMaterial({ color, gradientMap: getRamp(), vertexColors, side });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uWind = { value: wind };
    shader.uniforms.uSunDirView = sharedUniforms.uSunDirView;
    shader.uniforms.uRim = { value: rim };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${WIND_GLSL}\nuniform float uWind;`)
      .replace('#include <project_vertex>', `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
{
  vec3 wp = (modelMatrix * mvPosition).xyz;
  mvPosition.xyz += windOffset(wp, max(position.y, 0.0), uWind);
}
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`);
    if (shaderQuality.low) return;   // low tier: wind only, no fresnel rim
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uSunDirView; uniform float uRim;`)
      .replace('#include <opaque_fragment>', `
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => (shaderQuality.low ? 'windtoon-v2-lite' : 'windtoon-v2');   // values are uniforms: one program
  return mat;
}

function bladeGeometry(h = 0.5, w = 0.09, bend = 0.12) {
  // 3-segment tapered blade, vertex colored dark base -> bright tip
  const g = new THREE.PlaneGeometry(w, h, 1, 3);
  g.translate(0, h / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i); const t = y / h;
    p.setX(i, p.getX(i) * (1 - t * 0.92));
    p.setZ(i, p.getZ(i) + t * t * bend);
  }
  g.computeVertexNormals();
  return g;
}

function tuftGeometry(seed = 0) {
  const blades = [];
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + seed;
    const h = 0.24 + ((i * 37 + Math.round(seed * 11)) % 10) / 10 * 0.26;
    const b = bladeGeometry(h, 0.15, 0.12 + (i % 3) * 0.06);
    b.rotateZ(Math.cos(a) * 0.45);
    b.rotateX(Math.sin(a) * 0.35);
    b.rotateY(a);
    blades.push(b);
  }
  const g = mergeGeometries(blades.map((b) => b.toNonIndexed()), false);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const base = new THREE.Color(PALETTE.grassDeep), mid = new THREE.Color(PALETTE.grassMid), tip = new THREE.Color(PALETTE.grassTip);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const t = THREE.MathUtils.clamp(p.getY(i) / 0.55, 0, 1);
    if (t < 0.5) c.copy(base).lerp(mid, t * 2); else c.copy(mid).lerp(tip, (t - 0.5) * 2);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  // bias normals upward so tufts light like a soft volume, not paper
  const nrm = g.attributes.normal;
  for (let i = 0; i < nrm.count; i++) { nrm.setY(i, nrm.getY(i) * 0.3 + 0.9); }
  nrm.needsUpdate = true;
  return g;
}

/** @param {Array<{x:number,y:number,z:number,s?:number}>} spots */
let _tuftGeo = null;
export function createGrassTufts(spots) {
  const geo = (_tuftGeo ??= tuftGeometry(0.3));
  geo.userData.persistent = true;
  const mat = windToonMaterial({ wind: 0.35, rim: 0.4 });
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
  spots.forEach((p, i) => {
    e.set(0, (i * 2.399) % (Math.PI * 2), 0);
    q.setFromEuler(e);
    const sc = p.s ?? 1;
    s.set(sc, sc * (0.85 + ((i * 7) % 5) * 0.08), sc);
    m.compose(new THREE.Vector3(p.x, p.y, p.z), q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  return mesh;
}

function flowerHeadGeometry() {
  // 5 rounded petals + center dome; petals colored per-instance via instanceColor, center stays yellow via vertex color
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const pg = new THREE.SphereGeometry(0.09, 10, 6);
    pg.scale(1, 0.32, 0.62);
    pg.translate(0.1, 0, 0);
    pg.rotateY((i / 5) * Math.PI * 2);
    petals.push(pg);
  }
  const center = new THREE.SphereGeometry(0.06, 10, 6);
  center.scale(1, 0.6, 1); center.translate(0, 0.025, 0);
  const stem = new THREE.CylinderGeometry(0.014, 0.018, 0.5, 5);
  stem.translate(0, -0.25, 0);
  const leaf = new THREE.SphereGeometry(0.06, 8, 5); leaf.scale(1.6, 0.25, 0.7); leaf.translate(0.08, -0.32, 0); leaf.rotateY(0.6);
  const parts = [...petals, center, stem, leaf].map((g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); return n; });
  const cols = [];
  const white = new THREE.Color(1, 1, 1), yel = new THREE.Color(PALETTE.flowerYellow), grn = new THREE.Color(PALETTE.grassDeep);
  parts.forEach((g, gi) => {
    const c = gi < 5 ? white : gi === 5 ? yel : grn;
    const arr = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) { arr[i] = c.r; arr[i + 1] = c.g; arr[i + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  });
  const g = mergeGeometries(parts, false);
  g.translate(0, 0.5, 0);
  return g;
}

/** Flowers with per-instance petal tint. The center and stem ignore tint (multiplied by white vs vertex color trick). */
let _flowerGeo = null;
export function createFlowers(spots, colors = [PALETTE.flowerMagenta, PALETTE.flowerWhite, PALETTE.flowerYellow, PALETTE.flowerViolet, PALETTE.flowerOrange]) {
  const geo = (_flowerGeo ??= flowerHeadGeometry());
  geo.userData.persistent = true;
  const mat = windToonMaterial({ wind: 0.5, rim: 0.6, side: THREE.FrontSide });
  // Petals: vertex color white * instanceColor; center/stem use their vertex colors but get tinted too,
  // so we mix: we store a "tintMask" in color alpha-free way: petals white -> tinted, others keep hue mostly.
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3();
  const c = new THREE.Color();
  spots.forEach((p, i) => {
    e.set((((i * 13) % 7) - 3) * 0.05, i * 1.7, (((i * 5) % 7) - 3) * 0.06);
    q.setFromEuler(e);
    const sc = (p.s ?? 1) * (0.85 + ((i * 3) % 5) * 0.08);
    s.set(sc, sc * (0.8 + ((i * 11) % 7) * 0.07), sc);
    m.compose(new THREE.Vector3(p.x, p.y, p.z), q, s);
    mesh.setMatrixAt(i, m);
    c.setHex(p.color ?? colors[i % colors.length]);
    mesh.setColorAt(i, c);
  });
  // keep center/stem colors: patch shader so instanceColor only applies where vertex color is ~white
  mat.onBeforeCompile = ((prev) => (shader) => {
    prev(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <color_vertex>', `
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`);
  })(mat.onBeforeCompile);
  mat.customProgramCacheKey = () => (shaderQuality.low ? 'flower-v2-lite' : 'flower-v2');   // extra vertex patch: own program
  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Drifting petals + pollen sparkles carried by the wind. */
export function createPetalDrift({ count = 90, area = { x0: -20, x1: 20, y0: -1, y1: 9, z0: -6, z1: 6 } } = {}) {
  const g = new THREE.CircleGeometry(0.07, 6);
  g.scale(1, 0.62, 1);
  const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.95, fog: true });
  const mesh = new THREE.InstancedMesh(g, mat, count);
  const cols = [PALETTE.flowerMagenta, 0xffb3d6, PALETTE.flowerWhite, 0xffd6e8];
  const st = [];
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    st.push({
      x: area.x0 + Math.random() * (area.x1 - area.x0),
      y: area.y0 + Math.random() * (area.y1 - area.y0),
      z: area.z0 + Math.random() * (area.z1 - area.z0),
      sp: 0.6 + Math.random() * 1.2, ph: Math.random() * 6.28, rs: 1 + Math.random() * 3,
    });
    c.setHex(cols[i % cols.length]);
    mesh.setColorAt(i, c);
  }
  mesh.instanceColor.needsUpdate = true;
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  function update(t, dt) {
    for (let i = 0; i < count; i++) {
      const p = st[i];
      p.x += dt * (1.1 * p.sp + Math.sin(t * 0.7 + p.ph) * 0.5);
      p.y += dt * (Math.sin(t * 1.3 + p.ph) * 0.35 - 0.12);
      if (p.x > area.x1) p.x = area.x0;
      if (p.y < area.y0) p.y = area.y1;
      e.set(t * p.rs + p.ph, t * p.rs * 0.7, t * 0.5 + p.ph);
      q.setFromEuler(e);
      v.set(p.x, p.y, p.z);
      m.compose(v, q, s);
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update };
}

/** Additive glowing pollen motes (Points). */
export function createPollen({ count = 70, area = { x0: -16, x1: 16, y0: 0, y1: 8, z0: -4, z1: 5 } } = {}) {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = area.x0 + Math.random() * (area.x1 - area.x0);
    pos[i * 3 + 1] = area.y0 + Math.random() * (area.y1 - area.y0);
    pos[i * 3 + 2] = area.z0 + Math.random() * (area.z1 - area.z0);
    seed[i] = Math.random() * 100;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: sharedUniforms.uTime, uColor: { value: new THREE.Color(0xfff6b0) }, uPx: { value: 1 } },
    vertexShader: /* glsl */`
      attribute float seed; uniform float uTime; uniform float uPx; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uTime*0.4 + seed)*0.8 + uTime*0.25; p.x = mod(p.x + 16.0, 32.0) - 16.0;
        p.y += sin(uTime*0.9 + seed*1.7)*0.4;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        vA = 0.55 + 0.45*sin(uTime*3.0 + seed*5.0);
        gl_PointSize = uPx * (26.0 / -mv.z) * (0.6 + 0.4*vA);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; varying float vA;
      void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d);
        float a = smoothstep(0.5, 0.0, r); a = a*a;
        float cross = max(0.0, 1.0 - abs(d.x)*14.0) * smoothstep(0.5,0.0,abs(d.y)) + max(0.0, 1.0 - abs(d.y)*14.0) * smoothstep(0.5,0.0,abs(d.x));
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return { points: pts, setPixelRatio: (r) => { mat.uniforms.uPx.value = r; } };
}
