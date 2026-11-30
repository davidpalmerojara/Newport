// Placeholder stool (procedural): seat top at `height`, origin on the floor under the seat centre. SEAT_Top marks the
// sitting point (seat surface centre); its +Z is the direction she faces when seated.
import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, Object3D } from 'three';

export function createSeat({ height = 0.46, radius = 0.17 } = {}) {
  const root = new Group(); root.name = 'MaraSeat';
  const wood = new MeshStandardMaterial({ color: '#89604b', roughness: 0.6 });
  const steel = new MeshStandardMaterial({ color: '#31383c', roughness: 0.5, metalness: 0.45 });
  const top = new Mesh(new CylinderGeometry(radius, radius * 0.96, 0.04, 32), wood);
  top.position.y = height - 0.02; top.castShadow = top.receiveShadow = true; root.add(top);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const leg = new Mesh(new CylinderGeometry(0.013, 0.016, height - 0.04, 10), steel);
    leg.position.set(Math.sin(a) * radius * 0.62, (height - 0.04) / 2, Math.cos(a) * radius * 0.62);
    leg.rotation.set(Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12);
    leg.castShadow = true; root.add(leg);
  }
  const s = new Object3D(); s.name = 'SEAT_Top'; s.position.y = height; root.add(s);
  root.userData.height = height;
  return root;
}
