// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/liana.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// LIANA — the rope visual (docs/LIANA_SPEC.md §7). The entity (game/entities/liana.js) owns the sim; this module
// owns everything drawn for one rope, anchors included (director pass: level code never places anchor props).
//
//   • Rope: a CPU tube rebuilt every frame from a short spine (15 points, 11 on low). Unloaded, every spine point is a
//     verlet node pinned at the pivot and pulled toward the rigid sim line (the drawn rope matches the collision rope
//     within ~0.05 and still lags naturally). Loaded, pivot → hands is taut (a 0.04 bow) and the rope bends at her
//     hands: the tail below them is a verlet chain pinned at the hands, pushed to z −0.28 so it hangs behind her body.
//     Rings sit at fixed MATERIAL positions along the rope, so the two-strand twist (fragment shader, 2.2 turns per
//     tile), the fray neck and the knots stay glued to the rope while she climbs. The ink hull shares the geometry.
//   • Leaves: one small CPU card mesh per rope. Living ropes: 4-6 leaves on the lower two thirds (they flutter with
//     speed) and the 3-leaf tip tuft (the grab target). Old expedition hemp: no leaves; 6 pale fibres at the frayed
//     neck (they part one by one as it tears) and a frayed brush at the tip.
//   • Anchor, chosen from the map: canopy bough (open above; a log set back from the plane, tilted up-back, with a
//     branch climbing out of frame), ceiling root knot (masonry above; the rope wrapped three times), rocking bough
//     (driven ropes: it rocks with the rope, the telegraph that reads even with the rope top out of view) and a rusted
//     iron ring (fray ropes: on a spike in the stone, or round a dead grey stub). Living anchors carry the jade bead.
//     The kit meshes `canopy_limb` / `dead_stub` replace the procedural log when the assets ship them.
//   • Fray: the neck thins 0.55 → 0.25 of the radius under load; in the last 0.5 s the rope sags and her hands slip
//     (lianaHandDrop, used by Game.render). Snap: the stub whips up, the lower rope falls with her and shrinks away
//     after 1.2 s. Restore: a fresh coil drops from the ring and unrolls in LIANA.restoreUncoil.
//   • Glint: every 2.4 s a soft jade band runs down every rope (shader uniform; off on the low tier). It stops for 4 s
//     after the first rope launch of the level and comes back at 25 %: present, never nagging.
//
// Budget per visible rope: rope + ink + leaves + anchor + anchor ink = 5 draw calls (+2 for a snapped stub). Meshes
// are frustumCulled = false; the whole rope is hidden by the entity's camera range test (dormant) instead.
// Low tier: 11 spine points, 5 sides, no glint, no leaf flutter, no back branch — same radius and outline.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from '../art/palette.js';
import { toonMaterial, addOutlines, shaderQuality } from './materials.js';
import { LIANA, clamp, smoothstep } from '../game/liana.js';
import { EV } from '../game/events.js';

const TAU = Math.PI * 2;
const R0 = 0.09, R1 = 0.075;     // rope radius at the anchor / the tip (§7.1: 6 CSS px on a phone, 7.4 with the ink)
const INK = 0.022;               // outline thickness
const KNOT_R = 0.13;             // tip knot
const TAIL_Z = -0.28;            // the tail below her hands hangs behind her body
const NECK_S = 0.5;              // fray neck: 0.5 below the anchor
const BOW = 0.04;                // taut span: bow toward gravity at mid-span
const GRAV = 30, DAMP60 = 0.96;  // verlet tail: gravity (t/s²), velocity kept per 60 Hz frame
const PULL = 0.15;               // unloaded: pull toward the rigid sim line per constraint iteration
const TAIL_PULL = 0.12;          // loaded: the tail's pull toward the rope line continued past her hands
const FALL_T = 1.2;              // snapped lower rope: falls with her, then shrinks away over 0.25 s
const GLINT = { period: 2.4, width: 0.7, speed: 12, pause: 4, after: 0.25 };   // a ≈ 1.2-tile band sweeping down at 12 t/s
const COL = {
  living: [0x7a4e2c, 0xc08a52, 0x4a2e1a],     // warm bark brown + twisted highlight / groove (never a green deco vine)
  hemp: [0xcdb27a, 0xe8d6a6, 0x9c7e4e],       // old expedition hemp: straw, "old rope = will break"
  knot: PALETTE.woodDark, fibre: 0xf0e0b8, fibreDim: 0xd8c08c,
  iron: 0x5b5550, rust: 0x8a4a2a, deadWood: 0x8c877c, deadDark: 0x66625a, cut: 0xa8784a,
};
const tierQ = (low) => (low ? { N: 10, sides: 5, step: 0.25, glint: false, flutter: false, branch: false }
  : { N: 14, sides: 6, step: 0.16, glint: true, flutter: true, branch: true });

// ------------------------------------------------------------------ shared materials (one set for every rope)
const U = { uGlint: { value: 1 }, uGlintT: { value: 0 }, uGlintCol: { value: new THREE.Color(PALETTE.glyphGlow) },
  uRopeCol: { value: [...COL.living, ...COL.hemp, COL.knot].map((c) => new THREE.Color(c)) } };
let _mats = null;
function mats() {
  if (_mats) return _mats;
  // rope: toon (rim 0.8 so the low tier keeps the rim too: the rope is a key interactive shape) + the two-strand
  // twist from the material coordinates (aRope = s along the rope, angle round it, hemp·2 + seed, knot) + the glint
  const rope = toonMaterial({ rim: 0.8, spec: 0.15 });
  const base = rope.onBeforeCompile;
  rope.onBeforeCompile = (sh, r) => {
    base(sh, r);
    Object.assign(sh.uniforms, U);
    const glint = !shaderQuality.low;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aRope; varying vec4 vRope;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRope = aRope;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec4 vRope; uniform vec3 uRopeCol[7]; uniform float uGlint; uniform float uGlintT; uniform vec3 uGlintCol;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{
  float hemp = step(1.5, vRope.z);
  vec3 cb = mix(uRopeCol[0], uRopeCol[3], hemp), ch = mix(uRopeCol[1], uRopeCol[4], hemp), cg = mix(uRopeCol[2], uRopeCol[5], hemp);
  float h = sin(2.0 * vRope.y + vRope.x * 2.2 * 6.2831853);          // two strands, 2.2 turns per tile
  vec3 c = h > 0.0 ? mix(cb, ch, smoothstep(0.15, 0.85, h)) : mix(cb, cg, smoothstep(-0.1, -0.8, h));
  diffuseColor.rgb = mix(c, uRopeCol[6], clamp(vRope.w, 0.0, 1.0));
}`)
      .replace('#include <opaque_fragment>', glint ? `{
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${GLINT.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${GLINT.speed.toFixed(1)}) / ${GLINT.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>` : '#include <opaque_fragment>');
  };
  rope.customProgramCacheKey = () => (shaderQuality.low ? 'liana-rope-v1-lite' : 'liana-rope-v1');
  // anchors: vertex colours + a per-vertex glow (the jade bead, emissive 0.4)
  const anchor = toonMaterial({ vertexColors: true, rim: 0.55, spec: 0.1 });
  const abase = anchor.onBeforeCompile;
  anchor.onBeforeCompile = (sh, r) => {
    abase(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vGlow;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;');
  };
  anchor.customProgramCacheKey = () => (shaderQuality.low ? 'liana-anchor-v1-lite' : 'liana-anchor-v1');
  const leaf = toonMaterial({ vertexColors: true, side: THREE.DoubleSide, rim: 0.35 });
  _mats = { rope, anchor, leaf };
  return _mats;
}

/** Per-level glint state: the first rope launch pauses it for 4 s, then it returns at 25 %. */
function glintState(game) {
  if (game._lianaGlint) return game._lianaGlint;
  const s = { offUntil: -1, level: 1 };
  game.events?.on?.(EV.LIANA, (p) => { if (p.phase === 'launch' && s.level === 1) { s.offUntil = game.t + GLINT.pause; s.level = GLINT.after; } });
  game._lianaGlint = s;
  return s;
}

// ------------------------------------------------------------------ hands offset (Game.render)
/**
 * Extra drop of her hands along the rope (tiles), presentation only: the catch stretch (+6 % that springs back in
 * ≈ 0.2 s: k 600, damping 25 — the analytic response, so it is the same on every frame rate; the hands dip ≤ 0.12,
 * more for a fast catch) and the fray slip (0.1 over the last 0.5 s before a snap). Game.render moves the hero root
 * by this along u(φ); the rope follows her hands.
 */
export function lianaHandDrop(p, t) {
  const h = p.liana; if (!h) return 0;
  const ct = t - p.lianaCatchT;
  let d = 0;
  if (ct >= 0 && ct < 0.45) d += 0.12 * (0.4 + 0.6 * clamp(h.catchV / 14, 0, 1)) * Math.exp(-12.5 * ct) * Math.sin(21.1 * ct) / 0.468;
  const e = h.e;
  if (e.fray) { const lim = e.fray * (p.game.diff?.frayMul ?? 1); d += 0.1 * smoothstep(lim - 0.5, lim, e.frayT); }
  return d;
}

// ------------------------------------------------------------------ geometry helpers
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Anchor part: geometry (indexed) → coloured (per vertex, optional moss on up-facing normals) + glow, transformed. */
function part(src, color, { pos = [0, 0, 0], dir = null, scale = null, glow = 0, moss = 0, mossCol = PALETTE.mossJade, jitter = 0.1, seed = 1, capCol = null } = {}) {
  const geo = src.index ? src.toNonIndexed() : src;   // (every part non-indexed: they all merge into one geometry)
  if (geo !== src) src.dispose();
  geo.deleteAttribute('uv');
  if (dir) _q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), _v.set(...dir).normalize()); else _q.identity();
  _m.compose(new THREE.Vector3(...pos), _q, scale ? new THREE.Vector3(...scale) : _s);
  const pre = geo.attributes.normal.clone();   // local normals (caps are ±Y on a cylinder)
  geo.applyMatrix4(_m);
  const n = geo.attributes.position.count, c = new Float32Array(n * 3), gl = new Float32Array(n);
  const base = new THREE.Color(color), mc = new THREE.Color(mossCol), cc = capCol != null ? new THREE.Color(capCol) : null, t = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const ny = geo.attributes.normal.getY(i), k = 1 + (hash(i, seed) - 0.5) * 2 * jitter;
    t.copy(base).multiplyScalar(k);
    if (cc && Math.abs(pre.getY(i)) > 0.9) t.copy(cc).multiplyScalar(k);
    if (moss && ny > 0.3) t.lerp(mc, Math.min(1, (ny - 0.3) * 2.2) * moss);
    c[i * 3] = t.r; c[i * 3 + 1] = t.g; c[i * 3 + 2] = t.b; gl[i] = glow;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  geo.setAttribute('aGlow', new THREE.BufferAttribute(gl, 1));
  return geo;
}
/** Tapered limb from a to b (radii ra → rb), as an anchor part. */
function limb(a, b, ra, rb, color, o = {}) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
  return part(new THREE.CylinderGeometry(rb, ra, L, o.seg ?? 7, 2), color, { ...o, pos: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], dir: d });
}
function merge(parts) {
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  g.computeBoundingSphere();
  return g;
}

/**
 * Anchor mesh (one merged geometry, one material → 2 draw calls with its ink). Returns { mesh, top, rock }:
 * `top` = how far above the pivot the rope's first ring hides inside the binding; `rock` = pivot offset of the rocking
 * group (driven ropes rotate their bough about its back end).
 */
function buildAnchor(e, low) {
  const g = e.game, map = g.map, tx = Math.floor(e.x), ty = e.y;
  const ceiling = !!map?.isSolid?.(tx, ty + 1);
  const side = hash(e.x, e.y) < 0.5 ? -1 : 1, seed = e.x * 0.37 + e.y;
  const parts = [];
  let top = 0.12, kind;
  const bead = (x, y, z) => parts.push(part(new THREE.SphereGeometry(0.085, 8, 6), PALETTE.glyphGlow, { pos: [x, y, z], glow: 1, jitter: 0 }));
  /** rope wrap / iron ring: a torus whose axis runs along `dir` */
  function torusAlong(pos, dir, r, color) {
    const t = new THREE.TorusGeometry(r, 0.045, 5, 12);
    t.deleteAttribute('uv');
    _q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _v.set(...dir).normalize());
    t.applyMatrix4(_m.compose(new THREE.Vector3(...pos), _q, _s));
    return part(t, color, { seed });
  }
  const kit = !ceiling && g.assets?.has?.(e.fray ? 'dead_stub' : 'canopy_limb') ? g.assets.clone(e.fray ? 'dead_stub' : 'canopy_limb') : null;
  if (e.fray && ceiling) {
    // rusted iron ring on a spike hammered into the stone above
    kind = 'ring-stone';
    parts.push(limb([0, 1.05, 0], [0, 0.52, 0.02], 0.05, 0.045, COL.iron, { seed, jitter: 0.15 }));
    parts.push(part(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), COL.iron, { pos: [0, 0.99, 0.02], seed, jitter: 0.2 }));
    const ring = part(new THREE.TorusGeometry(0.17, 0.042, 6, 14), COL.iron, { pos: [0, 0.36, 0.03], seed, jitter: 0.05 });
    rustify(ring, seed); parts.push(ring);
    parts.push(part(new THREE.SphereGeometry(0.095, 7, 5), COL.hemp[2], { pos: [0, 0.19, 0.03], scale: [1, 1.2, 1], seed }));   // the tie
    top = 0.2;
  } else if (e.fray) {
    // dead grey stub (open above) with the ring round its front end
    kind = 'ring-stub';
    const d = [0.16 * side, Math.sin(0.2), -Math.cos(0.2)], f = [0, 0.26, 0.12];
    const b = [f[0] + d[0] * 1.3, f[1] + d[1] * 1.3, f[2] + d[2] * 1.3];
    if (!kit) {
      parts.push(limb(f, b, 0.2, 0.24, COL.deadWood, { seed, jitter: 0.12, capCol: COL.deadDark }));
      parts.push(part(new THREE.ConeGeometry(0.13, 0.3, 6), COL.deadDark, { pos: [f[0] - 0.05 * side, f[1] + 0.05, f[2] + 0.1], dir: [0.3 * side, 0.4, 1], seed }));   // splintered end
      if (!low) parts.push(limb(b, [b[0] + 0.6 * side, b[1] + 2.6, b[2] - 0.6], 0.16, 0.06, COL.deadWood, { seed: seed + 1, jitter: 0.12 }));
    }
    const ring = torusAlong([f[0] + d[0] * 0.18, f[1] + d[1] * 0.18, f[2] + d[2] * 0.18], d, 0.24, COL.iron);
    rustify(ring, seed); parts.push(ring);
    parts.push(part(new THREE.SphereGeometry(0.09, 7, 5), COL.hemp[2], { pos: [0, 0.05, 0.1], scale: [1, 1.2, 1], seed }));
    top = 0.08;
  } else if (ceiling) {
    // gnarled root ball under the masonry, the rope wrapped three times
    kind = 'knot';
    const ball = new THREE.SphereGeometry(0.33, 9, 7);
    const p = ball.attributes.position;
    for (let i = 0; i < p.count; i++) {   // lumpy (hashed on the position: the uv seam's twin vertices move together)
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + (hash(Math.round(x * 50) + Math.round(z * 50) * 0.37, Math.round(y * 50) + seed) - 0.5) * 0.3;
      p.setXYZ(i, x * k, y * k, z * k);
    }
    ball.computeVertexNormals();
    parts.push(part(ball, PALETTE.rootBrown, { pos: [0, 0.68, 0.02], scale: [1, 0.85, 0.8], moss: 0.5, seed, jitter: 0.18 }));
    for (let k = 0; k < 3; k++) {                          // short roots creeping up into the masonry joints
      const a = (k - 1) * 0.9 + side * 0.25;
      parts.push(limb([0.12 * Math.sin(a), 0.78, 0], [Math.sin(a) * 0.55, 1.12, -0.15 - 0.15 * k], 0.07, 0.035, PALETTE.woodDark, { seed: seed + k }));
    }
    for (let k = 0; k < 3; k++) parts.push(torusAlong([0, 0.14 + k * 0.1, 0], [0, 1, 0.15 * (k - 1)], 0.1, COL.living[2]));
    bead(0.09 * side, 0.26, 0.1);
    top = 0.42;
  } else {
    // canopy bough: a short dark log set behind the plane, tilted 12° up-back; a branch climbs back out of frame
    kind = e.driven ? 'rocking' : 'bough';
    const d = [0.18 * side, Math.sin(0.21), -Math.cos(0.21)], f = [0, 0.25, 0.16], L = 1.7;
    const b = [f[0] + d[0] * L, f[1] + d[1] * L, f[2] + d[2] * L];
    if (!kit) {
      parts.push(limb(f, b, 0.25, 0.3, PALETTE.woodDark, { moss: 0.85, seed, jitter: 0.14, capCol: COL.cut, seg: 8 }));
      for (let k = 0; k < 2; k++) parts.push(part(new THREE.SphereGeometry(0.16, 7, 5), PALETTE.mossJade, { pos: [f[0] + d[0] * (0.5 + k * 0.6), f[1] + d[1] * (0.5 + k * 0.6) + 0.24, f[2] + d[2] * (0.5 + k * 0.6)], scale: [1.3, 0.55, 1], seed: seed + k, jitter: 0.2 }));
      if (!low) {
        // branch silhouette: from the log's back end up and back out of the frame (never reads as a platform)
        const b1 = [b[0] + 0.45 * side, b[1] + 2.1, b[2] - 0.5], b2 = [b1[0] + 0.7 * side, b1[1] + 3.2, b1[2] - 0.5];
        parts.push(limb(b, b1, 0.26, 0.17, PALETTE.woodDark, { moss: 0.5, seed: seed + 2, jitter: 0.14 }));
        parts.push(part(new THREE.SphereGeometry(0.18, 7, 5), PALETTE.woodDark, { pos: b1, seed }));
        parts.push(limb(b1, b2, 0.17, 0.07, PALETTE.woodDark, { moss: 0.4, seed: seed + 3, jitter: 0.14 }));
        parts.push(limb(b1, [b1[0] - 0.9 * side, b1[1] + 1.1, b1[2] - 0.3], 0.09, 0.04, PALETTE.woodDark, { seed: seed + 4 }));   // a side twig
      }
    }
    parts.push(torusAlong([f[0] + d[0] * 0.14, f[1] + d[1] * 0.14, f[2] + d[2] * 0.14], d, 0.29, COL.living[2]));
    parts.push(torusAlong([f[0] + d[0] * 0.3, f[1] + d[1] * 0.3, f[2] + d[2] * 0.3], d, 0.3, COL.living[0]));
    bead(0.13 * side, 0.02, 0.24);
    top = 0.14;
  }
  const mesh = new THREE.Mesh(merge(parts), mats().anchor);
  mesh.frustumCulled = false; mesh.castShadow = false;
  addOutlines(mesh, PALETTE.uiInk, 0.02);
  const rock = new THREE.Group();
  if (kind === 'rocking') {
    // rocks about the back end of the log (the rope end moves ≤ 0.1; the branch sways visibly)
    const back = [0.18 * side * 1.7, 0.25 + Math.sin(0.21) * 1.7, 0.16 - Math.cos(0.21) * 1.7];
    rock.position.set(...back); mesh.position.set(-back[0], -back[1], -back[2]);
  }
  rock.add(mesh);
  if (kit) { kit.position.set(0, 0.2, -0.3); kit.traverse((o) => { if (o.isMesh) o.castShadow = false; }); rock.add(kit); }
  return { obj: rock, kind, top, rocking: kind === 'rocking' };
}
function rustify(geo, seed) {
  const c = geo.attributes.color, r = new THREE.Color(COL.rust), t = new THREE.Color();
  for (let i = 0; i < c.count; i++) { const k = hash(i * 0.31, seed); if (k < 0.45) { t.setRGB(c.getX(i), c.getY(i), c.getZ(i)).lerp(r, 0.4 + k); c.setXYZ(i, t.r, t.g, t.b); } }
}

/** Upper stub of a snapped hemp rope (ring → neck, frayed end). Hidden until the snap. */
function buildStub(seed) {
  const parts = [part(new THREE.CylinderGeometry(R0 * 0.9, R0 * 0.6, NECK_S, 6, 1), COL.hemp[0], { pos: [0, -NECK_S / 2, 0], seed, jitter: 0.12 })];
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU;
    parts.push(part(new THREE.ConeGeometry(0.022, 0.2, 3), COL.fibre, { pos: [Math.cos(a) * 0.04, -NECK_S - 0.06, Math.sin(a) * 0.04], dir: [Math.cos(a) * 0.8, -1, Math.sin(a) * 0.5], seed: seed + k }));
  }
  const mesh = new THREE.Mesh(merge(parts), mats().anchor);
  mesh.frustumCulled = false;
  addOutlines(mesh, PALETTE.uiInk, 0.018);
  const grp = new THREE.Group(); grp.add(mesh); grp.visible = false;
  return grp;
}

// ------------------------------------------------------------------ the visual
export class LianaVisual {
  /** @param {import('../game/entities/liana.js').Liana} e */
  constructor(e) {
    this.e = e;
    const g = e.game;
    this.low = g.R?.tierName === 'low';
    const Q = this.Q = tierQ(this.low);
    this.len = e.len; this.hemp = e.fray > 0;
    this.seed = hash(e.x, e.y);
    this.obj = new THREE.Group();
    this.obj.position.set(e.x, e.y, 0);
    // ---- anchor
    const an = buildAnchor(e, this.low);
    this.anchor = an; this.obj.add(an.obj);
    // ---- rope rings at fixed material positions (plus extra rings where the radius changes quickly)
    const L = this.len, S = new Set();
    for (let s = -an.top; s < L - 0.18; s += Q.step) S.add(+s.toFixed(4));
    if (this.hemp) {
      for (const d of [-0.14, -0.07, -0.03, 0, 0.03, 0.07, 0.14]) S.add(NECK_S + d);
      this.knots = [0.38, 0.62, 0.84].map((f) => +(f * L).toFixed(3));
      for (const k of this.knots) for (const d of [-0.07, -0.03, 0, 0.03, 0.07]) S.add(+(k + d).toFixed(4));
    } else this.knots = [];
    for (const d of [-0.18, -0.13, -0.09, -0.05, 0, 0.05, 0.09, 0.115, 0.13]) S.add(+(L + d).toFixed(4));   // tip knot
    this.rs = Float32Array.from([...S].sort((a, b) => a - b));
    const nR = this.rs.length, nS = Q.sides + 1;   // seam vertex duplicated (the twist's angle wraps cleanly)
    this.nR = nR; this.nS = nS;
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(nR * nS * 3); this.nrm = new Float32Array(nR * nS * 3);
    const rope = new Float32Array(nR * nS * 4), idx = [];
    for (let i = 0; i < nR; i++) {
      const s = this.rs[i], knot = s > L - 0.07 ? clamp((s - L + 0.07) / 0.06, 0, 1) : 0;
      for (let j = 0; j < nS; j++) {
        const o = (i * nS + j) * 4;
        rope[o] = s; rope[o + 1] = (j / Q.sides) * TAU; rope[o + 2] = (this.hemp ? 2 : 0) + this.seed; rope[o + 3] = knot;
        if (i < nR - 1 && j < Q.sides) { const a = i * nS + j, b = a + nS; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      }
    }
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('normal', new THREE.BufferAttribute(this.nrm, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aRope', new THREE.BufferAttribute(rope, 4));
    geo.setIndex(idx);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -L / 2, 0), L + 2);
    this.geo = geo;
    this.rope = new THREE.Mesh(geo, mats().rope);
    this.rope.frustumCulled = false;
    addOutlines(this.rope, PALETTE.uiInk, INK);
    this.rope.children[0].frustumCulled = false;
    this.obj.add(this.rope);
    // ---- leaves / fibres (quads: base, left, tip, right)
    this.nLeaf = this.hemp ? 6 + 5 : (L <= 4 ? 4 : L <= 6 ? 5 : 6) + 3;
    const lg = new THREE.BufferGeometry();
    this.lpos = new Float32Array(this.nLeaf * 4 * 3); this.lnrm = new Float32Array(this.nLeaf * 4 * 3);
    const lcol = new Float32Array(this.nLeaf * 4 * 3), lidx = [], c = new THREE.Color();
    this.leaves = [];
    for (let i = 0; i < this.nLeaf; i++) {
      let lf;
      if (this.hemp) {
        lf = i < 6 ? { neck: true, s: NECK_S, a: (i / 6) * TAU + this.seed * 3, len: 0.2 + hash(i, 3) * 0.1, w: 0.04, down: 0.35 + hash(i, 4) * 0.4, col: i % 2 ? COL.fibre : COL.fibreDim }
          : { tip: true, s: L + 0.08, a: ((i - 6) / 5) * TAU, len: 0.13 + hash(i, 5) * 0.06, w: 0.035, down: 0.8, col: COL.fibre };
      } else if (i < this.nLeaf - 3) {
        const n = this.nLeaf - 3, f = n > 1 ? i / (n - 1) : 0;
        lf = { s: L * (0.36 + 0.52 * f) + (hash(i, 7) - 0.5) * 0.2, side: i % 2 ? 1 : -1, len: 0.24, w: 0.13, down: 0.55, col: i % 3 === 1 ? PALETTE.grassTop : PALETTE.mossLime, ph: hash(i, 9) * TAU };
      } else {
        const k = i - (this.nLeaf - 3);
        lf = { tuft: true, s: L + 0.06, fan: (k - 1) * 0.72, len: k === 1 ? 0.34 : 0.28, w: 0.17, col: k === 1 ? PALETTE.grassTop : PALETTE.mossLime, ph: hash(k, 11) * TAU };
      }
      this.leaves.push(lf);
      c.set(lf.col);
      const dark = c.clone().multiplyScalar(0.62);
      for (let v = 0; v < 4; v++) { const cc = v === 0 ? dark : c; lcol.set([cc.r, cc.g, cc.b], (i * 4 + v) * 3); }
      const b = i * 4; lidx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    lg.setAttribute('position', new THREE.BufferAttribute(this.lpos, 3).setUsage(THREE.DynamicDrawUsage));
    lg.setAttribute('normal', new THREE.BufferAttribute(this.lnrm, 3).setUsage(THREE.DynamicDrawUsage));
    lg.setAttribute('color', new THREE.BufferAttribute(lcol, 3));
    lg.setIndex(lidx);
    lg.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -L / 2, 0), L + 2);
    this.leafMesh = new THREE.Mesh(lg, mats().leaf);
    this.leafMesh.frustumCulled = false;
    this.obj.add(this.leafMesh);
    // ---- fray stub
    if (this.hemp) { this.stub = buildStub(this.seed); this.obj.add(this.stub); this.stubA = 0; this.stubW = 0; }
    // ---- spine: N+1 nodes (material positions ns); verlet state (x, y, z) + previous
    const N = Q.N;
    this.N = N; this.K = 4;                 // loaded: K analytic taut segments, N−K verlet tail segments
    const F = () => new Float32Array(N + 1);
    this.px = F(); this.py = F(); this.pz = F(); this.qx = F(); this.qy = F(); this.qz = F(); this.ns = F();
    this.tx = F(); this.ty = F(); this.tz = F(); this.ts = F();   // scratch (resampling)
    this.mode = 'free';
    this.lastT = null;
    this.snapSeen = false; this.fallT = 0; this.goneK = 1;
    this.restPose();
    this.build(0, 0);
  }

  /** Straight rope along the entity's current angle, at rest (after spawn, respawn, a long dormancy). */
  restPose() {
    const e = this.e, th = e.th, N = this.N;
    this.mode = 'free';
    for (let k = 0; k <= N; k++) {
      const s = (k / N) * this.len;
      this.ns[k] = s;
      this.px[k] = this.qx[k] = s * Math.sin(th); this.py[k] = this.qy[k] = -s * Math.cos(th); this.pz[k] = this.qz[k] = 0;
    }
    this.stubA = 0; this.stubW = 0; this.snapSeen = false; this.fallT = 0; this.coil = 0;
    if (this.stub) this.stub.visible = false;
    this.rope.visible = true; this.leafMesh.visible = true; this.goneK = 1;
  }

  /** Re-distribute the spine nodes over new material positions `toS` (current and previous positions). */
  resample(toS) {
    const N = this.N, fs = this.ns, T = [this.tx, this.ty, this.tz];
    for (const P of [[this.px, this.py, this.pz], [this.qx, this.qy, this.qz]]) {
      for (let k = 0; k <= N; k++) {
        const s = toS[k];
        let i = 0; while (i < N - 1 && fs[i + 1] < s) i++;
        const u = clamp((s - fs[i]) / Math.max(1e-6, fs[i + 1] - fs[i]), 0, 1);
        for (let c = 0; c < 3; c++) T[c][k] = P[c][i] + (P[c][i + 1] - P[c][i]) * u;
      }
      for (let c = 0; c < 3; c++) P[c].set(T[c]);
    }
    this.ns.set(toS);
  }

  /** Per-frame update (Liana.sync): alpha = render interpolation, t = render clock. */
  sync(alpha, t) {
    const e = this.e;
    this.obj.visible = !e.dormant;
    if (e.dormant) { this.lastT = null; return; }
    const dt = this.lastT == null ? 0 : clamp(t - this.lastT, 0, 1 / 20);
    if (this.lastT == null) {                                 // (first frame in view: no stale pose from before dormancy)
      this.restPose();
      if (e.snapped && e.uncoilT < 0) {                      // snapped out of view: only the stub is left
        this.snapSeen = true; this.mode = 'fall'; this.fallT = 99; this.goneK = 0;
        if (this.stub) { this.stub.visible = true; this.stubA = e.th; }
      }
    }
    this.lastT = t;
    const gs = glintState(e.game);
    U.uGlintT.value = t;
    U.uGlint.value = this.Q.glint ? (e.game.t < gs.offUntil ? 0 : gs.level) : 0;
    if (this.anchor.rocking) this.anchor.obj.rotation.z = 0.3 * (e.pth + (e.th - e.pth) * alpha);
    this.simulate(dt, alpha);
    this.build(dt, t);
  }

  simulate(dt, alpha) {
    const e = this.e, g = e.game, p = g.player, N = this.N, L = this.len;
    const th = e.pth + (e.th - e.pth) * alpha;
    const held = e.loaded && p?.liana?.e === e;
    // ---- mode transitions
    if (e.snapped && e.uncoilT < 0) {
      if (!this.snapSeen) {                                   // the snap: the lower rope falls with her, the stub whips up
        this.snapSeen = true; this.fallT = 0; this.goneK = 1;
        const to = this.ts; for (let k = 0; k <= N; k++) to[k] = NECK_S + ((L - NECK_S) * k) / N;
        this.resample(to);
        this.mode = 'fall';
        if (this.stub) { this.stub.visible = true; this.stubA = th; this.stubW = 16 * (Math.sign(e.om || th) || 1); }
      }
    } else if (e.snapped) {
      this.mode = 'uncoil';
      if (this.stub) this.stub.visible = false;
    } else if (this.snapSeen || this.mode === 'uncoil') {   // back (uncoiled, or reset on respawn)
      this.snapSeen = false;
      this.restPose();
    }
    if (this.mode !== 'fall' && this.mode !== 'uncoil') {
      const want = held ? 'held' : 'free';
      if (want !== this.mode) {
        const to = this.ts;
        if (want === 'held') { const r = p.liana.r; for (let k = 0; k <= N; k++) to[k] = k <= this.K ? (r * k) / this.K : r + ((L - r) * (k - this.K)) / (N - this.K); }
        else for (let k = 0; k <= N; k++) to[k] = (L * k) / N;
        this.resample(to);
        this.mode = want;
      }
    }
    // ---- stub spring (0.3 s whip)
    if (this.stub?.visible) {
      this.stubW += (-260 * (this.stubA - e.th) - 11 * this.stubW) * dt;
      this.stubA += this.stubW * dt;
      this.stub.rotation.z = this.stubA;
    }
    const X = this.px, Y = this.py, Z = this.pz;
    if (this.mode === 'uncoil') {
      // a fresh coil drops from the ring and unrolls: the rope is straight down to c·L, the rest is the coil at its end
      // (build() places the rings; the nodes keep the straight line for the free swing that follows)
      const k = smoothstep(0, 1, clamp(e.uncoilT / LIANA.restoreUncoil, 0, 1));
      this.coil = 1 - k; this.uncoilL = Math.max(0.15, k * L); this.uncoilTh = th;
      for (let i = 0; i <= N; i++) {
        const s = (L * i) / N;
        this.ns[i] = s;
        X[i] = this.qx[i] = s * Math.sin(th); Y[i] = this.qy[i] = -s * Math.cos(th); Z[i] = this.qz[i] = 0;
      }
      return;
    }
    this.coil = 0;
    if (dt <= 0) return;
    const keep = Math.pow(DAMP60, dt * 60), gy = -GRAV * dt * dt;
    // sag: in the last 0.5 s of a fray the rope stretches +0.15 (the hands slip via lianaHandDrop)
    let stretch = 1;
    if (this.hemp && held) { const lim = e.fray * (g.diff?.frayMul ?? 1); stretch += (0.15 / L) * smoothstep(lim - 0.5, lim, e.frayT); }
    if (this.mode === 'held') {
      const h = p.liana, r = h.r, K = this.K;
      // her hands as drawn (Game.render placed the hero root: hands = root + handY on the swing pivot)
      const hr = g.hero?.root?.position;
      const hx = hr ? hr.x - e.x : r * Math.sin(th), hy = hr ? hr.y + LIANA.handY - e.y : -r * Math.cos(th);
      const span = Math.hypot(hx, hy);
      for (let k = 0; k <= K; k++) {                         // taut span pivot → hands, a small bow toward gravity
        const f = k / K;
        this.ns[k] = r * f;
        X[k] = this.qx[k] = hx * f; Y[k] = this.qy[k] = hy * f - BOW * Math.sin(Math.PI * f) * Math.min(1, span / 2); Z[k] = this.qz[k] = 0;
      }
      const M = N - K, seg = ((L - r) * stretch) / M;
      for (let k = K + 1; k <= N; k++) {
        this.ns[k] = r + ((L - r) * (k - K)) / M;
        const vx = (X[k] - this.qx[k]) * keep, vy = (Y[k] - this.qy[k]) * keep;
        this.qx[k] = X[k]; this.qy[k] = Y[k]; this.qz[k] = Z[k];
        X[k] += vx; Y[k] += vy + gy;
      }
      // the tail leans on her back: a soft pull toward the rope line continued past the hands (it still trails and
      // whips a little, but never flies off in an X over her at the top of a big swing)
      const ux = hx / (span || 1), uy = hy / (span || 1);
      for (let it = 0; it < 3; it++) {
        for (let k = K + 1; k <= N; k++) { const d = (this.ns[k] - r) * stretch; X[k] += (hx + ux * d - X[k]) * TAIL_PULL; Y[k] += (hy + uy * d - Y[k]) * TAIL_PULL; }
        for (let k = K + 1; k <= N; k++) this.constrain(k - 1, k, seg, 0);   // follow-the-leader from the hands down
        for (let k = K + 1; k <= N; k++) Z[k] = TAIL_Z * smoothstep(0, 0.2, this.ns[k] - r);
      }
      return;
    }
    if (this.mode === 'free') {
      const seg = L / N;
      for (let k = 1; k <= N; k++) {
        const vx = (X[k] - this.qx[k]) * keep, vy = (Y[k] - this.qy[k]) * keep, vz = (Z[k] - this.qz[k]) * keep;
        this.qx[k] = X[k]; this.qy[k] = Y[k]; this.qz[k] = Z[k];
        X[k] += vx; Y[k] += vy + gy; Z[k] += vz;
      }
      X[0] = Y[0] = Z[0] = 0;
      const sn = Math.sin(th), cs = Math.cos(th);
      for (let it = 0; it < 3; it++) {
        for (let k = 1; k <= N; k++) {
          const s = this.ns[k];
          X[k] += (s * sn - X[k]) * PULL; Y[k] += (-s * cs - Y[k]) * PULL; Z[k] += (0 - Z[k]) * PULL;
        }
        for (let k = 1; k <= N; k++) this.constrain(k - 1, k, seg, 0);
      }
      return;
    }
    // fall: the lower rope (neck → tip) drops with her, a free verlet chain; it shrinks away after FALL_T
    this.fallT += dt;
    const seg = (L - NECK_S) / N;
    for (let k = 0; k <= N; k++) {
      const vx = (X[k] - this.qx[k]) * keep, vy = (Y[k] - this.qy[k]) * keep;
      this.qx[k] = X[k]; this.qy[k] = Y[k]; this.qz[k] = Z[k];
      X[k] += vx; Y[k] += vy + gy * 1.3; Z[k] += (-0.2 - Z[k]) * 0.1;
    }
    for (let it = 0; it < 3; it++) for (let k = 1; k <= N; k++) this.constrain(k - 1, k, seg, 0.5);
    this.goneK = 1 - smoothstep(FALL_T, FALL_T + 0.25, this.fallT);
  }

  /** Distance constraint between nodes a and b (w = share of the correction taken by a). */
  constrain(a, b, rest, w) {
    const X = this.px, Y = this.py, Z = this.pz;
    const dx = X[b] - X[a], dy = Y[b] - Y[a], dz = Z[b] - Z[a], d = Math.hypot(dx, dy, dz) || 1e-6;
    const k = (d - rest) / d;
    X[a] += dx * k * w; Y[a] += dy * k * w; Z[a] += dz * k * w;
    X[b] -= dx * k * (1 - w); Y[b] -= dy * k * (1 - w); Z[b] -= dz * k * (1 - w);
  }

  /** Radius at material position s (taper, fray neck, hemp knots, tip knot / uncoiling coil). */
  radius(s, neckK, coil) {
    const L = this.len;
    let r = R0 + (R1 - R0) * clamp(s / L, 0, 1);
    if (this.hemp) {
      const dn = (s - NECK_S) / 0.06; r *= 1 - (1 - neckK) * Math.exp(-dn * dn);
      for (const k of this.knots) { const d = (s - k) / 0.035; r *= 1 + 0.55 * Math.exp(-d * d); }
    }
    const ds = s - L;                                          // tip knot (scaled up into the coil while it unrolls)
    if (ds > -KNOT_R) { const sph = (1 + 1.6 * coil) * Math.sqrt(Math.max(0, KNOT_R * KNOT_R - ds * ds)); r = ds > 0 ? sph : Math.max(r, sph); }
    return r;
  }

  /** Spine position / tangent at material position s (cardinal spline through the nodes; linear beyond the ends). */
  evalSpine(s, out) {
    const N = this.N, S = this.ns, X = this.px, Y = this.py, Z = this.pz;
    let i = 0;
    if (s <= S[0]) i = 0; else if (s >= S[N]) i = N - 1; else { while (i < N - 1 && S[i + 1] < s) i++; }
    const s0 = S[i], s1 = S[i + 1], h = Math.max(1e-6, s1 - s0), u = (s - s0) / h;
    const a = Math.max(0, i - 1), d = Math.min(N, i + 2);
    const ha = Math.max(1e-6, S[i + 1] - S[a]), hd = Math.max(1e-6, S[d] - S[i]);
    const out3 = out;
    for (let c = 0; c < 3; c++) {
      const P = c === 0 ? X : c === 1 ? Y : Z;
      const p0 = P[i], p1 = P[i + 1];
      const m0 = ((P[i + 1] - P[a]) / ha) * h, m1 = ((P[d] - P[i]) / hd) * h;
      if (u < 0 || u > 1) {                                   // extrapolate along the end tangent
        const m = u < 0 ? m0 : m1, base = u < 0 ? p0 : p1, uu = u < 0 ? u : u - 1;
        out3[c] = base + m * uu; out3[c + 3] = m;
      } else {
        const u2 = u * u, u3 = u2 * u;
        out3[c] = (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * m1;
        out3[c + 3] = (6 * u2 - 6 * u) * p0 + (3 * u2 - 4 * u + 1) * m0 + (-6 * u2 + 6 * u) * p1 + (3 * u2 - 2 * u) * m1;
      }
    }
    const tl = Math.hypot(out3[3], out3[4], out3[5]) || 1;
    out3[3] /= tl; out3[4] /= tl; out3[5] /= tl;
    return out3;
  }

  /** Rebuild the tube (positions + normals) and the leaf cards from the spine. */
  build(dt, t) {
    const e = this.e, g = e.game, Q = this.Q, nR = this.nR, nS = this.nS, pos = this.pos, nrm = this.nrm, L = this.len;
    const fall = this.mode === 'fall', coil = this.coil ?? 0;
    const lim = this.hemp ? e.fray * (g.diff?.frayMul ?? 1) : 1;
    const f01 = this.hemp ? clamp(e.frayT / lim, 0, 1) : 0;
    const neckK = 0.55 - 0.3 * f01;
    const shrink = fall ? this.goneK : 1;
    this.rope.visible = shrink > 0.001;
    const sp = _sp;
    for (let i = 0; i < nR; i++) {
      let s = this.rs[i];
      if (fall && s < NECK_S) s = NECK_S;
      if (this.mode === 'uncoil') {                           // straight to the unrolled length, then the coil
        const ux = Math.sin(this.uncoilTh), uy = -Math.cos(this.uncoilTh), ds = s - L;
        const ks = 1 + 1.6 * coil, d = ds >= -KNOT_R ? this.uncoilL + ds * ks : Math.min(s, this.uncoilL - KNOT_R * ks);
        sp[0] = d * ux; sp[1] = d * uy; sp[2] = 0; sp[3] = ux; sp[4] = uy; sp[5] = 0;
      } else this.evalSpine(s, sp);
      const tx = sp[3], ty = sp[4], tz = sp[5];
      // frame: n1 = toward the camera (+z) made orthogonal to the tangent, n2 = t × n1 (sideways in the plane)
      let ax = -tz * tx, ay = -tz * ty, az = 1 - tz * tz;
      const al = Math.hypot(ax, ay, az) || 1; ax /= al; ay /= al; az /= al;
      const bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax;
      const r = this.radius(this.rs[i], neckK, coil) * shrink;
      // tip knot: sphere normals (the ink closes round the end)
      const ds = this.rs[i] - L, kr = KNOT_R, onKnot = ds > -0.02 && ds < kr + 1e-4;
      const kn = onKnot ? clamp(ds / kr, -1, 1) : 0, kr2 = Math.sqrt(1 - kn * kn);
      for (let j = 0; j < nS; j++) {
        const a = (j / Q.sides) * TAU, ca = Math.cos(a), sa = Math.sin(a);
        let ox = -ca * ax + sa * bx, oy = -ca * ay + sa * by, oz = -ca * az + sa * bz;   // seam at the back
        const o = (i * nS + j) * 3;
        pos[o] = sp[0] + ox * r; pos[o + 1] = sp[1] + oy * r; pos[o + 2] = sp[2] + oz * r;
        if (onKnot) { ox = ox * kr2 + tx * kn; oy = oy * kr2 + ty * kn; oz = oz * kr2 + tz * kn; }
        nrm[o] = ox; nrm[o + 1] = oy; nrm[o + 2] = oz;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;
    this.buildLeaves(dt, t, f01, fall, shrink);
  }

  buildLeaves(dt, t, f01, fall, shrink) {
    const e = this.e, lp = this.lpos, ln = this.lnrm, sp = _sp, L = this.len;
    const speed = Math.min(1.5, Math.abs(e.om) * L * 0.12);
    this.leafMesh.visible = shrink > 0.001 && this.mode !== 'uncoil';   // (a fresh rope's leaves appear once it is down)
    for (let i = 0; i < this.nLeaf; i++) {
      const lf = this.leaves[i], o = i * 12;
      let s = lf.s;
      if (fall && lf.neck) s = NECK_S;
      this.evalSpine(Math.min(s, L + 0.12), sp);
      const tx = sp[3], ty = sp[4], tz = sp[5];
      let ax = -tz * tx, ay = -tz * ty, az = 1 - tz * tz;
      const al = Math.hypot(ax, ay, az) || 1; ax /= al; ay /= al; az /= al;       // toward the camera
      const bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax;  // sideways
      let dx, dy, dz, wx, wy, wz, len = lf.len * shrink, w = lf.w * shrink, cup = 0.03;
      let hidden = false;
      if (this.hemp) {
        if (lf.neck) {
          // fibres part one by one as the neck tears; after the snap they fray the falling rope's torn end (upward)
          hidden = !fall && f01 > (1 + (i % 6)) / 7.5;
          const ca = Math.cos(lf.a), sa = Math.sin(lf.a), up = fall ? -1 : 1;
          dx = ca * bx + sa * ax * 0.6 + tx * lf.down * up; dy = ca * by + sa * ay * 0.6 + ty * lf.down * up; dz = ca * bz + sa * az * 0.6 + tz * lf.down * up;
        } else {
          const ca = Math.cos(lf.a), sa = Math.sin(lf.a);
          dx = tx * lf.down + ca * bx * 0.6 + sa * ax * 0.4; dy = ty * lf.down + ca * by * 0.6 + sa * ay * 0.4; dz = tz * lf.down + ca * bz * 0.6 + sa * az * 0.4;
        }
      } else if (lf.tuft) {
        const f = lf.fan + (this.Q.flutter ? Math.sin(t * 7 + lf.ph) * 0.08 * (0.3 + speed) : 0);
        dx = tx * Math.cos(f) + bx * Math.sin(f) + ax * 0.15; dy = ty * Math.cos(f) + by * Math.sin(f) + ay * 0.15; dz = tz * Math.cos(f) + bz * Math.sin(f) + az * 0.15;
      } else {
        // along-rope leaf: out to one side and down the rope, flutter round the rope with speed
        const fl = this.Q.flutter ? Math.sin(t * (6 + 5 * speed) + lf.ph) * (0.15 + 0.45 * speed) : 0;
        const c = Math.cos(fl), sn = Math.sin(fl);
        const sx = bx * c + ax * sn, sy = by * c + ay * sn, sz = bz * c + az * sn;
        dx = sx * lf.side * 0.8 + tx * lf.down + ax * 0.25; dy = sy * lf.side * 0.8 + ty * lf.down + ay * 0.25; dz = sz * lf.side * 0.8 + tz * lf.down + az * 0.25;
      }
      const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
      // width axis ⟂ direction, in the plane facing the camera
      wx = dy * az - dz * ay; wy = dz * ax - dx * az; wz = dx * ay - dy * ax;
      const wl = Math.hypot(wx, wy, wz) || 1; wx /= wl; wy /= wl; wz /= wl;
      const r0 = this.hemp && !lf.neck ? 0.02 : 0.06;
      // (held: leaves below her hands go behind her, like the tail)
      const behind = this.mode === 'held' && s > this.ns[this.K] - 0.05 ? -0.14 : 0;
      const Bx = sp[0] + dx * r0, By = sp[1] + dy * r0, Bz = sp[2] + dz * r0 + (lf.tuft ? 0.03 : 0.02) + behind;
      if (hidden || len < 1e-3) { for (let v = 0; v < 4; v++) { lp[o + v * 3] = Bx; lp[o + v * 3 + 1] = By; lp[o + v * 3 + 2] = Bz; } continue; }
      const mx = Bx + dx * len * 0.42, my = By + dy * len * 0.42, mz = Bz + dz * len * 0.42;
      lp[o] = Bx; lp[o + 1] = By; lp[o + 2] = Bz;
      lp[o + 3] = mx - wx * w * 0.5; lp[o + 4] = my - wy * w * 0.5; lp[o + 5] = mz - wz * w * 0.5 + cup;
      lp[o + 6] = Bx + dx * len; lp[o + 7] = By + dy * len; lp[o + 8] = Bz + dz * len;
      lp[o + 9] = mx + wx * w * 0.5; lp[o + 10] = my + wy * w * 0.5; lp[o + 11] = mz + wz * w * 0.5 + cup;
      for (let v = 0; v < 4; v++) { ln[o + v * 3] = ax; ln[o + v * 3 + 1] = ay; ln[o + v * 3 + 2] = az; }
    }
    const a = this.leafMesh.geometry.attributes;
    a.position.needsUpdate = true; a.normal.needsUpdate = true;
  }

  dispose() {
    this.geo.dispose(); this.leafMesh.geometry.dispose();
    this.anchor.obj.traverse((o) => { if (o.isMesh && !o.userData.isOutline) o.geometry.dispose(); });
    this.stub?.traverse((o) => { if (o.isMesh && !o.userData.isOutline) o.geometry.dispose(); });
  }
}
const _sp = new Float64Array(6);
