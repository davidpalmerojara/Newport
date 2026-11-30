import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function createCameraProp() {
  const camera = new Group();
  const metal = new MeshStandardMaterial({ color: '#c9a789', metalness: .55, roughness: .33 });
  const rubber = new MeshStandardMaterial({ color: '#201e24', roughness: .63 });
  const glass = new MeshStandardMaterial({ color: '#9d8fae', metalness: .41, roughness: .19, emissive: '#2f294a' });
  const box = (material, width, height, depth, x, y, z, radius = 0) => {
    const geometry = radius ? new RoundedBoxGeometry(width, height, depth, 2, radius) : new BoxGeometry(width, height, depth);
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    camera.add(mesh);
  };
  box(metal, .65, .40, .21, 0, 0, 0, .038);
  box(rubber, .64, .29, .23, 0, -.01, 0, .026);
  box(metal, .23, .085, .16, .055, .23, 0, .015);
  box(metal, .09, .04, .11, -.22, .215, -.005);
  const lcd = { x: .034, y: -.003, z: -.128, width: .466, height: .292 };
  box(rubber, lcd.width + .028, lcd.height + .028, .012, lcd.x, lcd.y, -.119);
  box(glass, lcd.width, lcd.height, .008, lcd.x, lcd.y, lcd.z + .005);
  for (const [radius, depth, z, finish] of [[.17, .19, .15, rubber], [.155, .045, .262, metal], [.12, .022, .288, glass]]) {
    const lens = new Mesh(new CylinderGeometry(radius, radius, depth, 28), finish);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(.045, 0, z);
    camera.add(lens);
  }

  const point = new Vector3();
  const left = lcd.x + lcd.width / 2;
  const right = lcd.x - lcd.width / 2;
  const top = lcd.y + lcd.height / 2;
  const bottom = lcd.y - lcd.height / 2;
  const corners = [[left, top], [right, top], [right, bottom], [left, bottom]];

  function screen(view) {
    return corners.map(([x, y]) => {
      camera.localToWorld(point.set(x, y, lcd.z)).project(view);
      return { x: (1 + point.x) / 2, y: (1 - point.y) / 2 };
    });
  }

  return { camera, screen, aspect: lcd.width / lcd.height };
}
