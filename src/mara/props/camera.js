// Placeholder compact camera (procedural) with the sockets Mara's camera actions use. Swap for
// assets/models/camera.glb when the art pass delivers it: keep the node names and axes below.
//   - origin at the body's centre; lens along +Z (away from the photographer), +Y up, +X = photographer's left
//   - SOCKET_Grip     right hand on the right end (palm facing +X, thumb side up)
//   - SOCKET_Support  left hand cradling the lens from below (palm up, thumb side toward the lens front)
//   - SOCKET_Eye      viewfinder / LCD centre on the back (what she brings to her eye)
//   - SOCKET_Lens     front of the lens (flash / photo origin)
import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Object3D, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeSocket } from './sockets.js';

export function createCameraProp({ scale = 1 } = {}) {
  const root = new Group();
  root.name = 'MaraCamera';
  const body = new MeshStandardMaterial({ color: '#2a2a30', roughness: 0.55, metalness: 0.2 });
  const trim = new MeshStandardMaterial({ color: '#c9a789', roughness: 0.35, metalness: 0.6 });
  const leather = new MeshStandardMaterial({ color: '#7a4524', roughness: 0.8 });
  const glass = new MeshStandardMaterial({ color: '#7fe0ff', roughness: 0.1, metalness: 0.4, emissive: '#18394a' });
  const add = (geo, mat, x, y, z, rx = 0) => {
    const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; root.add(m); return m;
  };
  add(new RoundedBoxGeometry(0.128, 0.078, 0.046, 3, 0.012), body, 0, 0, 0);
  add(new RoundedBoxGeometry(0.13, 0.05, 0.048, 2, 0.008), leather, 0, -0.008, 0);
  add(new RoundedBoxGeometry(0.05, 0.02, 0.03, 2, 0.006), trim, 0.022, 0.046, -0.002);   // top plate / viewfinder hump
  add(new CylinderGeometry(0.007, 0.007, 0.006, 16), trim, -0.04, 0.042, 0.004);         // shutter button
  add(new CylinderGeometry(0.026, 0.028, 0.03, 28), body, 0.012, 0, 0.036, Math.PI / 2); // lens barrel
  add(new CylinderGeometry(0.029, 0.029, 0.008, 28), trim, 0.012, 0, 0.052, Math.PI / 2);
  add(new CylinderGeometry(0.019, 0.019, 0.004, 24), glass, 0.012, 0, 0.056, Math.PI / 2);
  add(new BoxGeometry(0.062, 0.042, 0.003), glass, 0.012, 0.004, -0.0245);             // LCD
  add(new RoundedBoxGeometry(0.018, 0.064, 0.012, 2, 0.005), leather, -0.056, -0.004, 0.026); // front grip
  root.add(makeSocket('SOCKET_Grip', new Vector3(-0.072, -0.01, 0.0), new Vector3(1, 0, 0.15), new Vector3(0, 1, -0.75)));
  root.add(makeSocket('SOCKET_Support', new Vector3(0.016, -0.05, 0.02), new Vector3(0, 1, 0), new Vector3(0, 0, 1)));
  const eye = new Object3D(); eye.name = 'SOCKET_Eye'; eye.position.set(0.012, 0.004, -0.03); root.add(eye);
  const lens = new Object3D(); lens.name = 'SOCKET_Lens'; lens.position.set(0.012, 0, 0.06); root.add(lens);
  root.scale.setScalar(scale);
  return root;
}
