// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/waterDressing.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Life on the jungle water (instanced, 3–4 draw calls): lily pads (clustered, some with lotus blooms),
// drifting fallen leaves, and reed clumps at the shores. Everything is soft-cel lit (toonMaterial rim +
// sheen), so it shares the key light and fog with the rest of the scene.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../../art/palette.js';
import { toonMaterial, sharedUniforms } from '../materials.js';
import { rng } from './envCommon.js';

const C = (h) => new THREE.Color(h);

function colorize(g, fn) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { fn(p.getX(i), p.getY(i), p.getZ(i), c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** Lily pad: notched disc with a slightly raised rim and radial vein shading (unit radius). */
function padGeometry() {
  const seg = 18, notch = 0.45;
  const pos = [0, 0.02, 0], idx = [];
  const ring = [], rim = [];
  for (let i = 0; i <= seg; i++) {
    const a = notch / 2 + (i / seg) * (Math.PI * 2 - notch);
    ring.push([Math.cos(a) * 0.62, 0.015, Math.sin(a) * 0.62]);
    rim.push([Math.cos(a), 0.05 + 0.02 * Math.sin(a * 5), Math.sin(a)]);
  }
  for (const v of ring) pos.push(...v);
  for (const v of rim) pos.push(...v);
  const n = seg + 1;
  for (let i = 0; i < seg; i++) {
    idx.push(0, 1 + i + 1, 1 + i);
    const a = 1 + i, b = 1 + i + 1, c = 1 + n + i, d = 1 + n + i + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // critic r4: the pads read as bright lime stickers -> darker, wet, desaturated greens (per-instance tint below)
  const dark = C(0x143a22), mid = C(0x2b5a2e), lit = C(0x557f34);
  return colorize(g.toNonIndexed(), (x, y, z, c) => {
    const r = Math.hypot(x, z), a = Math.atan2(z, x);
    const vein = Math.pow(Math.abs(Math.cos(a * 4.5)), 12);
    c.copy(mid).lerp(lit, Math.min(1, r * 0.8)).lerp(dark, vein * 0.35 + (r < 0.1 ? 0.5 : 0));
  });
}

/** Lotus bloom: two rings of cupped petals + golden centre. */
function lotusGeometry() {
  const parts = [];
  const petal = new THREE.SphereGeometry(0.2, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  petal.scale(0.55, 1.5, 1.0);
  petal.translate(0, 0, 0.12);
  for (let ring = 0; ring < 2; ring++) {
    const n = ring ? 6 : 8;
    for (let i = 0; i < n; i++) {
      const p = petal.clone();
      p.rotateX(ring ? -0.35 : -0.9);
      p.rotateY((i / n) * Math.PI * 2 + ring * 0.3);
      if (ring) p.scale(0.8, 0.9, 0.8);
      parts.push(p.toNonIndexed());
    }
  }
  const c = new THREE.SphereGeometry(0.07, 6, 4); c.translate(0, 0.08, 0);
  parts.push(c.toNonIndexed());
  for (const p of parts) for (const k of Object.keys(p.attributes)) if (k !== 'position' && k !== 'normal') p.deleteAttribute(k);
  const g = mergeGeometries(parts, false);
  const tip = C(PALETTE.flowerMagenta), base = C(PALETTE.flowerWhite), gold = C(PALETTE.flowerYellow);
  return colorize(g, (x, y, z, col) => {
    if (Math.hypot(x, z) < 0.075 && y > 0.04) col.copy(gold);
    else col.copy(base).lerp(tip, THREE.MathUtils.clamp(y / 0.3, 0, 1) * 0.85);
  });
}

/** Fallen leaf: flat lanceolate blade (unit length along x). */
function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.25, 0.22, 0.7, 0.2, 1, 0);
  s.bezierCurveTo(0.7, -0.2, 0.25, -0.22, 0, 0);
  const g = new THREE.ShapeGeometry(s, 5);
  g.rotateX(-Math.PI / 2);
  g.translate(-0.5, 0.01, 0);
  g.computeVertexNormals();
  return colorize(g.toNonIndexed(), (x, y, z, c) => c.setRGB(1, 1, 1).multiplyScalar(0.85 + 0.15 * (x + 0.5)));
}

/** Reed clump: 7–9 tapering curved blades. */
function reedGeometry() {
  const parts = [];
  const r = rng(5);
  for (let i = 0; i < 9; i++) {
    const h = 1.1 + r() * 1.3, w = 0.07 + r() * 0.04;
    const b = new THREE.PlaneGeometry(w, h, 1, 4);
    b.translate(0, h / 2, 0);
    const p = b.attributes.position;
    const bend = (r() - 0.3) * 0.5;
    for (let k = 0; k < p.count; k++) {
      const t = p.getY(k) / h;
      p.setX(k, p.getX(k) * (1 - t * 0.9) + bend * t * t * h * 0.5);
    }
    b.rotateY(r() * Math.PI);
    b.translate((r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.4);
    b.computeVertexNormals();
    parts.push(b.toNonIndexed());
  }
  for (const p of parts) for (const k of Object.keys(p.attributes)) if (k !== 'position' && k !== 'normal') p.deleteAttribute(k);
  const g = mergeGeometries(parts, false);
  const dark = C(0x1c4a2a), mid = C(0x4c8a34), tip = C(0xc8c46a);
  return colorize(g, (x, y, z, c) => { const t = Math.min(1, y / 2.2); c.copy(dark).lerp(mid, Math.min(1, t * 2)).lerp(tip, Math.max(0, t - 0.55) * 1.6); });
}

function swayMaterial(o, { amp = 0.05, drift = 0 } = {}) {
  const mat = toonMaterial(o);
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => {
    prev(sh);
    sh.uniforms.uTime = sharedUniforms.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <project_vertex>', `
vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.37 + ip.z * 0.61;
  mvPosition.x += sin(uTime * 0.5 + ph) * ${drift.toFixed(3)} + sin(uTime * 1.7 + ph * 3.0) * ${amp.toFixed(3)} * max(position.y, 0.0);
  mvPosition.z += cos(uTime * 0.4 + ph) * ${(drift * 0.6).toFixed(3)};
  mvPosition.y += sin(uTime * 1.1 + ph * 2.0) * 0.015;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`);
  };
  const key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => `${key}-sway-${amp}-${drift}`;
  return mat;
}

/**
 * @param {object} o
 * @param {Array<{x0:number,z0:number,x1:number,z1:number}>} o.boxes   shore footprints (gameplay pillars…)
 * @param {Array<{x:number,z:number,r:number,kind?:number}>} o.circles props / waterfall bases in the water
 * @param {number} o.xMin @param {number} o.xMax
 * @param {number} [o.waterY=-3.2] @param {'low'|'med'|'high'} [o.tier] @param {number} [o.seed=11]
 */
export function createWaterDressing(o) {
  const waterY = o.waterY ?? -3.2, tier = o.tier ?? 'high';
  const r = rng(o.seed ?? 11);
  const group = new THREE.Group();
  group.name = 'env-water-dressing';
  const k = tier === 'low' ? 0.45 : tier === 'med' ? 0.75 : 1;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
  const blocked = (x, z, pad = 0.4) => o.boxes.some((b) => x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad)
    || o.circles.some((c) => Math.hypot(x - c.x, z - c.z) < c.r + pad + (c.kind ? 2.5 : 0));

  // ---- lily pads: clusters in calm water behind the gameplay strip and around shores
  const pads = [], lotus = [];
  // fewer clusters, mostly tucked against shores (pillars, props) where calm water would hold them
  const nClusters = Math.round(((o.xMax - o.xMin) / 9) * k);
  const shoreAnchors = [...o.boxes.map((b) => ({ x: b.x0 + r() * (b.x1 - b.x0), z: b.z0 - 1.2 - r() * 1.5 })), ...o.circles.filter((c) => !c.kind).map((c) => ({ x: c.x + (r() - 0.5) * c.r * 2, z: c.z + c.r + 0.8 }))];
  for (let i = 0; i < nClusters; i++) {
    const a = shoreAnchors.length && r() < 0.7 ? shoreAnchors[Math.floor(r() * shoreAnchors.length)] : null;
    const cx = a ? a.x : o.xMin + r() * (o.xMax - o.xMin), cz = a ? a.z : -4 - Math.pow(r(), 1.4) * 26;
    const n = 3 + Math.floor(r() * 9);
    for (let j = 0; j < n; j++) {
      const x = cx + (r() - 0.5) * 3.2, z = cz + (r() - 0.5) * 2.2;
      if (blocked(x, z)) continue;
      const s = 0.28 + Math.pow(r(), 2) * 0.55;
      pads.push({ x, z, s, ry: r() * Math.PI * 2 });
      if (r() < 0.12) lotus.push({ x: x + 0.05, z, s: 0.8 + r() * 0.5 });
    }
  }
  const padMesh = new THREE.InstancedMesh(padGeometry(), swayMaterial({ vertexColors: true, rim: 0.12, sheen: 0.18, spec: 0.1 }, { amp: 0, drift: 0.02 }), pads.length);
  const padTints = [0xffffff, 0xd8e0c8, 0xb8c4a8, 0xc9a58a, 0x9fae8c].map(C);   // green / olive / bronze young pads
  pads.forEach((p, i) => {
    e.set((r() - 0.5) * 0.06, p.ry, (r() - 0.5) * 0.06); q.setFromEuler(e);
    m4.compose(pv.set(p.x, waterY + 0.01 + i * 0.0004, p.z), q, sv.set(p.s, p.s, p.s));
    padMesh.setMatrixAt(i, m4);
    padMesh.setColorAt(i, padTints[r() < 0.5 ? 0 : 1 + Math.floor(r() * 4)]);
  });
  padMesh.receiveShadow = true;
  group.add(padMesh);
  if (lotus.length) {
    const lm = new THREE.InstancedMesh(lotusGeometry(), swayMaterial({ vertexColors: true, rim: 0.7, sheen: 0.1, emissive: 0x3a0a20, emissiveIntensity: 0.25 }, { amp: 0, drift: 0.02 }), lotus.length);
    lotus.forEach((p, i) => { e.set(0, r() * 6.28, 0); q.setFromEuler(e); m4.compose(pv.set(p.x, waterY + 0.03, p.z), q, sv.setScalar(p.s)); lm.setMatrixAt(i, m4); });
    group.add(lm);
  }

  // ---- drifting fallen leaves (warm accents: ochre, rust, lime)
  const nLeaves = Math.round(((o.xMax - o.xMin) * 1.4) * k);
  const leafCols = [0xd9a441, 0xb8612e, 0x9cc54a, 0x6f9a3a, 0xe0c060].map(C);
  const leaves = new THREE.InstancedMesh(leafGeometry(), swayMaterial({ vertexColors: true, rim: 0.3, sheen: 0.2 }, { amp: 0, drift: 0.35 }), nLeaves);
  let nl = 0;
  for (let i = 0; i < nLeaves; i++) {
    const x = o.xMin + r() * (o.xMax - o.xMin), z = -3.2 - Math.pow(r(), 1.2) * 30;
    if (blocked(x, z, 0.2)) continue;
    e.set(0, r() * Math.PI * 2, 0); q.setFromEuler(e);
    const s = 0.18 + r() * 0.22;
    m4.compose(pv.set(x, waterY + 0.012, z), q, sv.set(s, s, s));
    leaves.setMatrixAt(nl, m4);
    leaves.setColorAt(nl, leafCols[Math.floor(r() * leafCols.length)]);
    nl++;
  }
  leaves.count = nl;
  group.add(leaves);

  // ---- reeds at shores (back side of the gameplay pillars, around props)
  const reeds = [];
  for (const b of o.boxes) {
    const n = Math.max(1, Math.round((b.x1 - b.x0) * 0.5 * k));
    for (let i = 0; i < n; i++) if (r() < 0.8) reeds.push({ x: b.x0 + r() * (b.x1 - b.x0), z: b.z0 - 0.35 - r() * 0.7, s: 0.6 + r() * 0.6 });
  }
  for (const c of o.circles) {
    if (c.kind) continue;
    const n = Math.round(2 * k + r() * 2);
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2; reeds.push({ x: c.x + Math.cos(a) * (c.r + 0.3), z: c.z + Math.sin(a) * (c.r + 0.3), s: 0.7 + r() * 0.7 }); }
  }
  if (reeds.length && o.reeds !== false) {
    const rm = new THREE.InstancedMesh(reedGeometry(), swayMaterial({ vertexColors: true, rim: 0.6, sheen: 0.15, side: THREE.DoubleSide }, { amp: 0.04, drift: 0 }), reeds.length);
    reeds.forEach((p, i) => { e.set(0, r() * 6.28, 0); q.setFromEuler(e); m4.compose(pv.set(p.x, waterY - 0.1, p.z), q, sv.set(p.s, p.s * (0.8 + r() * 0.5), p.s)); rm.setMatrixAt(i, m4); });
    rm.castShadow = false;
    group.add(rm);
  }
  return {
    group,
    counts: { pads: pads.length, lotus: lotus.length, leaves: nl, reeds: reeds.length },
    dispose() { group.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); },
  };
}
