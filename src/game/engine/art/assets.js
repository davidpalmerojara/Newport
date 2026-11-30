// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/art/assets.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT jungle-ruins asset kit loader.
// GLBs are built by tools/blender/build_jungle_kit.py (vertex colors only, no textures).
// Every mesh gets the shared soft-cel toonMaterial driven by COLOR_0; meshes named *_Glow
// get an emissive jade glyph material; foliage gets a wind-sway variant (vertex offset
// driven by sharedUniforms.uTime, scaled by height above the asset origin).
import * as THREE from 'three';
import { loadModel } from './packedAssets.js';
import { modelUrl, assetBase } from './modelUrl.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { PALETTE } from './palette.js';
import { toonMaterial, sharedUniforms } from '../render/materials.js';

export const ASSET_NAMES = [
  'ruin_pillar_a', 'ruin_pillar_b', 'ruin_arch', 'ruin_head', 'temple_stepped',
  'jungle_tree_giant', 'palm_tree', 'fern', 'monstera', 'heliconia', 'bush_jungle',
  'stone_block', 'relic_block', 'rock_mossy_a', 'rock_mossy_b', 'crate',
  'rope_bridge_segment', 'vine_hang',
];

// Wind sway per foliage asset. h = reference height (units) at which the sway reaches `amp`;
// dir = -1 for things hanging below their pivot (vines). only = restrict to child names.
const SWAY = {
  palm_tree: { h: 7.0, amp: 0.22, flutter: 0.035 },
  fern: { h: 0.7, amp: 0.05, flutter: 0.018 },
  monstera: { h: 1.5, amp: 0.07, flutter: 0.02 },
  heliconia: { h: 1.8, amp: 0.09, flutter: 0.02 },
  bush_jungle: { h: 1.3, amp: 0.045, flutter: 0.018 },
  vine_hang: { h: 3.0, amp: 0.22, flutter: 0.03, dir: -1 },
  jungle_tree_giant: { h: 18.0, amp: 0.35, flutter: 0.06, only: ['Canopy'] },
};
const DOUBLE_SIDED = new Set(['palm_tree', 'fern', 'monstera', 'heliconia', 'bush_jungle', 'vine_hang']);

const templates = new Map();
const depthFor = new WeakMap(); // sway material -> matching wind-aware shadow depth material
const pending = new Map();
let _bodyMat = null;
let _glowMat = null;

const SWAY_GLSL = /* glsl */`
uniform float uTime; uniform float uSwayAmp; uniform float uSwayH; uniform float uSwayDir; uniform float uFlutter;
vec3 kitSway(vec3 p) {
#ifdef USE_INSTANCING
  vec3 wo = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;   // world map: a phase per instance
#else
  vec3 wo = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
#endif
  float h = clamp(uSwayDir * p.y / uSwayH, 0.0, 1.6);
  float hh = h * h;
  float ph = wo.x * 0.37 + wo.z * 0.21;
  float gust = smoothstep(0.45, 1.0, sin(uTime * 0.55 + ph * 0.5) * 0.5 + 0.5);
  float s = sin(uTime * 1.5 + ph) * 0.55 + sin(uTime * 2.7 + ph * 1.7 + p.y * 0.35) * 0.22 + gust * 0.7;
  vec3 o = vec3(s * uSwayAmp * hh, 0.0, cos(uTime * 1.25 + ph * 1.3) * uSwayAmp * 0.35 * hh);
  float fl = sin(uTime * 5.1 + dot(p, vec3(3.1, 1.7, 2.3))) * uFlutter * min(h * 2.0, 1.0);
  o += vec3(fl * 0.5, fl, fl * 0.3);
  return o;
}`;

function patchSway(shader, cfg) {
  shader.uniforms.uTime = sharedUniforms.uTime;
  shader.uniforms.uSwayAmp = { value: cfg.amp };
  shader.uniforms.uSwayH = { value: cfg.h };
  shader.uniforms.uSwayDir = { value: cfg.dir ?? 1 };
  shader.uniforms.uFlutter = { value: cfg.flutter ?? 0.02 };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${SWAY_GLSL}`)
    .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += kitSway(position);');
}

function bodyMaterial() {
  if (!_bodyMat) _bodyMat = toonMaterial({ vertexColors: true, rim: 0.5, sheen: 0.16 });
  return _bodyMat;
}

function glowMaterial() {
  if (!_glowMat) {
    // Unlit jade: reads as light at any exposure and feeds bloom when present.
    _glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(PALETTE.glyphGlow).multiplyScalar(1.15) });
    _glowMat.toneMapped = false;
    _glowMat.userData.isGlyphGlow = true;
  }
  return _glowMat;
}

function swayMaterials(name, cfg) {
  const side = DOUBLE_SIDED.has(name) ? THREE.DoubleSide : THREE.FrontSide;
  const mat = toonMaterial({ vertexColors: true, rim: 0.45, sheen: 0.2, side });
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader, r) => { base(shader, r); patchSway(shader, cfg); };
  const baseKey = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => `${baseKey()}-sway`;   // sway params are uniforms: one program for all kit foliage
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side });
  depth.onBeforeCompile = (shader) => patchSway(shader, cfg);
  depth.customProgramCacheKey = () => 'kitdepth-sway';
  return { mat, depth };
}

/** KHR_mesh_quantization stores positions as normalized ints plus a node transform. Bake that
 *  transform into float geometry so object space == asset space (wind sway uses position.y). */
function dequantize(mesh) {
  const g = mesh.geometry;
  for (const key of ['position', 'normal']) {
    const a = g.attributes[key];
    if (!a || a.array instanceof Float32Array) continue;
    const f = new Float32Array(a.count * 3);
    for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); }
    g.setAttribute(key, new THREE.BufferAttribute(f, 3));
  }
  mesh.updateMatrix();
  if (!mesh.matrix.equals(new THREE.Matrix4())) {
    g.applyMatrix4(mesh.matrix);
    mesh.position.set(0, 0, 0); mesh.quaternion.identity(); mesh.scale.set(1, 1, 1);
    mesh.updateMatrix();
  }
  g.computeBoundingBox(); g.computeBoundingSphere();
}

function prepare(name, scene) {
  const root = scene.getObjectByName(name) || scene;
  root.name = name;
  const cfg = SWAY[name];
  const sway = cfg ? swayMaterials(name, cfg) : null;
  const plainSided = DOUBLE_SIDED.has(name) && !cfg
    ? toonMaterial({ vertexColors: true, rim: 0.5, side: THREE.DoubleSide }) : null;
  // templates are cached for the whole session: level disposal (engine/perf.js disposeScene) keeps their buffers
  root.traverse((o) => { if (o.isMesh) { dequantize(o); o.geometry.userData.persistent = true; } });
  root.traverse((o) => {
    if (!o.isMesh) return;
    const glow = /_Glow$/.test(o.name) || /_Glow$/.test(o.parent?.name ?? '');
    if (o.geometry.attributes.color === undefined && !glow) {
      console.warn(`[assets] ${name}/${o.name} has no COLOR_0`);
    }
    if (glow) {
      o.material = glowMaterial();
      o.castShadow = false;
      o.receiveShadow = false;
      o.userData.glow = true;
      return;
    }
    let inSway = !!cfg;
    if (cfg?.only) {
      inSway = false;
      for (let p = o; p && p !== root.parent; p = p.parent) if (cfg.only.includes(p.name)) inSway = true;
    }
    if (inSway) {
      o.material = sway.mat;
      depthFor.set(sway.mat, sway.depth);
      o.customDepthMaterial = sway.depth;
    } else {
      o.material = plainSided || bodyMaterial();
    }
    o.castShadow = true;
    o.receiveShadow = true;
  });
  root.position.set(0, 0, 0);
  root.updateMatrixWorld(true);
  return root;
}

const _loader = new GLTFLoader();
function baseUrl() {
  return assetBase();
}

/** Loads (and caches) the named kit assets. Safe to call repeatedly / concurrently. */
export async function loadAssets(names = ASSET_NAMES) {
  await Promise.all(names.map((name) => {
    if (templates.has(name)) return null;
    if (pending.has(name)) return pending.get(name);
    const p = loadModel(_loader, name).then((gltf) => {
      templates.set(name, prepare(name, gltf.scene));
      pending.delete(name);
    });
    pending.set(name, p);
    return p;
  }));
}

/** True once `name` has been loaded. */
export function hasAsset(name) { return templates.has(name); }

/** New instance of a loaded asset (geometry + materials are shared with the cached template). */
export function cloneAsset(name) {
  const t = templates.get(name);
  if (!t) throw new Error(`[assets] "${name}" not loaded — call loadAssets() first`);
  const c = t.clone(true);
  c.traverse((o) => { if (o.isMesh && depthFor.has(o.material)) o.customDepthMaterial = depthFor.get(o.material); });
  return c;
}

/** Local-space bounding box of a loaded asset (handy for placement). */
export function assetBounds(name) {
  const t = templates.get(name);
  return t ? new THREE.Box3().setFromObject(t) : null;
}
