// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/jungleFlora.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Jungle flora + atmosphere: instanced ferns and broad leaves (wind-swayed), hanging vines,
// god-ray light shafts and blue morpho butterflies. Each kind is a single draw call.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../art/palette.js';
import { sharedUniforms, getRamp, shaderQuality } from './materials.js';

const WIND_GLSL = /* glsl */`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;

/** Toon material with vertex colors, per-instance tint, height-weighted wind sway and soft translucency. */
export function foliageMaterial({ wind = 0.2, rim = 0.5, translucency = 0.35, tint = true, side = THREE.DoubleSide } = {}) {
  const mat = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: getRamp(), vertexColors: true, side });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uWind = { value: wind };
    shader.uniforms.uSunDirView = sharedUniforms.uSunDirView;
    shader.uniforms.uRim = { value: rim };
    shader.uniforms.uTrans = { value: translucency };
    shader.uniforms.uTransCol = { value: new THREE.Color(PALETTE.grassTip) };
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
    if (shaderQuality.low) return;   // low tier: wind only, no rim / translucency
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`)
      .replace('#include <opaque_fragment>', `
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => (shaderQuality.low ? 'foliage-v2-lite' : 'foliage-v2');   // values are uniforms: one program
  return mat;
}

function colorByHeight(g, stops, maxH) {
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const cs = stops.map((h) => new THREE.Color(h));
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const t = THREE.MathUtils.clamp(p.getY(i) / maxH, 0, 0.999) * (cs.length - 1);
    const k = Math.floor(t);
    c.copy(cs[k]).lerp(cs[k + 1], t - k);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

function stripAttrs(g) { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k); return n; }

/** One arching pinnate fern frond along +X: spine + alternating leaflets. */
function frondGeometry(len = 1.0, segs = 9) {
  const parts = [];
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    // arch: rises then droops
    pts.push(new THREE.Vector3(t * len, Math.sin(t * Math.PI * 0.85) * len * 0.42 - t * t * len * 0.12, 0));
  }
  for (let i = 1; i < segs; i++) {
    const a = pts[i], b = pts[i + 1];
    const dir = b.clone().sub(a).normalize();
    const t = i / segs;
    const ll = 0.2 * (1 - t * 0.75) * len; // leaflet length tapers to tip
    for (const side of [-1, 1]) {
      const leaf = new THREE.BufferGeometry();
      const perp = new THREE.Vector3(0, 0, side);
      const tip = a.clone().addScaledVector(perp, ll).addScaledVector(dir, ll * 0.45).add(new THREE.Vector3(0, -ll * 0.25, 0));
      const w0 = a.clone().addScaledVector(dir, -ll * 0.18), w1 = a.clone().addScaledVector(dir, ll * 0.3);
      const mid = a.clone().addScaledVector(perp, ll * 0.5).addScaledVector(dir, ll * 0.1).add(new THREE.Vector3(0, ll * 0.06, 0));
      const v = [w0, mid, tip, w0, tip, w1, w1, tip, mid];
      leaf.setAttribute('position', new THREE.Float32BufferAttribute(v.flatMap((q) => [q.x, q.y, q.z]), 3));
      leaf.computeVertexNormals();
      parts.push(leaf);
    }
  }
  // spine
  const curve = new THREE.CatmullRomCurve3(pts);
  parts.push(stripAttrs(new THREE.TubeGeometry(curve, segs, 0.018 * len, 4, false)));
  return mergeGeometries(parts.map(stripAttrs), false);
}

export function fernGeometry(fronds = 9, len = 0.95) {
  const parts = [];
  for (let i = 0; i < fronds; i++) {
    const f = frondGeometry(len * (0.8 + ((i * 37) % 10) / 45), 9);
    f.rotateZ(0.25 + ((i * 13) % 5) * 0.06);
    f.rotateY((i / fronds) * Math.PI * 2 + (i % 2) * 0.2);
    parts.push(f);
  }
  const g = mergeGeometries(parts, false);
  colorByHeight(g, [PALETTE.leafDark, PALETTE.grassMid, PALETTE.grassTop, PALETTE.grassTip], 0.55);
  // soften normals upward for a volumetric read
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) n.setY(i, n.getY(i) * 0.4 + 0.8);
  return g;
}

/** Broad elephant-ear / banana style leaf plant: several large leaves on stalks. */
export function broadLeafGeometry(leaves = 5, size = 1.0) {
  const parts = [];
  for (let i = 0; i < leaves; i++) {
    const L = size * (0.75 + ((i * 7) % 5) * 0.08);
    const W = L * 0.55;
    const segs = 8;
    const verts = [];
    const idx = [];
    // leaf blade as 3 columns (left edge, midrib, right edge) along its length, curved + cupped
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const width = Math.sin(Math.pow(t, 0.8) * Math.PI) * W * (t < 0.15 ? 0.7 : 1);
      const y = Math.sin(t * Math.PI * 0.7) * L * 0.28 - t * t * L * 0.2;
      const x = t * L;
      for (const side of [-1, 0, 1]) {
        verts.push(x, y + (side === 0 ? 0.03 * L : -0.05 * L * Math.abs(side)), side * width * 0.5);
      }
    }
    for (let s = 0; s < segs; s++) {
      for (let c = 0; c < 2; c++) {
        const a = s * 3 + c, b = a + 1, d = a + 3, e = a + 4;
        idx.push(a, d, b, b, d, e);
      }
    }
    const blade = new THREE.BufferGeometry();
    blade.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    blade.setIndex(idx);
    blade.computeVertexNormals();
    const stalk = new THREE.CylinderGeometry(0.018 * size, 0.03 * size, 0.55 * size, 5);
    stalk.translate(0, 0.27 * size, 0);
    stalk.rotateZ(-0.35);
    blade.translate(0, 0.0, 0);
    blade.rotateZ(0.5 + ((i * 3) % 4) * 0.1);
    blade.translate(0.16 * size, 0.5 * size, 0);
    const grp = mergeGeometries([stripAttrs(blade), stripAttrs(stalk)], false);
    grp.rotateY((i / leaves) * Math.PI * 2 + i * 0.4);
    parts.push(grp);
  }
  const g = mergeGeometries(parts, false);
  colorByHeight(g, [PALETTE.leafDark, PALETTE.leafTeal, PALETTE.grassMid, PALETTE.grassTop], 1.2 * size);
  return g;
}

function placeInstances(mesh, spots, { yawJitter = true, tintVar = 0.12 } = {}) {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3();
  const c = new THREE.Color();
  spots.forEach((p, i) => {
    e.set((((i * 13) % 7) - 3) * 0.03, yawJitter ? i * 2.399 : p.ry || 0, (((i * 5) % 7) - 3) * 0.04);
    q.setFromEuler(e);
    const sc = p.s ?? 1;
    s.set(sc, sc * (0.9 + ((i * 11) % 5) * 0.05), sc);
    m.compose(new THREE.Vector3(p.x, p.y, p.z), q, s);
    mesh.setMatrixAt(i, m);
    const v = 1 - tintVar / 2 + (((i * 29) % 11) / 10) * tintVar;
    c.setRGB(v, v * (1 + ((i % 3) - 1) * 0.03), v);
    if (p.dark) c.multiplyScalar(p.dark);
    mesh.setColorAt(i, c);
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
}

let _fernGeo = null, _broadGeo = null;
export function createFerns(spots, opts = {}) {
  (_fernGeo ??= fernGeometry()).userData.persistent = true;
  const mesh = new THREE.InstancedMesh(_fernGeo, foliageMaterial({ wind: 0.28, translucency: 0.4 }), spots.length);
  placeInstances(mesh, spots, opts);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

export function createBroadLeaves(spots, opts = {}) {
  (_broadGeo ??= broadLeafGeometry(5, 1.0)).userData.persistent = true;
  const mesh = new THREE.InstancedMesh(_broadGeo, foliageMaterial({ wind: 0.16, translucency: 0.5, rim: 0.55 }), spots.length);
  placeInstances(mesh, spots, opts);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

/** Hanging vines: curved strands with small leaves; pivot at the top, sway from the tip. */
export function createVines(spots) {
  const parts = [];
  const leafG = new THREE.SphereGeometry(0.07, 6, 4); leafG.scale(1.4, 0.25, 0.8);
  spots.forEach((p, i) => {
    const L = p.len ?? 2;
    const pts = [];
    const n = 8;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      pts.push(new THREE.Vector3(p.x + Math.sin(t * 3 + i) * 0.12, p.y - t * L, p.z + Math.cos(t * 2 + i) * 0.06));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = stripAttrs(new THREE.TubeGeometry(curve, 10, 0.03, 4, false));
    parts.push(tube);
    for (let k = 1; k < 9; k++) {
      const t = k / 9;
      const pt = curve.getPoint(t);
      const lg = leafG.clone();
      lg.rotateZ((k % 2 ? 1 : -1) * 0.6);
      lg.rotateY(k * 1.3 + i);
      lg.translate(pt.x + (k % 2 ? 0.07 : -0.07), pt.y, pt.z + 0.03);
      parts.push(stripAttrs(lg));
    }
  });
  const g = mergeGeometries(parts, false);
  // vertex color: darker at top, fresh green at the tips; store "hang" (distance below anchor) in y via color
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const a = new THREE.Color(PALETTE.leafDark), b = new THREE.Color(PALETTE.grassTop), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = ((i * 7) % 13) / 13;
    c.copy(a).lerp(b, 0.35 + t * 0.5);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = foliageMaterial({ wind: 0.0, translucency: 0.3 });
  // vines sway by distance below their anchor (world y relative to anchor unknown per-vertex → use sin on x)
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => {
    prev(sh);
    sh.vertexShader = sh.vertexShader.replace('mvPosition = modelViewMatrix * mvPosition;', `
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => (shaderQuality.low ? 'vines-v2-lite' : 'vines-v2');
  const mesh = new THREE.Mesh(g, mat);
  mesh.castShadow = true;
  return mesh;
}

/** Soft additive light shafts slanting from the upper-left through the canopy. */
export function createGodRays(rays, { segment = 40 } = {}) {
  const grp = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: sharedUniforms.uTime, uColor: { value: new THREE.Color(PALETTE.godRay) } },
    vertexShader: /* glsl */`varying vec2 vUv; varying float vSeed; attribute float seed;
      void main(){ vUv = uv; vSeed = seed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */`uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying float vSeed;
      void main(){
        float edge = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
        float fall = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
        float streak = 0.75 + 0.25 * sin(vUv.x * 18.0 + vSeed * 7.0 + uTime * 0.25);
        float flick = 0.8 + 0.2 * sin(uTime * 0.7 + vSeed * 11.0);
        float a = edge * fall * streak * flick * 0.22;
        gl_FragColor = vec4(uColor * a, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  // rays are baked into one mesh per `segment`-wide x-range (a draw call per ray before); each stays culled by range
  const bySeg = new Map();
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  for (const r of rays) {
    const g = new THREE.PlaneGeometry(r.w ?? 3, r.h ?? 20, 1, 1);
    g.translate(0, -(r.h ?? 20) / 2, 0);
    g.setAttribute('seed', new THREE.Float32BufferAttribute(new Array(4).fill(r.seed ?? Math.random()), 1));
    g.applyMatrix4(M.compose(p.set(r.x, r.y, r.z), q.setFromEuler(e.set(0, 0, r.tilt ?? 0.45)), one));
    const k = Math.floor(r.x / segment);
    if (!bySeg.has(k)) bySeg.set(k, []);
    bySeg.get(k).push(g);
  }
  for (const list of bySeg.values()) {
    const g = list.length === 1 ? list[0] : mergeGeometries(list, false);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.renderOrder = 5;
    m.matrixAutoUpdate = false;
    grp.add(m);
  }
  return grp;
}

/** Blue morpho butterflies fluttering along lazy loops. */
export function createButterflies(count = 6, area = { x0: -10, x1: 10, y0: 1, y1: 5, z0: -2, z1: 3 }) {
  const wing = new THREE.PlaneGeometry(0.22, 0.18);
  wing.translate(0.11, 0, 0);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uA: { value: new THREE.Color(0x1fb8ff) }, uB: { value: new THREE.Color(0x0a2a8a) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide,
  });
  const flies = [];
  const grp = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const b = new THREE.Group();
    const l = new THREE.Mesh(wing, mat), r = new THREE.Mesh(wing, mat);
    r.scale.x = -1;
    b.add(l, r);
    grp.add(b);
    flies.push({ b, l, r, ph: i * 1.7, cx: THREE.MathUtils.lerp(area.x0, area.x1, (i + 0.5) / count), cy: THREE.MathUtils.lerp(area.y0, area.y1, ((i * 37) % 10) / 10), cz: THREE.MathUtils.lerp(area.z0, area.z1, ((i * 53) % 10) / 10) });
  }
  function update(t) {
    for (const f of flies) {
      const tt = t * 0.5 + f.ph;
      f.b.position.set(f.cx + Math.sin(tt) * 1.6, f.cy + Math.sin(tt * 2.3) * 0.5, f.cz + Math.cos(tt * 0.9) * 0.8);
      f.b.rotation.y = Math.atan2(Math.cos(tt) * 1.6, -Math.sin(tt * 0.9) * 0.8);
      const flap = Math.sin(t * 16 + f.ph * 3) * 1.1;
      f.l.rotation.y = flap; f.r.rotation.y = -flap;
      f.b.rotation.x = -0.4;
    }
  }
  return { group: grp, update };
}
