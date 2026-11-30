// Placeholder laptop (procedural). Swap for assets/models/laptop.glb keeping the node names:
//   - origin at the centre of the base's underside; the user sits on the +Z side (keyboard front edge at +Z)
//   - `Lid` (Object3D) pivots about its local X at the hinge (back edge); rotation.x: 0 = upright, −0.35 = open
//     (default), +π/2 = closed. The screen is on the lid's +Z face.
//   - SOCKET_Lid  top edge of the lid, centre (palm down onto the edge, thumb toward the user's left)
//   - KEYS_L / KEYS_R  centres of the left / right typing zones on the keyboard (Mara picks keys around them)
// setLid(f): 0 = open … 1 = closed, so a scene can drive it from mara's 'lid' progress.
import { BoxGeometry, CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, SRGBColorSpace, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeSocket } from './sockets.js';

export function createLaptopProp({ openAngle = -0.35, screen = null } = {}) {
  const root = new Group();
  root.name = 'MaraLaptop';
  const alu = new MeshStandardMaterial({ color: '#a9b0bc', roughness: 0.38, metalness: 0.55 });
  const dark = new MeshStandardMaterial({ color: '#1c2128', roughness: 0.6 });
  const keyMat = new MeshStandardMaterial({ color: '#2e343c', roughness: 0.7 });
  const W = 0.32, D = 0.22, H = 0.016;
  const base = new Mesh(new RoundedBoxGeometry(W, H, D, 2, 0.005), alu);
  base.position.y = H / 2; base.castShadow = true; base.receiveShadow = true; root.add(base);
  const deck = new Mesh(new BoxGeometry(W - 0.03, 0.002, 0.1), dark); deck.position.set(0, H + 0.001, -0.02); root.add(deck);
  const key = new BoxGeometry(0.017, 0.003, 0.016);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) {
    const k = new Mesh(key, keyMat); k.position.set((c - 6) * 0.0205, H + 0.003, -0.055 + r * 0.021); root.add(k);
  }
  const pad = new Mesh(new BoxGeometry(0.09, 0.001, 0.055), dark); pad.position.set(0, H + 0.001, 0.07); root.add(pad);
  const lid = new Group(); lid.name = 'Lid';
  lid.position.set(0, H, -D / 2 + 0.004);
  root.add(lid);
  const shell = new Mesh(new RoundedBoxGeometry(W, 0.21, 0.008, 2, 0.004), alu); shell.position.set(0, 0.105, -0.004); shell.castShadow = true; lid.add(shell);
  let tex = screen;
  if (!tex) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = '#171e29'; g.fillRect(0, 0, 256, 160);
    g.fillStyle = '#293443'; g.fillRect(0, 0, 256, 16);
    for (let i = 0; i < 9; i++) { g.fillStyle = ['#e1aa94', '#b8c9d3', '#8faaa9'][i % 3]; g.fillRect(12, 26 + i * 14, 40 + ((i * 53) % 150), 6); }
    tex = new CanvasTexture(c); tex.colorSpace = SRGBColorSpace;
  }
  const scr = new Mesh(new PlaneGeometry(W - 0.03, 0.18), new MeshBasicMaterial({ map: tex }));
  scr.position.set(0, 0.107, 0.0005); lid.add(scr);
  lid.add(makeSocket('SOCKET_Lid', new Vector3(0, 0.21, -0.004), new Vector3(0, -1, -0.35), new Vector3(-1, 0, 0)));
  const kl = new Object3D(); kl.name = 'KEYS_L'; kl.position.set(-0.065, H + 0.005, -0.03); root.add(kl);
  const kr = new Object3D(); kr.name = 'KEYS_R'; kr.position.set(0.065, H + 0.005, -0.03); root.add(kr);
  const state = { f: 0 };
  root.userData.lid = lid;
  root.userData.openAngle = openAngle;
  root.userData.setLid = (f) => { state.f = f; lid.rotation.x = openAngle + (Math.PI / 2 - openAngle) * f; };
  root.userData.setLid(0);
  root.userData.keySize = { x: 0.0205, z: 0.021 };
  return root;
}
