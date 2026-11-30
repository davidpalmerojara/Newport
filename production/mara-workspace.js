import {
  BoxGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, Group, HemisphereLight,
  MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera, PlaneGeometry,
  PointLight, Scene, SRGBColorSpace, TorusGeometry, Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { drawMosaic } from '../mara-mosaic.js';

const { lerp, smoothstep } = MathUtils;
const during = (t, start, end) => smoothstep(t, start, start + .32) * (1 - smoothstep(t, end, end + .32));

function workspaceAction(seconds) {
  return {
    open: smoothstep(seconds, .45, 1.38),
    editing: during(seconds, 2.32, 5.35),
    typing: during(seconds, 2.72, 3.48) + during(seconds, 4.14, 4.96),
    review: smoothstep(seconds, 5.73, 6.62),
  };
}

function editorTexture(mosaic) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  let lastFrame;
  const code = [
    ['const', ' image ='],
    ['', '  open(photo);'],
    ['', ''],
    ['const', ' tiles ='],
    ['', '  split(image);'],
    ['draw', '(tiles);'],
  ];

  function draw(seconds, action) {
    const frame = Math.min(108, Math.floor(seconds * 16));
    if (frame === lastFrame) return;
    lastFrame = frame;
    ctx.fillStyle = '#171e29';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#293443';
    ctx.fillRect(0, 0, canvas.width, 34);
    ctx.fillStyle = action.review === 1 ? '#a9c6ab' : '#d3a28d';
    ctx.fillRect(16, 12, 10, 10);
    ctx.fillStyle = '#cad4dc';
    ctx.font = '16px monospace';
    ctx.fillText('arch.webp', 39, 23);

    const side = 137 * action.editing;
    if (side > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 34, side, 254);
      ctx.clip();
      ctx.globalAlpha = action.editing;
      ctx.fillStyle = '#222d3b';
      ctx.fillRect(0, 34, 137, 254);
      ctx.fillStyle = '#8faaa9';
      ctx.font = '14px monospace';
      ctx.fillText('image.ts', 13, 60);
      const firstLines = Math.floor(3 * smoothstep(seconds, 2.82, 3.78));
      const lastLines = Math.floor(3 * smoothstep(seconds, 4.24, 5.28));
      code.slice(0, firstLines + lastLines).forEach(([keyword, line], i) => {
        const y = 89 + i * 25;
        ctx.fillStyle = '#e1aa94';
        ctx.fillText(keyword, 13, y);
        ctx.fillStyle = '#b8c9d3';
        ctx.fillText(line, 13 + ctx.measureText(keyword).width, y);
      });
      ctx.restore();
    }

    const aspect = mosaic.frame.width / mosaic.frame.height;
    const maxWidth = Math.min(canvas.width - side - 26, 235 * aspect);
    const w = maxWidth * lerp(.49, 1, action.open);
    const h = w / aspect;
    const rect = { x: side + (canvas.width - side - w) / 2, y: 161 - h / 2, w, h };
    if (action.review > 0) drawMosaic(ctx, mosaic, rect, action.review, .17);
    else ctx.drawImage(mosaic.frame, rect.x, rect.y, rect.w, rect.h);
    if (action.open < 1) {
      ctx.strokeStyle = `rgb(193 204 234 / ${.8 * (1 - action.open)})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(rect.x - 4, rect.y - 4, rect.w + 8, rect.h + 8);
    }
    texture.needsUpdate = true;
  }

  return { texture, draw };
}

export function createMaraWorkspace(ruins, mosaic) {
  const scene = new Scene();
  const camera = new OrthographicCamera(-2.70, 2.70, 2.25, -2.25, .1, 35);
  camera.position.set(6.4, 3.67, -2.2);
  camera.lookAt(-.32, 1.14, .05);
  const desk = new Group();
  desk.rotation.y = -.24;
  scene.add(desk);

  function stone(name, x, y, z, scale, turn) {
    const object = ruins.getObjectByName(name).clone(true);
    object.position.set(x, y, z);
    object.scale.setScalar(scale);
    object.rotation.set(0, turn, 0);
    scene.add(object);
    return object;
  }

  const ground = stone('Excavated_bedrock', -.40, -.108, .03, 1, Math.PI / 2);
  ground.scale.set(.50, .9, .71);
  stone('ruin_arch', -1.24, .03, -.06, .42, Math.PI / 2 - .13);
  stone('ruin_pillar_b', .43, .02, 1.72, .26, 1.54);
  stone('fern', .58, .02, -.99, .63, -.38);
  stone('fern', .43, .03, 1.30, .58, .55);
  stone('fern', -1.38, .04, -1.62, .68, 1.9);

  const finish = (color, roughness = .6, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
  const walnut = finish('#89604b', .55);
  const steel = finish('#31383c', .53, .45);
  const graphite = finish('#1c2128', .64);
  const aluminium = finish('#a9b0bc', .38, .58);
  const linen = finish('#a88f71', .82);
  const brass = finish('#ae8052', .43, .42);
  const jade = finish('#52726a', .31);

  function mesh(parent, geometry, material, x, y, z) {
    const object = new Mesh(geometry, material);
    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function box(parent, material, w, h, d, x, y, z, radius = 0) {
    const geometry = radius ? new RoundedBoxGeometry(w, h, d, 2, radius) : new BoxGeometry(w, h, d);
    return mesh(parent, geometry, material, x, y, z);
  }

  box(desk, walnut, 1.86, .067, .79, .03, 1.065, .48, .024);
  for (const x of [-.76, .82]) {
    for (const z of [.16, .78]) box(desk, steel, .045, 1.01, .053, x, .51, z, .009);
    box(desk, steel, .045, .046, .68, x, .205, .48);
  }
  box(desk, steel, 1.57, .043, .045, .03, .955, .76);

  box(desk, linen, .57, .09, .51, -.29, .531, -.45, .042);
  for (const x of [-.52, -.06]) {
    for (const z of [-.65, -.25]) box(desk, steel, .034, .50, .037, x, .25, z, .006);
    box(desk, steel, .035, .44, .037, x, .745, -.68, .007);
  }
  box(desk, walnut, .55, .19, .058, -.29, .96, -.69, .022);

  const laptop = new Group();
  laptop.position.set(-.24, 1.115, .355);
  desk.add(laptop);
  box(laptop, aluminium, .74, .032, .47, 0, 0, 0, .011);
  box(laptop, graphite, .68, .008, .25, 0, .018, .036, .005);
  const key = new BoxGeometry(.041, .007, .035);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 13; col++) {
      mesh(laptop, key, steel, (col - 6) * .048, .025, .116 - row * .046);
    }
  }
  box(laptop, aluminium, .197, .003, .091, 0, .017, -.151, .008);
  const lid = new Group();
  lid.position.set(0, .023, .225);
  lid.rotation.x = .25;
  laptop.add(lid);
  box(lid, aluminium, .743, .455, .029, 0, .227, 0, .012);
  box(lid, graphite, .704, .42, .007, 0, .222, -.017, .006);
  const editor = editorTexture(mosaic);
  const screen = mesh(lid, new PlaneGeometry(.664, .374), new MeshBasicMaterial({ map: editor.texture }), 0, .222, -.023);
  screen.rotation.y = Math.PI;
  screen.castShadow = false;

  mesh(desk, new CylinderGeometry(.108, .116, .028, 28), steel, .755, 1.112, .72);
  mesh(desk, new CylinderGeometry(.014, .014, .67, 16), brass, .755, 1.45, .72);
  mesh(desk, new CylinderGeometry(.012, .012, .34, 16), brass, .595, 1.777, .72).rotation.z = Math.PI / 2;
  mesh(desk, new CylinderGeometry(.048, .136, .095, 26), brass, .425, 1.738, .72);
  const bulb = new MeshBasicMaterial({ color: '#ffe4b7' });
  mesh(desk, new CylinderGeometry(.095, .095, .008, 24), bulb, .425, 1.692, .72).castShadow = false;
  const lamp = new PointLight('#ffcb91', 1.3, 1.7);
  lamp.position.set(.425, 1.67, .72);
  desk.add(lamp);

  mesh(desk, new CylinderGeometry(.058, .052, .118, 24), jade, .57, 1.16, .26);
  mesh(desk, new CylinderGeometry(.047, .047, .005, 22), finish('#302923'), .57, 1.218, .26);
  mesh(desk, new TorusGeometry(.034, .010, 8, 20), jade, .632, 1.164, .26);

  scene.add(new HemisphereLight(0xf2f2f3, 0x52453e, 1.48));
  const keyLight = new DirectionalLight(0xffe1bd, 2.0);
  keyLight.position.set(2, 5, 3);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  Object.assign(keyLight.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, far: 15 });
  keyLight.shadow.camera.updateProjectionMatrix();
  keyLight.shadow.normalBias = .02;
  scene.add(keyLight);
  const rim = new DirectionalLight(0xabc7ea, 1.3);
  rim.position.set(-3, 2.5, -2);
  scene.add(rim);

  return {
    scene, camera, desk,
    leftKeys: new Vector3(-.098, 1.206, .195),
    rightKeys: new Vector3(-.385, 1.206, .195),
    draw(seconds) {
      const action = workspaceAction(seconds);
      editor.draw(seconds, action);
      const zoom = 1 + .052 * action.review;
      if (camera.zoom !== zoom) {
        camera.zoom = zoom;
        camera.updateProjectionMatrix();
      }
      return action;
    },
  };
}
