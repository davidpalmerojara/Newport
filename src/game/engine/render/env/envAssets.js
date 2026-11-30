// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/envAssets.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT environment kit loader (env_*.glb from tools/blender/env_build.py + the procedural leaf atlas).
// Unlike src/art/assets.js (whole Object3D templates), the environment is composed from raw geometries
// so layers.js can instance them per depth plane with per-layer materials:
//   loadEnvAssets(names) -> Map(name -> [{ name, geometry, leaves }])
// Meshes named *Leaves are alpha-tested foliage cards (TEXCOORD_0 into the atlas); everything else is solid.
import * as THREE from 'three';
import { loadModel, textureObjectUrl } from '../../art/packedAssets.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { modelUrl, assetBase } from '../../art/modelUrl.js';

export const ENV_ASSET_NAMES = [
  'env_canopy_wall_a', 'env_canopy_wall_b', 'env_canopy_far', 'env_liana_curtain', 'env_liana_curtain_b', 'env_understory_trees', 'env_fern_cluster_bg',
  'env_palm_cluster', 'env_fg_leaves', 'env_fg_leaves_b', 'env_fg_leaves_c', 'env_fg_hang', 'env_shore_plants', 'env_island_mid',
  'env_giant_trunk', 'env_strangler_fig', 'env_snag', 'env_temple_far', 'env_ruin_wall_mid', 'env_rocks_shore',
  'env_cliff_falls', 'env_cliff_falls_lo', 'env_temple_ruin', 'env_ruin_gate', 'env_ruin_arch',
];

const cache = new Map();
const pending = new Map();
const loader = new GLTFLoader();

function toFloat(attr, n) {
  if (!attr || attr.array instanceof Float32Array) return attr;
  const f = new Float32Array(attr.count * n);
  for (let i = 0; i < attr.count; i++) {
    f[i * n] = attr.getX(i);
    if (n > 1) f[i * n + 1] = attr.getY(i);
    if (n > 2) f[i * n + 2] = attr.getZ(i);
  }
  return new THREE.BufferAttribute(f, n);
}

/** KHR_mesh_quantization: bake node transforms into float geometry so object space == asset space. */
function extract(name, gltf) {
  const parts = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone();
    g.setAttribute('position', toFloat(g.attributes.position, 3));
    if (g.attributes.normal) g.setAttribute('normal', toFloat(g.attributes.normal, 3));
    g.applyMatrix4(o.matrixWorld);
    if (g.attributes.normal) {
      // renormalize after the (possibly non-uniform) quantization scale
      const n = g.attributes.normal;
      const v = new THREE.Vector3();
      for (let i = 0; i < n.count; i++) { v.fromBufferAttribute(n, i).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
    }
    g.computeBoundingBox();
    g.computeBoundingSphere();
    parts.push({ name: o.name, geometry: g, leaves: /Leaves$/.test(o.name) });
  });
  return parts;
}

/** Loads (and caches) env assets; missing files resolve to an empty part list (logged once). */
export async function loadEnvAssets(names = ENV_ASSET_NAMES) {
  await Promise.all(names.map((name) => {
    if (cache.has(name)) return null;
    if (pending.has(name)) return pending.get(name);
    const p = loadModel(loader, name)
      .then((gltf) => cache.set(name, extract(name, gltf)))
      .catch((e) => { console.warn(`[env] missing ${name}`, e?.message ?? e); cache.set(name, []); })
      .finally(() => pending.delete(name));
    pending.set(name, p);
    return p;
  }));
  const out = new Map();
  for (const n of names) out.set(n, cache.get(n) ?? []);
  return out;
}

export function envAsset(name) { return cache.get(name) ?? []; }

/** Register procedurally built parts ([{ name, geometry, leaves }]) under an asset name (e.g. the canopy's crowns). */
export function registerEnvAsset(name, parts) { cache.set(name, parts); }

const _atlas = new Map();
/** Leaf atlas (R grey detail * vertex colour, G edge band, A mask). 1024x1280; tier 'low' loads the 512x640 version. */
export function loadLeafAtlas(tier = 'high') {
  const key = tier === 'low' ? 'lo' : 'hi';
  if (_atlas.has(key)) return _atlas.get(key);
  const url = `${assetBase()}textures/${tier === 'low' ? 'env_leaves_lo' : 'env_leaves'}.webp`;   // (lossless WebP, pixel-identical to the old PNG)
  // fetch → blob URL: works in the claude.ai Artifact sandbox (opaque origin) where a cross-origin <img> for
  // WebGL would need CORS; the blob URL is same-origin to the page.
  const file = `textures/${tier === 'low' ? 'env_leaves_lo' : 'env_leaves'}.webp`;
  const p = textureObjectUrl(file, url)
    .then((u) => new THREE.TextureLoader().loadAsync(u).finally(() => URL.revokeObjectURL(u)))
    .then((t) => {
    t.flipY = false;                 // glTF UV convention
    t.colorSpace = THREE.NoColorSpace; // detail factors, not colours
    t.anisotropy = tier === 'high' ? 4 : 2;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  }).catch((e) => { console.warn('[env] leaf atlas missing', e?.message ?? e); return null; });
  _atlas.set(key, p);
  return p;
}
