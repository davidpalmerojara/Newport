/**
 * The art dioramas (assets/models, docs/ASSETS.md, ART_DIRECTION.md §5–7):
 * GLB (meshopt + quantization) → a three.Scene with the material recipe by
 * material name, the light recipe of dioramas.json, named anchors, the json
 * cameras (desktop16x9 / mobile9x16 / screenCloseUp / photo3x2) and props.
 * Rendered with the shared renderer, transparent: the slot's CSS gradient (the
 * same `background` as the posters) shows behind, so poster → live never jumps.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { once } from '../../core/loader.js';
import { siteUrl } from '../../core/util.js';

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const gltfCache = new Map();
const loadGltf = path => {
  if (!gltfCache.has(path)) gltfCache.set(path, loader.loadAsync(siteUrl(path)));
  return gltfCache.get(path);
};

export const loadManifest = once(async () => (await fetch(siteUrl('assets/models/dioramas.json'))).json());

/** Mara is 1.70 m in the art dioramas (hero.glb × 0.967). */
export const DIORAMA_MARA_SCALE = .967;

const RECIPES = {
  M_Stone: { roughness: .9 },
  M_Foliage: { roughness: .68, side: THREE.DoubleSide },
  M_Wood: { roughness: .72 },
  M_Glaze: { physical: true, roughness: .3, clearcoat: 1, clearcoatRoughness: .1 },
  M_Metal: { roughness: .42, metalness: .7 },
  M_Cloth: { roughness: .95 },
  M_Keys: { roughness: .6 },
  M_Glow: { emissive: '#3dffc8', emissiveIntensity: .9 },
  M_Water: { color: '#0d5a63', roughness: .06 },
  M_LampGlow: { emissive: '#ffc07a', emissiveIntensity: 2.2 },
  M_Screen: { basic: true },
  M_Lens: { color: '#16202e', roughness: .05 },
};

function finish(material) {
  const base = material.name?.replace(/\.\d+$/, '');
  const recipe = RECIPES[base];
  if (!recipe) return material;
  const { physical, basic, ...params } = recipe;
  if (basic) {
    const screen = new THREE.MeshBasicMaterial({ color: '#202428', toneMapped: false });
    screen.name = base;
    return screen;
  }
  const Type = physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const next = new Type({ vertexColors: true, color: material.color ?? '#ffffff', ...params });
  if (params.emissive) next.emissive = new THREE.Color(params.emissive);
  if (params.color) next.color = new THREE.Color(params.color);
  next.name = base;
  return next;
}

function prepare(root) {
  root.traverse(object => {
    if (!object.isMesh) return;
    object.material = Array.isArray(object.material) ? object.material.map(finish) : finish(object.material);
    object.castShadow = !/Screen|Glow|LampGlow/.test(object.material.name);
    object.receiveShadow = true;
  });
  return root;
}

function lights(entry, scene, anchor, quality) {
  const recipe = entry.light ?? {};
  const extent = entry.extent ?? {};
  const radius = Math.max(...[...(extent.x ?? [-6, 6]), ...(extent.z ?? [-6, 6])].map(Math.abs)) + 1;
  for (const [name, light] of Object.entries(recipe)) {
    if (light.type === 'hemisphere') {
      scene.add(new THREE.HemisphereLight(light.sky, light.ground, light.intensity));
    } else if (light.type === 'directional') {
      const sun = new THREE.DirectionalLight(light.color, light.intensity);
      sun.position.fromArray(light.from).normalize().multiplyScalar(radius * 2.2);
      if (name === 'key' || name === 'moon') {
        sun.castShadow = quality.shadows !== false;
        sun.shadow.mapSize.setScalar(quality.shadowMapSize ?? 1024);
        Object.assign(sun.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius, near: .5, far: radius * 5 });
        sun.shadow.normalBias = .03;
        sun.shadow.bias = -.0004;
      }
      scene.add(sun);
    } else if (light.type === 'point') {
      const spots = [].concat(light.at ?? []);
      for (const spot of spots) {
        const [key, lift] = String(spot).split('+');
        const at = anchor(key)?.clone();
        if (!at) continue;
        if (lift) at.y += parseFloat(lift);
        const lamp = new THREE.PointLight(light.color, 6, 9, 2);
        lamp.position.copy(at);
        scene.add(lamp);
      }
    }
  }
}

/** Load a diorama once: { scene, entry, anchor(name), camera(name, aspect), props }. */
const dioramaCache = new Map();
export function loadDiorama(ctx, name) {
  if (dioramaCache.has(name)) return dioramaCache.get(name);
  const promise = (async () => {
    const manifest = await loadManifest();
    const entry = manifest[name];
    const gltf = await loadGltf(entry.file);
    const scene = new THREE.Scene();
    scene.add(prepare(gltf.scene));
    // The art's backdrop (distant islands, halo, moon): unlit and pre-fogged.
    if (entry.backdrop?.file) {
      try {
        const backdrop = (await loadGltf(entry.backdrop.file)).scene;
        backdrop.traverse(object => {
          if (!object.isMesh) return;
          for (const material of [].concat(object.material)) {
            material.fog = false;
            if (/^M_Halo/.test(material.name)) {
              material.depthWrite = false;
              material.transparent = true;
            }
          }
        });
        scene.add(backdrop);
      } catch (error) {
        console.warn(`[dioramas] ${name} backdrop unavailable`, error);
      }
    }
    scene.updateMatrixWorld(true);
    const anchor = key => {
      const node = scene.getObjectByName(key);
      if (node) return node.getWorldPosition(new THREE.Vector3());
      return entry.anchors?.[key] ? new THREE.Vector3(...entry.anchors[key]) : null;
    };
    lights(entry, scene, anchor, ctx.quality.settings);
    const bg = entry.background ?? {};
    reflectSky(scene, bg);
    if (bg.fog) scene.fog = new THREE.Fog(bg.fog, bg.fogNear ?? 16, bg.fogFar ?? 60);
    const floor = [];
    gltf.scene.traverse(object => { if (object.isMesh && !/FOLIAGE|GLOW/i.test(object.name)) floor.push(object); });
    const ray = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
    const groundAt = (x, z) => {
      ray.ray.origin.set(x, 3, z);
      const hit = ray.intersectObjects(floor, false)[0];
      return hit ? hit.point.y : NaN;
    };
    return { name, scene, entry, anchor, groundAt, background: bg, camera: (key, aspect) => cameraFor(entry, key, aspect) };
  })();
  dioramaCache.set(name, promise);
  return promise;
}

/**
 * The pond is the subject of the photo: give M_Water the sky to reflect (an
 * equirectangular gradient of the diorama's own background), on every tier.
 */
function reflectSky(scene, bg) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const g = canvas.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, bg.top ?? '#2a2547');
  sky.addColorStop(.48, bg.horizon ?? bg.bottom ?? '#a8789a');
  sky.addColorStop(.52, bg.bottom ?? '#e59c78');
  sky.addColorStop(1, bg.fog ?? bg.bottom ?? '#3a2e2a');
  g.fillStyle = sky;
  g.fillRect(0, 0, 64, 256);
  const env = new THREE.CanvasTexture(canvas);
  env.mapping = THREE.EquirectangularReflectionMapping;
  env.colorSpace = THREE.SRGBColorSpace;
  scene.traverse(object => {
    const material = object.material;
    if (!object.isMesh || material?.name !== 'M_Water') return;
    material.envMap = env;
    material.envMapIntensity = 1.6;
    material.metalness = .35;
    material.roughness = .08;
    material.needsUpdate = true;
  });
}

/** A PerspectiveCamera from a dioramas.json camera, keeping its vertical FOV. */
export function cameraFor(entry, key, aspect = 16 / 9) {
  const spec = entry.cameras[key ?? (aspect < 1 ? 'mobile9x16' : 'desktop16x9')];
  const camera = new THREE.PerspectiveCamera(spec.fovVerticalDeg, aspect, .05, 120);
  camera.position.fromArray(spec.position);
  camera.lookAt(new THREE.Vector3(...spec.target));
  camera.userData.target = new THREE.Vector3(...spec.target);
  return camera;
}

/** A prop placed at a world point (yaw about +Y). */
export async function loadProp(name) {
  const gltf = await loadGltf(`assets/models/${name}.glb`);
  return prepare(gltf.scene.clone(true));
}

/** CSS background of a slot = the diorama's sky gradient (as in the posters). */
export function skyCss(bg) {
  const sky = `linear-gradient(${bg.top ?? '#101216'}, ${bg.horizon ?? bg.bottom ?? '#1b2226'} 62%, ${bg.bottom ?? '#1b2226'})`;
  const glow = bg.glow;
  if (!glow || typeof glow !== 'object') return sky;
  // Same glow as the posters (blend: screen on the element).
  const halo = `radial-gradient(circle at ${glow.x * 100}% ${glow.yFromTop * 100}%, ${glow.color} 0, transparent ${glow.radiusOfHeight * 100}vh)`;
  return `${halo}, ${sky}`;
}

export { THREE };

/** The renderer settings of the art dioramas (AgX, shadows; transparent clear). */
export function configureRenderer(ctx) {
  const renderer = ctx.renderer;
  if (!renderer) return;
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = ctx.quality.settings.shadows !== false;
  renderer.shadowMap.type = THREE.PCFShadowMap;
}

/** Render a diorama scene with the shared renderer at width × height px; returns its canvas. */
export function renderDiorama(ctx, scene, camera, width, height) {
  const renderer = ctx.renderer;
  if (!renderer || renderer.getContext().isContextLost()) return null;
  const canvas = renderer.domElement;
  if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
  renderer.render(scene, camera);
  return canvas;
}
