// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/propGrade.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT — background kit props adopt the depth-plane colour script.
// Level defs place Blender-kit props (ruin_pillar_b, temple_stepped, ruin_arch, palms, rocks…) behind the play strip.
// They use the kit's shared soft-cel material, so they render as bright as the gameplay plane and can read as
// platforms. adoptBackgroundProps() finds the scene objects that ARE level props standing at z ≤ -4 (or in the
// foreground framing plane, z ≥ 3) and swaps
// their materials for graded clones (same shader + the per-plane grade of layers.js: SHORE / NEAR / MID / BACK).
// The kit's own onBeforeCompile (rim, sheen, wind sway) is kept; only the final grade is appended.
import * as THREE from 'three';
import { makeGrade } from './envMaterials.js';
import { NOISE_GLSL } from './envCommon.js';
import { shaderQuality } from '../materials.js';
import { broadLeafGeometry } from '../jungleFlora.js';

const GRADE_FRAG = /* glsl */`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`;

/** Kit props the environment rebuilds itself (hidden here; layers.js places the env version at the def's x/z). */
export const SUPERSEDED_PROPS = new Set(['temple_stepped']);
/** Shore-plane stumps sink (units) and take the NEAR grade: a pale top next to a ledge reads as a platform. */
const SINK = { ruin_pillar_b: 1.5 };

/**
 * Per-prop look overrides (pass 2, critic p2r1 #2): the kit ruin_arch was bright tan with a cyan glowing keystone
 * that read as an interactable. It keeps its shape but takes the env stone palette (desaturated, cool grey-green,
 * a step darker than its plane) and its glyph glow is switched off.
 */
const PROP_LOOK = {
  ruin_arch: { hideGlow: true, sat: 0.32, mul: new THREE.Color(0.4, 0.46, 0.43) },
  // p3 A#2 (critic p2r5: the sunken head at x 64.8 was a pale beige dome with flat emerald patches and a brown rim — a
  // cream toy lid, brighter than the masonry): the gameplay stone's family — desaturated, a step darker and cool
  // (≈ ×0.55 of the near plane), moss kept only as an olive tint, plus a wet band: dark and faintly jade from the water
  // line up to ~0.9 above it (it stands IN the pool)
  ruin_head: { sat: 0.42, mul: new THREE.Color(0.26, 0.29, 0.25), damp: { y: -3.2, h: 0.9 } },
};
/** wet-stone band over the water line (world y), appended before the grade (post-tone-map, like the grade itself) */
const dampTweak = ({ y, h }) => (sh) => {
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\nvarying float vPGWy;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPGWy = (modelMatrix * vec4(transformed, 1.0)).y;');
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vPGWy;')
    .replace('#include <colorspace_fragment>', `{
  float wet = 1.0 - smoothstep(${y.toFixed(3)} + 0.04, ${(y + h).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`);
};

/** Kit props at z ≥ FG_Z stand in the foreground framing plane (monstera / fern / bush at the bottom corners). */
const FG_Z = 3;
/** Levels whose foreground plants keep clear of the checkpoints (1-4's fern at x 280; the others keep their composition). */
const FG_CLEAR_LEVELS = new Set(['1-4']);

/** Grade for a prop at depth z (matches the LAYER_GRADES planes, a touch brighter: kit albedos are darker). */
function gradeFor(z, grades) {
  // foreground kit plants (round 5): bright gameplay-plane greens in the framing plane read as a second, closer
  // gameplay layer; they take the env FG grade (dark, saturated) — post-tone-map, so a lower multiply than the env's
  if (z >= FG_Z) return { ...grades.fg, mul: 0.42, sat: 0.6, lift: 0.01 };
  const pick = z > -9 ? grades.shore : z > -18 ? grades.near : z > -45 ? grades.mid : grades.back;
  // the kit is authored bright (it is also used ON the gameplay plane): behind the play strip it must sit a step
  // darker than the plane it stands in, or pillars and stumps read as platforms
  const mul = z > -9 ? 0.66 : z > -18 ? 0.58 : z > -45 ? 0.55 : 0.6;
  return { ...pick, mul, sat: Math.min(0.8, pick.sat ?? 1), lift: z > -18 ? 0 : 0.02 };
}

/** Clone `mat` with the grade appended (keeps the kit shader patches; `tweak(shader)` runs after them). */
export function gradedClone(mat, grade, tweak = null, tag = 'kitgrade') {
  const m = mat.clone();
  const base = mat.onBeforeCompile;
  const uni = makeGrade(grade);
  m.onBeforeCompile = (shader, r) => {
    base?.call(mat, shader, r);
    tweak?.(shader);
    shader.uniforms.uGradeSat = uni.uGradeSat;
    shader.uniforms.uGradeMul = uni.uGradeMul;
    shader.uniforms.uGradeLift = uni.uGradeLift;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;')
      // after tone mapping (display-referred): the kit is lit brighter than 1.0 by the sun, so a pre-tonemap
      // multiply barely moves it
      .replace('#include <colorspace_fragment>', `${GRADE_FRAG}\n#include <colorspace_fragment>`);
  };
  const bk = mat.customProgramCacheKey?.bind(mat);
  m.customProgramCacheKey = () => `${bk ? bk() : ''}-${tag}`;
  m.userData = { ...mat.userData, envGraded: true };
  return m;
}

/**
 * Swap the materials of level props at z ≤ zMax for graded clones. Idempotent (tagged objects are skipped).
 * Props are recognised by matching scene children against level.def.props (position within 1e-3).
 * @returns {number} number of props adopted in this pass
 */
export function adoptBackgroundProps(scene, level, grades, { zMax = -4, owned = null } = {}) {
  const props = (level?.def?.props ?? []).filter((p) => (p.z ?? 0) <= zMax || (p.z ?? 0) >= FG_Z);
  if (!props.length) return 0;
  const cache = adoptBackgroundProps.cache;   // original material + plane -> graded clone (shared between props)
  let n = 0;
  for (const o of scene.children) {
    if (o.userData?.envPropGraded || owned?.has(o)) continue;
    const p = props.find((q) => Math.abs(o.position.x - q.x) < 1e-3 && Math.abs(o.position.y - q.y) < 1e-3 && Math.abs(o.position.z - q.z) < 1e-3);
    if (!p) continue;
    if (SUPERSEDED_PROPS.has(p.name)) {   // rebuilt by the environment (see layers.js 'landmarkMid')
      o.visible = false;
      o.userData.envPropGraded = true;
      o.userData.envSuperseded = true;
      n++;
      continue;
    }
    let pz = p.z;
    // (early-b1, critic early-c0 #20: "front lane ferns overlap Mara's legs") a foreground plant standing in front of a
    // checkpoint's floor sinks under it (its fronds frame the bank below her feet, never her legs or the rafts beside)
    if (p.z >= FG_Z && FG_CLEAR_LEVELS.has(level.def?.id)) {
      const k = (level.spawns ?? []).find((sp) => sp.ch === 'K' && Math.abs(sp.x - p.x) < 4.5 && Math.abs(sp.y - p.y) < 3);
      if (k) { o.position.y = p.y - 1.5; o.scale.multiplyScalar(0.9); }
    }
    if (SINK[p.name] && p.z > -9) {
      o.position.y = p.y - SINK[p.name];
      pz = -10;                             // near grade (one step darker than the shore plane)
    }
    const look = PROP_LOOK[p.name];
    const g = look ? { ...gradeFor(pz, grades), sat: look.sat, mul: look.mul } : gradeFor(pz, grades);
    const key = (pz >= FG_Z ? 'fg' : pz > -9 ? 'shore' : pz > -18 ? 'near' : pz > -45 ? 'mid' : 'back') + (look ? `|${p.name}` : '');
    o.traverse((m) => {
      // (early-b3r3, perf) a prop behind the play strip casts its shadow further back (the sun is in front of the strip):
      // never onto the lane, so it leaves the shadow pass (1-3's ruin pillars: 15 k triangles each)
      if (m.isMesh && pz <= -4.5 && pz < FG_Z) m.castShadow = false;
      if (!m.isMesh || !m.material || m.material.userData?.envGraded) return;
      if (m.material.isMeshBasicMaterial) {       // glowing glyphs stay emissive (unless the prop's look kills them)
        if (look?.hideGlow) m.visible = false;
        return;
      }
      const k = `${m.material.uuid}|${key}`;
      if (!cache.has(k)) cache.set(k, gradedClone(m.material, g, look?.damp ? dampTweak(look.damp) : null, look?.damp ? `kitgrade-${p.name}` : 'kitgrade'));
      m.material = cache.get(k);
    });
    o.userData.envPropGraded = true;
    n++;
  }
  return n;
}
adoptBackgroundProps.cache = new Map();

// ------------------------------------------------------------------------------ gameplay-plane flora (p2r4)
// Critic p2r1..p2r3 (lead note, handed to env artist A): jungleFlora.js ferns / broad leaves and foliage.js grass tufts
// on the hero lane rendered as faceted, flat-shaded neon greens — the cheapest things on screen next to the env. They
// keep their geometry, instancing and wind, but (1) their normals are bent toward a soft volume (radial from the plant's
// base, blended with the blade normal, and no longer flipped on back faces), so a plant shades as one rounded mass
// instead of facets, and (2) they take a calmer grade (sat ≈ 0.68, a step darker, half the rim / translucency glow) so
// the lane reads in the same colour script as the env plants. Same materials shared per kind: +0 draw calls.
const FLORA = [
  { key: 'foliage-v2', grade: { sat: 0.66, mul: 0.84, lift: 0.0 }, rim: 0.28, trans: 0.2 },
  { key: 'windtoon-v2', grade: { sat: 0.66, mul: 0.88, lift: 0.0 }, rim: 0.22 },
];
const FLORA_FRAG = /* glsl */`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;

/** Bend a plant geometry's normals toward a soft volume around its base (idempotent, shared geometry). */
export function softenFoliageNormals(geo, k = 0.6) {
  if (!geo || geo.userData.envSoftened) return;
  const p = geo.attributes.position, n = geo.attributes.normal;
  if (!p || !n) return;
  const v = new THREE.Vector3(), d = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    d.set(p.getX(i), Math.max(p.getY(i), 0) * 0.6 + 0.3, p.getZ(i)).normalize();
    v.set(n.getX(i), n.getY(i), n.getZ(i));
    if (v.dot(d) < 0) v.negate();
    v.lerp(d, k).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  n.needsUpdate = true;
  geo.userData.envSoftened = true;
}

/** The instanced broad-leaf plant (jungleFlora createBroadLeaves) — recognised by its vertex count. */
let _broadCount = 0;
function isBroadLeafGeometry(geo) {
  if (!_broadCount) { const g = broadLeafGeometry(5, 1.0); _broadCount = g.attributes.position.count; g.dispose(); }
  return geo?.attributes?.position?.count === _broadCount;
}

/**
 * Regrade the gameplay-plane flora (instanced ferns / broad leaves / grass tufts added by the level builder).
 * Idempotent; recognised by their material program keys. @returns {number} groups adopted
 */
export function adoptGameplayFlora(scene, { owned = null } = {}) {
  const cache = adoptGameplayFlora.cache;
  let n = 0;
  for (const o of scene.children) {
    if (owned?.has(o) || o.userData?.envFloraGraded) continue;
    let hit = false;
    o.traverse((m) => {
      if (!m.isInstancedMesh || !m.material?.customProgramCacheKey || m.material.userData?.envGraded) return;
      const key = m.material.customProgramCacheKey();
      const f = FLORA.find((q) => key.startsWith(q.key));
      if (!f) return;
      // low tier: grade only (its unlit-rim foliage under the brighter low-tier fill read pale mint with the bent
      // normals — the facets matter less at its resolution)
      const low = shaderQuality.low;
      // p2r5 #3 (critic p2r4: the broad leaves still read as hard low-poly origami facets — each blade is two flat
      // strips folded on the midrib): the broad-leaf kind bends 85 % toward the soft volume, ferns keep 60 %
      const broad = isBroadLeafGeometry(m.geometry);
      if (!low) softenFoliageNormals(m.geometry, broad ? 0.85 : 0.6);
      // …and the hard two-tone "origami" split was mostly the SHADOW MAP: each blade is a tent (midrib up, edges
      // down), so the half turned away from the sun fell into its own shadow — a hard terminator on the midrib that no
      // normal bend can soften. Broad leaves keep casting shadows but no longer receive them (verified: with the
      // self-shadow gone the plant shades as one soft volume; the height ramp in its vertex colour keeps the base dark)
      if (broad) m.receiveShadow = false;
      if (!cache.has(m.material)) {
        const g = low ? { ...f.grade, sat: 0.8, mul: 0.94 } : f.grade;
        cache.set(m.material, gradedClone(m.material, g, low ? null : (sh) => {
          if (sh.uniforms.uRim) sh.uniforms.uRim = { value: f.rim };
          if (sh.uniforms.uTrans && f.trans != null) sh.uniforms.uTrans = { value: f.trans };
          sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', FLORA_FRAG);
        }, low ? 'floragrade-lite' : 'floragrade'));
      }
      m.material = cache.get(m.material);
      hit = true;
    });
    if (hit) { o.userData.envFloraGraded = true; n++; }
  }
  return n;
}
adoptGameplayFlora.cache = new Map();

/**
 * For the lead (critic p2r3/p2r4 lead notes — gameplay code, outside env ownership): the moving stone platform / x51
 * lift render as saturated emerald / cream "gummy" slabs and the glyph signposts as cream cardboard boxes. The
 * world-space masonry of createGroundMaterials().rock would swim on a moving mesh, so they take this instead: the same
 * kit material graded into the gameplay stone's grey-olive family (desaturated, a step darker, moss kept but calmer)
 * plus (p2r5) OBJECT-SPACE weathering — two-scale mottling, pitting / lichen specks, grime settling toward the bottom
 * and a darker, cooler tone on the down-facing sides — so the slab reads as old carved stone and moves with its mesh.
 *   MovingPlatform constructor:  mesh.material = stoneEntityMaterial(mesh.material);
 *   GlyphSign constructor:       slab.material = stoneEntityMaterial(slab.material, 'tablet');
 * Shared per source material + variant (one extra program each, no extra draw calls).
 * @param {THREE.Material} mat  the entity's baked vertex-colour toon material
 * @param {'slab'|'tablet'} [variant]  'tablet' = a darker, cooler carved stone tablet (signposts)
 */
export function stoneEntityMaterial(mat, variant = 'slab') {
  const c = stoneEntityMaterial.cache;
  const key = `${mat.uuid}|${variant}`;
  if (!c.has(key)) {
    // (early-b1, critic early-c0 #12: "a UI overlay pasted onto a grey concrete box") the tablet a step darker, into
    // the masonry's family; its arrow is a carved jade inlay (kitLook.js)
    const grade = variant === 'tablet'
      ? { sat: 0.4, mul: new THREE.Color(0.4, 0.425, 0.38), lift: 0.0 }
      // critic p3r1 B#1: the slab was still the palest stone on screen (×0.54) — a touch lighter than the masonry
      // for the gameplay read, no more
      : { sat: 0.42, mul: new THREE.Color(0.445, 0.46, 0.41), lift: 0.0 };
    const sideK = variant === 'tablet' ? '1.0' : '0.0';   // slab: no fine pitting / speckle on the sides (concrete read)
    c.set(key, gradedClone(mat, grade, (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSEPos; varying vec3 vSENrm;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSEPos = position; vSENrm = objectNormal;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSEPos; varying vec3 vSENrm;' + NOISE_GLSL)
        .replace('#include <color_fragment>', `#include <color_fragment>
{
  vec3 q = vSEPos;
  vec2 u = abs(vSENrm.y) > 0.6 ? q.xz : (abs(vSENrm.x) > 0.6 ? q.zy : q.xy);   // face-aligned (no smearing)
  float fineK = max(${sideK}, step(0.6, abs(vSENrm.y)));                     // 0 on a slab's sides
  float n = evn(u * 2.3 + 3.1) * 0.55 + evn(u * 6.1 + 7.7) * 0.3 + mix(0.5, evn(u * 19.0), fineK) * 0.15;
  diffuseColor.rgb *= 0.66 + 0.6 * n;
  diffuseColor.rgb *= mix(1.0, 0.72, smoothstep(0.55, 0.75, evn(u * 0.9 + 5.0)));   // large damp stains
  float sp = smoothstep(0.8, 0.92, evn(u * 27.0 + 1.3)) * fineK;
  diffuseColor.rgb *= 1.0 - sp * 0.3;                                         // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 3.7 + 11.0)) * step(0.0, vSENrm.y + 0.3);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.5), li * 0.18); // lichen crusts
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.86, 0.88), smoothstep(0.1, -0.7, vSENrm.y));   // under-sides: cool, dark
}`);
    }, variant === 'tablet' ? 'stonetablet' : 'stonegrade'));
    c.get(key).userData.stoneVariant = variant;   // (kitLook.js finds the sign's arrow / the platform's runes by it)
  }
  return c.get(key);
}
stoneEntityMaterial.cache = new Map();

/** Dispose every graded clone made so far (call when the environment is torn down). */
export function disposeGradedProps() {
  for (const m of adoptBackgroundProps.cache.values()) m.dispose();
  adoptBackgroundProps.cache.clear();
  for (const m of adoptGameplayFlora.cache.values()) m.dispose();
  adoptGameplayFlora.cache.clear();
  for (const m of stoneEntityMaterial.cache.values()) m.dispose();
  stoneEntityMaterial.cache.clear();
}

