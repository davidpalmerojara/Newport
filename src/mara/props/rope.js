// Placeholder liana (procedural tube along a CatmullRom curve). The scene owns its rope; Mara only needs a THREE.Curve
// in WORLD space whose getPointAt(0) is the top and getPointAt(1) the bottom (re-evaluated every frame, so it may sway).
import { CatmullRomCurve3, Mesh, MeshStandardMaterial, TubeGeometry, Vector3 } from 'three';

export function createRope({ top = new Vector3(0, 4, 0), length = 4, radius = 0.022, sway = 0.08, color = '#5c7a3a' } = {}) {
  const n = 12;
  const pts = Array.from({ length: n }, (_, i) => new Vector3());
  const curve = new CatmullRomCurve3(pts, false, 'centripetal');
  const mat = new MeshStandardMaterial({ color, roughness: 0.85 });
  const mesh = new Mesh(new TubeGeometry(curve, 64, radius, 8, false), mat);
  mesh.castShadow = true;
  mesh.name = 'MaraRope';
  const state = { t: 0, load: null };
  function update(t = state.t) {
    state.t = t;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const k = u * u;
      pts[i].set(top.x + sway * k * Math.sin(t * 1.7 + u * 1.3), top.y - u * length, top.z + 0.6 * sway * k * Math.sin(t * 1.1 + 0.7 + u));
    }
    // a hanging load (Mara's hands) pulls the rope straight below the grip
    if (state.load) for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      if (top.y - u * length < state.load.y) pts[i].x = pts[i].x * 0.3 + state.load.x * 0.7, pts[i].z = pts[i].z * 0.3 + state.load.z * 0.7;
    }
    curve.updateArcLengths?.();
    curve.needsUpdate = true;
    mesh.geometry.dispose();
    mesh.geometry = new TubeGeometry(curve, 64, radius, 8, false);
  }
  update(0);
  return { object3d: mesh, curve, update, top, length, state };
}
