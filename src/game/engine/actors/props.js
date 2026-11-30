// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/actors/props.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Core gameplay props: gold relic coin (single mesh for the diorama, instanced CoinBatch for levels) and the
// readability blob shadow.
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { toonMaterial, addOutlines } from '../render/materials.js';

// ---------- Sun Coin ----------
let _coinGeo = null, _coinMats = null;
function coinParts() {
  if (_coinGeo) return { geo: _coinGeo, mats: _coinMats };
  // Lathe profile: thick rounded rim, recessed face, raised center boss
  const pts = [];
  const R = 0.36, T = 0.09;
  const prof = [
    [0, T * 0.55], [0.12, T * 0.55], [0.15, T * 0.35], [0.24, T * 0.32], [0.27, T * 0.5], [0.31, T * 0.62],
    [R, T * 0.45], [R + 0.02, 0], [R, -T * 0.45], [0.31, -T * 0.62], [0.27, -T * 0.5], [0.24, -T * 0.32], [0.15, -T * 0.35], [0.12, -T * 0.55], [0, -T * 0.55],
  ];
  for (const [x, y] of prof.slice().reverse()) pts.push(new THREE.Vector2(x, y));
  const lathe = new THREE.LatheGeometry(pts, 20);   // (art early-b3r3, perf: 28 → 20 around; a coin is ≈ 40 px on a phone)
  lathe.rotateX(Math.PI / 2); // face toward +Z
  // Flower/star emblem on both faces
  const star = new THREE.Shape();
  const N = 5;
  for (let i = 0; i <= N * 2; i++) {
    const a = (i / (N * 2)) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 === 0 ? 0.13 : 0.065;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) star.moveTo(x, y); else star.lineTo(x, y);
  }
  const em = new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1 });
  em.translate(0, 0, T * 0.52);
  const em2 = em.clone(); em2.rotateY(Math.PI);
  _coinGeo = { body: lathe, emblem: em, emblem2: em2 };
  _coinMats = {
    gold: toonMaterial({ color: PALETTE.gold, rim: 1.1, rimColor: 0xfff7c0, spec: 0.7, softSpec: true, emissive: 0x6b3a00, emissiveIntensity: 0.25 }),
    emblem: toonMaterial({ color: PALETTE.goldLight, rim: 1.0, spec: 0.75, softSpec: true, emissive: 0x7a5000, emissiveIntensity: 0.3 }),
  };
  return { geo: _coinGeo, mats: _coinMats };
}

export function createCoin() {
  const { geo, mats } = coinParts();
  const g = new THREE.Group();
  const spin = new THREE.Group();
  g.add(spin);
  const body = new THREE.Mesh(geo.body, mats.gold);
  body.castShadow = true;
  spin.add(body, new THREE.Mesh(geo.emblem, mats.emblem), new THREE.Mesh(geo.emblem2, mats.emblem));
  addOutlines(spin, PALETTE.goldDark * 0 + 0x7a3a00, 0.012);
  g.userData.spin = spin;
  g.userData.phase = 0;   // callers may seed it (deterministic screenshots); the level uses CoinBatch instead
  g.userData.update = (t) => {
    spin.rotation.y = t * 3.2 + g.userData.phase;
    spin.position.y = Math.sin(t * 2.5 + g.userData.phase) * 0.06;
  };
  return g;
}

// ---------- Coin batch: every level coin in ONE InstancedMesh (+ ONE instanced outline hull) ----------
// A Coin entity owns only an empty Object3D (so snapshot/restore tools keep working); the batch draws it. Each frame
// update() compacts the live coins near the camera into the first N instances (hidden / collected / off-screen coins
// are simply not written) → 2 draw calls (+1 shadow on med/high) for any number of coins, culled per coin.
let _batchGeo = null;
function coinBatchGeometry() {
  if (_batchGeo) return _batchGeo;
  const { geo } = coinParts();
  const gold = new THREE.Color(PALETTE.gold), light = new THREE.Color(PALETTE.goldLight);
  const tint = (g, c) => {
    const n = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k);
    const a = new Float32Array(n.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; }
    n.setAttribute('color', new THREE.BufferAttribute(a, 3));
    return n;
  };
  _batchGeo = mergeGeometries([tint(geo.body, gold), tint(geo.emblem, light), tint(geo.emblem2, light)], false);
  _batchGeo.userData.persistent = true;     // shared across level loads (disposeScene skips it)
  return _batchGeo;
}
/** Inverted-hull ink line that honours instanceMatrix (materials.outlineMaterial does not). */
function instancedOutlineMaterial(color, thickness) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uThickness: { value: thickness } },
    vertexShader: /* glsl */`
      uniform float uThickness;
      #include <common>
      void main() {
        #include <beginnormal_vertex>
        #include <begin_vertex>
        transformed += normalize(objectNormal) * uThickness;
        #include <project_vertex>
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
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
export class CoinBatch {
  /** @param {{shadows?:boolean, capacity?:number}} o */
  constructor({ shadows = true, capacity = 256 } = {}) {
    this.coins = [];
    this.capacity = capacity;
    this.scale = 1;                                          // (drawn size only: a level's look may set it; pickups unchanged)
    const geo = coinBatchGeometry();
    const mat = toonMaterial({ vertexColors: true, rim: 1.1, rimColor: 0xfff7c0, spec: 0.7, softSpec: true, emissive: 0x6b3a00, emissiveIntensity: 0.28 });
    this.mesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.hull = new THREE.InstancedMesh(geo, instancedOutlineMaterial(0x7a3a00, 0.012), capacity);
    this.hull.instanceMatrix = this.mesh.instanceMatrix;   // one matrix buffer, uploaded once per frame
    this.hull.userData.isOutline = true;
    for (const m of [this.mesh, this.hull]) {
      m.count = 0; m.frustumCulled = false; m.matrixAutoUpdate = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    }
    this.mesh.castShadow = shadows; this.mesh.receiveShadow = false; this.hull.castShadow = false;
    this.mesh.name = 'coins'; this.hull.name = 'coins-outline';
    this.group = new THREE.Group(); this.group.name = 'coinBatch';
    this.group.add(this.mesh, this.hull);
  }
  /** Register a coin-like object: needs .dead and .pose(out:{x,y,z,rot,s}) (world space). */
  add(c) { if (this.coins.length < this.capacity) this.coins.push(c); }
  /** Write the live coins within [x0, x1] into the instance buffer (call once per rendered frame). */
  update(x0 = -Infinity, x1 = Infinity) {
    const arr = this.mesh.instanceMatrix.array, pose = CoinBatch._pose;
    let n = 0, w = 0;
    for (let i = 0; i < this.coins.length; i++) {
      const c = this.coins[i];
      if (c.dead) { if (c.transient) continue; this.coins[w++] = c; continue; }   // collected pop-coins leave the list
      this.coins[w++] = c;
      c.pose(pose);
      if (pose.x < x0 || pose.x > x1) continue;
      _q.setFromAxisAngle(_up, pose.rot);
      _m.compose(_p.set(pose.x, pose.y, pose.z), _q, _s.setScalar(pose.s * this.scale));
      _m.toArray(arr, n * 16);
      n++;
    }
    this.coins.length = w;
    this.mesh.count = this.hull.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    return n;
  }
}
CoinBatch._pose = { x: 0, y: 0, z: 0, rot: 0, s: 1 };

// ---------- Blob shadow (readability: always shows where you'll land) ----------
let _blobTex = null;
function blobTexture() {
  if (_blobTex) return _blobTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(40,20,70,0.55)'); gr.addColorStop(0.6, 'rgba(40,20,70,0.35)'); gr.addColorStop(1, 'rgba(40,20,70,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  _blobTex = new THREE.CanvasTexture(c);
  _blobTex.colorSpace = THREE.SRGBColorSpace;
  return _blobTex;
}
export function createBlobShadow(size = 0.9) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = 2;
  return m;
}

