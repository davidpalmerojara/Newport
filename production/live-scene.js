import {
  AgXToneMapping, Color, DirectionalLight, HemisphereLight, MathUtils,
  OrthographicCamera, PCFShadowMap, Quaternion, Raycaster, Scene, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';

import { createMaraShot, maraDuration } from './mara-shot.js';
import { createCameraProp } from './mara-camera.js';
import { createMaraWorkspace } from './mara-workspace.js';
import { sampleMosaic } from '../mara-mosaic.js';

const { lerp, smoothstep } = MathUtils;

function stoneFinish(material, glaze, chalk, isArch) {
  material.onBeforeCompile = shader => {
    shader.uniforms.glaze = isArch ? glaze : { value: 0 };
    shader.uniforms.chalk = isArch ? chalk : { value: 0 };
    shader.uniforms.peach = { value: new Color('#ec9673') };
    shader.uniforms.lilac = { value: new Color('#a081ef') };
    shader.vertexShader = `varying vec3 stagePosition;\n${shader.vertexShader}`;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n stagePosition = (modelMatrix * vec4(transformed, 1.)).xyz;');
    shader.fragmentShader = `
      varying vec3 stagePosition;
      uniform float glaze, chalk;
      uniform vec3 peach, lilac;
      float stoneHash(vec3 p) {
        p = fract(p * .3183099 + vec3(.19, .33, .13));
        p *= 17.;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float stoneNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f*f*(3. - 2.*f);
        return mix(mix(mix(stoneHash(i), stoneHash(i + vec3(1,0,0)), f.x),
                       mix(stoneHash(i + vec3(0,1,0)), stoneHash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(stoneHash(i + vec3(0,0,1)), stoneHash(i + vec3(1,0,1)), f.x),
                       mix(stoneHash(i + vec3(0,1,1)), stoneHash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
    ${shader.fragmentShader}`;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float tint = smoothstep(-2.1, 2.1, stagePosition.x);
      float grains = .65 * stoneNoise(stagePosition * 35.) + .35 * stoneNoise(stagePosition * 9.);
      float luminosity = dot(diffuseColor.rgb, vec3(.24, .66, .10));
      float weather = .73 + .49 * luminosity + .25 * grains;
      float enamel = smoothstep(0., .65, glaze * 1.08 - tint * .34);
      diffuseColor.rgb = mix(vec3(luminosity), diffuseColor.rgb, .70) * (.68 + .57 * grains);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .40, .36) * weather, chalk * (1. - enamel));
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(peach, lilac, tint) * weather, enamel);
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      vec3 surfaceX = dFdx(-vViewPosition), surfaceY = dFdy(-vViewPosition);
      vec3 crossX = cross(surfaceY, normal), crossY = cross(normal, surfaceX);
      float det = dot(surfaceX, crossX);
      vec3 grainNormal = sign(det) * (dFdx(grains) * crossX + dFdy(grains) * crossY);
      normal = normalize(max(abs(det), .000001) * normal - mix(.011, .006, enamel) * grainNormal);
    `);
  };
}

/**
 * The live diorama of the home page (ruins + Mara + camera prop + workspace).
 * It draws into the SHARED renderer owned by src/core (one three.js, one WebGL
 * context); callers copy `renderer.domElement` into their own 2D surfaces.
 * Temporary adapter until src/mara (rig) and the art agent's scenes land.
 */
export async function openScene({ renderer, assetBase, quality = {} } = {}) {
  const owned = !renderer;
  renderer ??= new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  const base = assetBase ?? new URL('./', import.meta.url).href;
  // The shared renderer may have been configured by another scene: restore ours.
  function configure() {
    renderer.setClearColor(0, 0);
    renderer.toneMapping = AgXToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = quality.shadows !== false;
    renderer.shadowMap.type = PCFShadowMap;
  }
  try {
    configure();

    const loader = new GLTFLoader();
    const [environment, character] = await Promise.all(['mara-ruins', 'mara-character'].map(name =>
      loader.loadAsync(new URL(`${name}.glb`, base).href)));
    const scene = new Scene();
    environment.scene.updateMatrixWorld(true);
    const bedrock = [];
    environment.scene.traverse(object => {
      if (object.isMesh && object.name.startsWith('Excavated_bedrock')) bedrock.push(object);
    });
    const floorRay = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
    const intersections = [];
    function groundAt(x, z) {
      floorRay.ray.origin.set(x, 1, z);
      intersections.length = 0;
      floorRay.intersectObjects(bedrock, false, intersections);
      return intersections[0]?.point.y ?? -.16;
    }
    // An untouched copy of the character for src/mara (the keyframed actor below poses the original).
    const characterGltf = { ...character, scene: cloneSkinned(character.scene) };
    const { actor, move, explore, reachHands, handCenter, work, restoreHands } = createMaraShot(character.scene, groundAt);
    const { camera: cameraProp, screen, aspect: photoAspect } = createCameraProp();
    scene.add(environment.scene, actor, cameraProp);
    const glaze = { value: 0 };
    const chalk = { value: 0 };
    let glyph;
    const stoneTints = [
      ['ruin_arch', [.393, .46, .38]], ['ruin_pillar_a', [.35, .42, .36]],
      ['ruin_pillar_b', [.38, .43, .35]], ['temple_stepped', [.205, .265, .21]],
      ['fern', [.30, .49, .31]],
    ];
    scene.traverse(object => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = !object.isSkinnedMesh;
      object.frustumCulled = !object.isSkinnedMesh;
      const { material } = object;
      const tint = stoneTints.find(([name]) => material.name.startsWith(name));
      if (tint) material.color.setRGB(...tint[1]);
      if (material.name.startsWith('ruin_') || material.name.startsWith('temple_') || material.name === 'Dark limestone') {
        stoneFinish(material, glaze, chalk, material.name.startsWith('ruin_arch'));
      }
      if (object.name === 'Glyph_Glow') glyph = material;
    });

    const sky = new HemisphereLight(0xc9d3e1, 0x574538, .85);
    const key = new DirectionalLight(0xffd8ae, 2.40);
    key.position.set(-3.6, 9, 6);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(quality.shadowMapSize ?? 1024);
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 8, bottom: -6, far: 24 });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.normalBias = .035;
    key.shadow.bias = -.0003;
    key.shadow.radius = 3;
    const rim = new DirectionalLight(0x7ea9ff, 3.7);
    rim.position.set(4.9, 5, -4);
    const fill = new DirectionalLight(0xffeddd, .42);
    fill.position.set(3, 2.4, 5);
    scene.add(sky, key, rim, fill);
    const camera = new OrthographicCamera(-5.45, 5.45, 4.5417, -4.5417, .1, 55);
    const jade = new Color('#719c72');
    const violet = new Color('#ae96f5');
    const warm = new Color('#ffd8ae');
    const paper = new Color('#fff3f0');
    const canvas = renderer.domElement;
    const look = new Vector3(0, 2.37, -.22);
    const projection = new Vector3();
    const bodyHeight = 2.05;
    const left = new Vector3();
    const right = new Vector3();
    const ledge = new Vector3(-1.81, 0, 2.0);
    ledge.y = groundAt(ledge.x, ledge.z);
    const photoYaw = 2.23;
    const turnAround = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI);
    const reviewRotation = new Quaternion();
    let workspace;
    let capturedMosaic;

    function lightGlyph(enamel) {
      if (!glyph) return;
      glyph.color.copy(jade).lerp(violet, enamel);
      glyph.emissive.copy(glyph.color);
      glyph.emissiveIntensity = .19 + .20 * enamel;
    }

    // The shared Mara of src/mara (createMara) can replace the keyframed actor
    // beat by beat: draw({ actor: 'external' }) shows her instead.
    let external = null;
    let externalShown = false;
    function adopt(object3d) {
      external = object3d;
      object3d.traverse(object => {
        if (!object.isMesh) return;
        object.castShadow = true;
        object.frustumCulled = false;
      });
      object3d.visible = false;
      scene.add(object3d);
    }

    function framing(view, target = externalShown ? external : actor) {
      scene.updateMatrixWorld();
      const foot = projection.setFromMatrixPosition(target.matrixWorld).project(view);
      const x = (foot.x + 1) / 2;
      const y = (1 - foot.y) / 2;
      const head = projection.setFromMatrixPosition(target.matrixWorld);
      head.y += bodyHeight;
      head.project(view);
      return { x, y, height: y - (1 - head.y) / 2 };
    }

    function photograph(progress) {
      const equip = smoothstep(progress, .07, .38);
      const aim = smoothstep(progress, .29, .62);
      const review = smoothstep(progress, .73, .98);
      const recoil = smoothstep(progress, .65, .67) * (1 - smoothstep(progress, .67, .79));
      actor.position.copy(ledge);
      actor.rotation.y = photoYaw - .13 * equip;
      const prop = cameraProp;
      prop.visible = progress > .08;
      prop.position.set(ledge.x + .20 + .27 * equip + .07 * review, ledge.y + .85 + .69 * aim - .12 * review + .026 * recoil, ledge.z - .36 * equip + .07 * review);
      prop.rotation.set(.05 + .52 * (1 - aim) - .11 * recoil, lerp(.62, 2.89, aim), -.15 * (1 - aim));
      prop.quaternion.slerp(reviewRotation.copy(camera.quaternion).multiply(turnAround), review);
      prop.scale.setScalar(lerp(.16, .35, equip));
      if (prop.visible) {
        prop.localToWorld(left.set(lerp(.30, .35, review), lerp(-.10, -.27, review), lerp(.028, .12, review)));
        prop.localToWorld(right.set(lerp(-.30, -.39, review), lerp(.12, -.17, review), lerp(-.025, .14, review)));
        reachHands(left, right, .72 * equip);
      }
    }

    function zoomToScreen(width, height, progress) {
      const [left, right, bottom] = screen(camera);
      const screenWidth = Math.hypot(right.x - left.x, (right.y - left.y) * height / width);
      const endCrop = Math.min(.99, screenWidth / .655);
      const crop = endCrop ** progress;
      const focus = (1 - crop) / (1 - endCrop);
      const x = lerp(.5, (left.x + bottom.x) * .5, focus);
      const y = lerp(.5, (left.y + bottom.y) * .5, focus);
      camera.setViewOffset(width, height, (x - crop / 2) * width, (y - crop / 2) * height, width * crop, height * crop);
    }

    function draw({ width, aspect = 6 / 5, seconds = maraDuration, roaming = false, orbit = 0, enamel = 0, lime = 0, push = 0, sun = 0, hideActor = false, photo = null, photoZoom = 0, actor: who = 'legacy' }) {
      if (renderer.getContext().isContextLost()) return null;
      const height = Math.round(width / aspect);
      if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
      camera.right = camera.top * aspect;
      camera.left = -camera.right;
      camera.position.set(lerp(8.6, -5.1, orbit), lerp(7.5, 8.6, orbit), lerp(20, 20.8, orbit));
      camera.lookAt(look);
      camera.zoom = 1 + push;
      camera.clearViewOffset();
      camera.updateMatrixWorld();
      externalShown = who === 'external' && Boolean(external);
      if (externalShown) canvas.dataset.motion = 'mara';
      else if (roaming && seconds >= maraDuration) canvas.dataset.motion = explore(seconds - maraDuration);
      else {
        move(seconds);
        canvas.dataset.motion = 'jump';
      }
      actor.rotation.x = 0;
      actor.visible = !hideActor && !externalShown;
      if (external) external.visible = externalShown && !hideActor;
      cameraProp.visible = false;
      if (photo !== null) photograph(photo);
      if (photoZoom && cameraProp.visible) zoomToScreen(width, height, photoZoom);
      glaze.value = enamel;
      chalk.value = lime;
      key.color.copy(warm).lerp(paper, enamel);
      key.intensity = 1.55 + 1.10 * sun + .68 * enamel + .32 * lime;
      rim.intensity = 3.45 - 1.35 * sun - 1.25 * enamel;
      fill.intensity = .56 + .32 * sun + .27 * enamel;
      lightGlyph(enamel);
      renderer.render(scene, camera);
      return canvas;
    }

    function lianaTraveler(facing) {
      const portrait = new OrthographicCamera(-1.49, 1.49, 1.49, -1.49, .1, 55);
      const center = new Vector3(0, 1.04, 0);
      const surface = document.createElement('canvas');
      const context = surface.getContext('2d');
      surface.width = surface.height = 352;
      return progress => {
        const catchVine = smoothstep(progress, .22, .31) * (1 - smoothstep(progress, .74, .85));
        const settle = smoothstep(progress, .77, 1);
        const swing = Math.sin((progress - .32) * Math.PI * 7) * catchVine;
        const leap = lerp(maraDuration, .73 + .62 * smoothstep(progress, .04, .36), smoothstep(progress, 0, .13));
        move(lerp(leap, maraDuration, settle));
        actor.position.set(0, 0, 0);
        actor.rotation.set(.14 * catchVine, lerp(facing < 0 ? -1.40 : 1.4, photoYaw, smoothstep(progress, .10, .89)), -.15 * swing);
        reachHands(left.set(-.12, 1.99, .29), right.set(.09, 1.84, .30), .83 * catchVine);
        actor.visible = true;
        cameraProp.visible = false;
        environment.scene.visible = false;
        if (external) external.visible = false;
        portrait.position.set(lerp(0, 8.6, settle), lerp(2.55, 6.15, settle), 20);
        portrait.lookAt(center);
        portrait.updateMatrixWorld();
        if (canvas.width !== surface.width || canvas.height !== surface.height) {
          renderer.setSize(surface.width, surface.height, false);
        }
        renderer.render(scene, portrait);
        context.clearRect(0, 0, surface.width, surface.height);
        context.drawImage(canvas, 0, 0);
        environment.scene.visible = true;
        const hand = handCenter(new Vector3()).project(portrait);
        return { surface, ...framing(portrait), handX: (1 + hand.x) / 2, handY: (1 - hand.y) / 2 };
      };
    }

    function traveler({ yaw } = {}) {
      if (externalShown) {
        // Hand over from the shared Mara: start the dive from her stance and place.
        move(maraDuration);
        actor.position.copy(external.position);
        if (yaw !== undefined) actor.rotation.y = yaw;
      }
      const bones = [];
      actor.traverse(object => { if (object.isBone) bones.push({ object, start: object.quaternion.clone() }); });
      const originalYaw = actor.rotation.y;
      const direction = camera.position.clone().sub(look);
      const originalKey = key.intensity;
      const originalRim = rim.intensity;
      const portrait = new OrthographicCamera(-1.44, 1.44, 1.44, -1.44, .1, 55);
      const center = new Vector3(0, 1.02, 0);
      const surface = document.createElement('canvas');
      const context = surface.getContext('2d');
      surface.width = surface.height = 384;
      return progress => {
        const dive = smoothstep(progress, 0, .21);
        const land = smoothstep(progress, .73, 1);
        move(lerp(.83 + .76 * progress, maraDuration, land));
        for (const bone of bones) bone.object.quaternion.slerp(bone.start, 1 - dive);
        actor.position.set(0, 0, 0);
        actor.rotation.set(.16 * Math.sin(Math.PI * progress), lerp(originalYaw, 1.10, smoothstep(progress, 0, .90)), 0);
        actor.visible = true;
        cameraProp.visible = false;
        environment.scene.visible = false;
        if (external) external.visible = false;
        portrait.position.copy(direction);
        portrait.position.x *= 1 - dive;
        portrait.position.y = lerp(direction.y, 1.6, dive);
        portrait.position.add(center);
        portrait.lookAt(center);
        portrait.updateMatrixWorld();
        key.intensity = lerp(originalKey, 2.75, dive);
        rim.intensity = lerp(originalRim, 1.3, dive);
        if (canvas.width !== surface.width || canvas.height !== surface.height) {
          renderer.setSize(surface.width, surface.height, false);
        }
        renderer.render(scene, portrait);
        context.clearRect(0, 0, surface.width, surface.height);
        context.drawImage(canvas, 0, 0);
        environment.scene.visible = true;
        return { surface, ...framing(portrait) };
      };
    }

    function flashPosition() {
      cameraProp.localToWorld(projection.set(-.22, .23, .1)).project(camera);
      return { x: (1 + projection.x) / 2, y: (1 - projection.y) / 2 };
    }

    function captureMosaic() {
      if (capturedMosaic) return capturedMosaic;
      const frame = draw({ width: 960, aspect: photoAspect, orbit: .87, enamel: 1, push: .12, hideActor: true });
      if (frame) capturedMosaic = sampleMosaic(frame, photoAspect);
      return capturedMosaic;
    }

    function ensureWorkspace() {
      if (!workspace) {
        const capture = captureMosaic();
        if (!capture) return null;
        workspace = createMaraWorkspace(environment.scene, capture);
      }
      return workspace;
    }

    function drawWorkspace({ width, seconds = 0, actor: who = 'legacy' }) {
      if (renderer.getContext().isContextLost()) return null;
      if (!ensureWorkspace()) return null;
      const height = Math.round(width * 5 / 6);
      if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
      if (who === 'external' && external?.parent === workspace.scene) {
        // The shared Mara sits at the desk (the scene placed her in workspace.scene).
        glaze.value = 0;
        chalk.value = 0;
        lightGlyph(0);
        external.visible = true;
        workspace.draw(seconds);
        renderer.render(workspace.scene, workspace.camera);
        return canvas;
      }
      workspace.desk.add(actor);
      try {
        glaze.value = 0;
        chalk.value = 0;
        lightGlyph(0);
        actor.visible = true;
        const action = workspace.draw(seconds);
        work(seconds, workspace.leftKeys, workspace.rightKeys, action);
        renderer.render(workspace.scene, workspace.camera);
        return canvas;
      } finally {
        restoreHands();
        scene.add(actor);
      }
    }

    // Parts of the workspace that the pantalla / cierre beats drive directly.
    let parts;
    function workspaceParts() {
      if (parts) return parts;
      const ws = ensureWorkspace();
      if (!ws) return null;
      let screen = null;
      ws.scene.traverse(object => { if (!screen && object.isMesh && object.material?.map?.isCanvasTexture) screen = object; });
      if (!screen) return null;
      const lid = screen.parent;
      const laptop = lid.parent;
      parts = { ...ws, screen, lid, laptop, editorMap: screen.material.map, lidOpen: lid.rotation.x };
      return parts;
    }

    /** Render any scene/camera of this diorama family with the shared renderer. */
    function renderView(view, viewCamera, width, height) {
      if (renderer.getContext().isContextLost()) return null;
      if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
      glaze.value = 0;
      chalk.value = 0;
      lightGlyph(0);
      if (external) external.visible = true;
      renderer.render(view, viewCamera);
      return canvas;
    }

    return { configure, adopt, workspaceParts, renderView, groundAt, characterGltf, scene, draw, drawWorkspace, workspace: ensureWorkspace, captureMosaic, traveler, lianaTraveler, framing: () => framing(camera), photoScreen: () => screen(camera), photoAspect, flashPosition, duration: maraDuration };
  } catch (error) {
    if (owned) {
      renderer.dispose();
      renderer.forceContextLoss();
    }
    throw error;
  }
}
