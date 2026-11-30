// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/render/env/rays.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Crepuscular god rays + dust motes (artist B) — 2 draw calls for the whole level.
//
// Light tells the story (critic r2 #3):
//   • HERO shafts: 1–2 strong shafts per screen, aimed through the canopy gaps the layer artist leaves
//     (ctx.gaps). Every hero shaft LANDS on something: a lit pool of water with a glint band (the water and
//     the mist bands read `pools`), and one broad far shaft falls on each temple silhouette.
//   • ambient shafts keep a low minimum density between them (dim, no motes).
//   • each shaft: tapered slanted slab from the upper-left, widening as it falls, slow internal streaks, a
//     leaf-occlusion flicker scrolling across it, fade-in below the canopy, a brighter foot where it hits the
//     mist on the water; faded near the camera (never washes the gameplay plane) and with distance.
//   • motes exist ONLY inside hero shafts, densest in their core, twinkling as they cross the light.
import * as THREE from 'three';
import { ENV, NOISE_GLSL, rng } from './envCommon.js';
import { sharedUniforms } from '../materials.js';

const rayVert = /* glsl */`
attribute vec3 aRay;   // seed, intensity, kind (1 = hero)
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
void main() {
  vUv = uv; vRay = aRay;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const rayFrag = /* glsl */`
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${NOISE_GLSL}
void main() {
  float seed = vRay.x, hero = step(0.5, vRay.z), farL = step(1.5, vRay.z);   // kind: 0 ambient, 1 hero, 2 landmark
  float x = vUv.x, along = 1.0 - vUv.y;           // along: 0 at the canopy gap, 1 at the landing
  // soft falloff on BOTH edges (critic r3 #7): the centre line wanders a little so no edge is ruled
  float cx = 0.5 + (evn(vec2(along * 2.2 + seed, seed * 1.7)) - 0.5) * 0.14;
  float core = 1.0 - clamp(abs(x - cx) / 0.5, 0.0, 1.0);
  float edge = smoothstep(0.0, 0.85, core);
  edge = edge * edge * (3.0 - 2.0 * edge);
  edge *= edge;
  // the top fades in where the shaft emerges from the canopy (ragged, leaf-broken), never at the frame edge
  float emerge = smoothstep(0.02, 0.38, along + (evn(vec2(x * 5.0 + seed * 9.0, seed)) - 0.5) * 0.22);
  // hero shafts thin out toward their foot too (critic r4: a milky fog veil pooled at the landing)
  float fall = emerge * mix(1.0 - smoothstep(0.55, 1.0, along), 1.0 - smoothstep(0.6, 1.0, along) * 0.6, hero);
  // landmark shafts end in mid-air on the temple: dissolve fully (no glowing blunt end — critic r3 #7)
  fall *= 1.0 - farL * smoothstep(0.55, 0.98, along + (evn(vec2(x * 4.0 + seed, 7.0)) - 0.5) * 0.25);
  float streak = 0.55 + 0.45 * evn(vec2(x * 6.0 + seed * 13.0, along * 1.2 - uTime * 0.04));
  // dappled: a scrolling leaf-occlusion mask breaks the shaft into beams (lower frequency across, stretched
  // along the light direction), strongest just under the canopy
  float lm = efbm3(vec2(x * 3.2 - uTime * 0.05 + seed * 7.0, along * 1.1 + seed * 3.1 + uTime * 0.02));
  float leaves = mix(1.0, smoothstep(0.28, 0.62, lm), mix(0.75, 0.45, along)) * (0.8 + 0.2 * evn(vec2(x * 2.5 - uTime * 0.18 + seed * 7.0, seed * 3.1 + uTime * 0.05)));
  float flick = 0.82 + 0.18 * sin(uTime * 0.45 + seed * 21.0) * sin(uTime * 0.23 + seed * 5.0);
  float d = distance(cameraPosition, vWPos);
  float distFade = smoothstep(18.0, 27.0, d) * mix(1.0, 0.5, smoothstep(50.0, 150.0, d));
  // foot: the slab plane meets the water in a straight line, so the shaft dissolves over the last ~3 units
  // (noise-broken) instead of brightening there; the landing is drawn by the water's light pool (critic r3 #4)
  float h = vWPos.y - uWaterY;
  float waterFade = smoothstep(0.0, 3.0, h + (evn(vec2(vWPos.x * 0.6 + seed, uTime * 0.05)) - 0.5) * 1.2);
  float spread = mix(1.0, 0.7, along);                // the same light spread over a wider foot is dimmer
  float a = edge * fall * streak * leaves * flick * distFade * waterFade * spread * vRay.y * uGain;
  vec3 col = mix(uColor, uHot, core * core * hero * 0.6);
  gl_FragColor = vec4(col * a, 1.0);
}`;

const moteVert = /* glsl */`
attribute vec4 aMote;     // seed, light, size, phase
attribute vec3 aShaft;    // shaft x at y = uWaterY, tan(tilt), half width at that height
uniform float uTime, uPx, uWaterY;
varying float vA;
void main() {
  vec3 p = position;
  float s = aMote.x;
  p.x += sin(uTime * 0.21 + s * 6.0) * 0.45 + sin(uTime * 0.53 + s * 11.0) * 0.12;
  p.y += sin(uTime * 0.17 + s * 3.0) * 0.55 + fract(uTime * 0.012 + s) * 0.6;
  p.z += cos(uTime * 0.19 + s * 5.0) * 0.3;
  // light only while the mote is inside its shaft (it drifts in and out of the light)
  float cx = aShaft.x - (p.y - uWaterY) * aShaft.y;
  float inside = 1.0 - smoothstep(0.55, 1.0, abs(p.x - cx) / max(aShaft.z, 0.2));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.55 + 0.45 * sin(uTime * (1.3 + fract(s * 7.0) * 2.0) + aMote.w);
  float d = -mv.z;
  vA = aMote.y * tw * inside * smoothstep(18.0, 24.0, d) * (1.0 - smoothstep(60.0, 90.0, d));
  gl_PointSize = uPx * aMote.z * 90.0 / d;
}`;
const moteFrag = /* glsl */`
uniform vec3 uColor;
varying float vA;
void main() {
  if (vA < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.0, r);
  a = a * a * vA;
  gl_FragColor = vec4(uColor * a * 1.5, 1.0);
}`;

/**
 * @param {object} o
 * @param {number} o.xMin @param {number} o.xMax   level span to cover
 * @param {number} [o.waterY=-3.2]
 * @param {number} [o.topY=24]                      canopy gap height (ray origins)
 * @param {'low'|'med'|'high'} [o.tier]
 * @param {number} [o.seed=7]
 * @param {Array<{x:number,z:number,w?:number,i?:number}>} [o.gaps]  canopy clearings (from the layer artist)
 * @param {Array<{x:number,z:number,w?:number,y?:number}>} [o.landmarks]  things a broad far shaft should light (temples)
 * @param {number} [o.pixelRatio=1]
 * @returns {{group:THREE.Group, shafts:object[], pools:Array<{x:number,z:number,w:number,i:number}>, rays:THREE.Mesh,
 *            motes:THREE.Points|null, setPixelRatio(pr:number):void, dispose():void}}
 */
export function createGodRays(o) {
  const tier = o.tier ?? 'high';
  const waterY = o.waterY ?? -3.2, topY = o.topY ?? 24;
  const r = rng(o.seed ?? 7);
  const shafts = [];
  const tilt = () => 0.33 + r() * 0.2;                  // leaning right as they fall (sun upper-left), never parallel
  const SCREEN = 30;                                       // ≈ one screen of level x
  // Hero shafts stand just behind the mid colonnade (its trunks silhouette against the light) and land on water
  // that is actually visible over the gameplay strip at game framing (z ≲ -34); the x comes from the ceiling gap.
  const HERO_Z = o.heroZ ?? -37;
  const gaps = (o.gaps ?? []).slice().sort((a, b) => a.x - b.x);
  // hero shafts: per screen-wide window pick the widest gap (plus a second one if it is far enough away)
  const heroX = [];
  for (let x0 = o.xMin; x0 < o.xMax; x0 += SCREEN) {
    const inWin = gaps.filter((g) => g.x >= x0 && g.x < x0 + SCREEN).sort((a, b) => (b.w ?? 3) - (a.w ?? 3));
    if (inWin.length) {
      const g = inWin[0];
      shafts.push({ x: g.x, z: HERO_Z - r() * 4, w: Math.min(3.6, Math.max(2.2, (g.w ?? 3) * 0.7)), tilt: tilt(), inten: g.i ?? 1, seed: r(), hero: true });
      heroX.push(g.x);
      const g2 = inWin.find((q) => Math.abs(q.x - g.x) > SCREEN * 0.45);
      if (g2 && r() < 0.35) { shafts.push({ x: g2.x, z: HERO_Z - 2 - r() * 4, w: Math.min(2.8, Math.max(1.8, (g2.w ?? 3) * 0.5)), tilt: tilt(), inten: 0.6, seed: r(), hero: true }); heroX.push(g2.x); }
    } else {
      // no clearing in this screen: a hero shaft anyway, slipping between the mid and near planes
      const x = x0 + SCREEN * (0.3 + r() * 0.4);
      shafts.push({ x, z: HERO_Z - r() * 4, w: 2.4 + r() * 1.2, tilt: tilt(), inten: 0.8, seed: r(), hero: true });
      heroX.push(x);
    }
  }
  // ambient shafts (dim, no motes) keep a minimum density between hero shafts
  for (let x = o.xMin - 10; x < o.xMax + 10; x += 14 + r() * 10) {
    if (heroX.some((h) => Math.abs(h - x) < 9)) continue;
    // behind the MIDLOW islands (z -15..-31): an additive shaft in front of them bleached the islet at x165 into a
    // milky cut-out (critic r4)
    shafts.push({ x, z: -33 - r() * 10, w: 0.8 + r() * 1.4, tilt: tilt(), inten: 0.12 + r() * 0.14, seed: r(), hero: false });
  }
  // far, broad shafts: behind the colonnade, and one on every landmark (temple)
  // (critic r3 #7: a far shaft passing BEHIND a waterfall cliff got a crisp, ruled left edge from the cliff
  //  silhouette — far shafts now keep clear of every cliff's x-span, o.avoid = [{x0, x1}])
  const avoid = o.avoid ?? [];
  if (tier !== 'low') for (let x = o.xMin - 20; x < o.xMax + 20; x += 40 + r() * 24) {
    const w = 3 + r() * 3, t = tilt(), z = -46 - r() * 20, inten = 0.16 + r() * 0.12, seed = r();
    const x1 = x + (topY - waterY) * Math.tan(t) + w * 1.5;
    if (avoid.some((a) => x1 > a.x0 && x - w < a.x1)) continue;
    shafts.push({ x, z, w, tilt: t, inten, seed, hero: false });
  }
  for (const L of o.landmarks ?? []) {
    const t = tilt(), top = topY + 14;
    // aim so the shaft's foot lands on the landmark's upper part
    const yHit = L.y ?? waterY + 12;
    shafts.push({ x: L.x - (top - yHit) * Math.tan(t), z: L.z + 4, w: L.w ?? 12, tilt: t, inten: 0.9, seed: r(), hero: true, far: true, top, bottom: yHit - 6 });
  }

  // --- merged ray geometry (tapered quads)
  const pos = [], uv = [], ray = [], idx = [];
  const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const pools = [];
  for (const s of shafts) {
    const top = s.top ?? topY + (r() - 0.5) * 4;
    const bottom = s.bottom ?? waterY - 0.2;
    const L = (top - bottom) / Math.cos(s.tilt);
    const wt = s.w * 0.45, wb = s.w * (s.far ? 1.5 : 2.1);    // widen toward the floor (critic r3 #7)
    const base = pos.length / 3;
    const corners = [[-wt / 2, 0, 0, 1], [wt / 2, 0, 1, 1], [-wb / 2, -L, 0, 0], [wb / 2, -L, 1, 0]];
    for (const [cx, cy, u, v] of corners) {
      const [rx, ry] = rot(cx, cy, s.tilt);
      pos.push(s.x + rx, top + ry, s.z);
      uv.push(u, v);
      ray.push(s.seed * 10, s.inten, s.far ? 2 : s.hero ? 1 : 0);
    }
    idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    s.top = top; s.L = L;
    // rot(0, -L) = (L sin t, -L cos t): the axis leans toward +x as it falls
    s.landX = s.x + (top - waterY) * Math.tan(s.tilt);
    s.wAt = (y) => (wt + (wb - wt) * ((top - y) / (top - bottom))) / 2;   // half width at height y
    if (s.hero && !s.far) pools.push({ x: s.landX, z: s.z, w: s.wAt(waterY), i: s.inten });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aRay', new THREE.Float32BufferAttribute(ray, 3));
  g.setIndex(idx);
  const rayMat = new THREE.ShaderMaterial({
    name: 'JungleRays', vertexShader: rayVert, fragmentShader: rayFrag,
    uniforms: {
      uTime: sharedUniforms.uTime, uWaterY: { value: waterY }, uGain: { value: tier === 'low' ? 0.36 : 0.42 },
      uColor: { value: new THREE.Color(ENV.ray) }, uHot: { value: new THREE.Color(0xffd27a) },
    },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  const rays = new THREE.Mesh(g, rayMat);
  rays.name = 'env-rays';
  rays.renderOrder = 6;
  rays.frustumCulled = false;
  const group = new THREE.Group();
  group.add(rays);

  // --- motes: only inside the (near) hero shafts
  let motes = null;
  const perShaft = tier === 'high' ? 110 : tier === 'med' ? 60 : 0;
  if (perShaft) {
    const mp = [], ma = [], ms = [];
    for (const s of shafts) {
      if (!s.hero || s.far) continue;
      for (let i = 0; i < perShaft * s.inten; i++) {
        const along = 0.2 + Math.pow(r(), 0.7) * 0.78;
        const across = (r() - 0.5) * 2 * Math.pow(r(), 0.5);
        const [rx, ry] = rot(0, -along * s.L, s.tilt);
        const y = s.top + ry;
        if (y < waterY + 0.3) continue;
        mp.push(s.x + rx + across * s.wAt(y) * 0.8, y, s.z + (r() - 0.5) * 2.0);
        ma.push(r() * 100, (1 - Math.abs(across) * 0.6) * s.inten, 0.5 + r() * 0.9, r() * 6.28);
        ms.push(s.landX, Math.tan(s.tilt), s.wAt(y));
      }
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.Float32BufferAttribute(mp, 3));
    mg.setAttribute('aMote', new THREE.Float32BufferAttribute(ma, 4));
    mg.setAttribute('aShaft', new THREE.Float32BufferAttribute(ms, 3));
    const mm = new THREE.ShaderMaterial({
      name: 'JungleMotes', vertexShader: moteVert, fragmentShader: moteFrag,
      uniforms: { uTime: sharedUniforms.uTime, uPx: { value: o.pixelRatio ?? 1 }, uWaterY: { value: waterY }, uColor: { value: new THREE.Color(ENV.mote) } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    motes = new THREE.Points(mg, mm);
    motes.name = 'env-motes';
    motes.frustumCulled = false;
    motes.renderOrder = 7;
    group.add(motes);
  }
  return {
    group, shafts, rays, motes, pools,
    setPixelRatio(pr) { if (motes) motes.material.uniforms.uPx.value = pr; },
    dispose() { g.dispose(); rayMat.dispose(); if (motes) { motes.geometry.dispose(); motes.material.dispose(); } },
  };
}
