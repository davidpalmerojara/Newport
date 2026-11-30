// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/art/packedAssets.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// (trimmed: no Artifact asset packs, no load-progress accounting; plain URL loads with the meshopt decoder)
import { modelUrl } from './modelUrl.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const artifactMode = () => false;

/** GLTF from a model name. The portfolio's models are meshopt-compressed, so every loader gets the decoder. */
export function loadModel(loader, name) {
  if (loader.setMeshoptDecoder && !loader.meshoptDecoder) loader.setMeshoptDecoder(MeshoptDecoder);
  return loader.loadAsync(modelUrl(name));
}

/** Object URL (blob:) for a texture URL. Caller revokes. */
export async function textureObjectUrl(path, url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return URL.createObjectURL(await r.blob());
}
