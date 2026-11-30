// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/fx/fx.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Juice particles: ONE instanced draw call for every effect (dust, sparkles, leaves, rings, streaks, flames,
// confetti, droplets, flashes), plus DOM score popups and HUD-directed coin flights.
//
//  • Struct-of-arrays pool (typed arrays, swap-remove): spawning and simulating allocate nothing.
//  • Premultiplied blending (src ONE, dst ONE_MINUS_SRC_ALPHA): each particle picks its own mix between
//    normal alpha blending and additive glow (`add` 0..1) inside the same draw call.
//  • Simulation runs in sim time (step, called from Game.step → freezes during hit-stop, slows in slow-mo);
//    rendering uploads only the live range of the instance buffers.
//  • onStep / onFrame hook lists let src/fx/juice.js run continuous emitters without touching game.js.
import * as THREE from 'three';
import { PALETTE } from '../art/palette.js';
// (trimmed: no i18n; the portfolio shows no score popups)
const tr = () => '';
const num = (n) => String(n);

const MAX = 900;
const WALL_FX_Z = 1.55;   // wall dust sits just in front of the terrain's front face (levelBuilder Z_FRONT = 1.4)
export const SHAPE = { PUFF: 0, STAR: 1, LEAF: 2, RING: 3, STREAK: 4, FLAME: 5, CONFETTI: 6, DROP: 7, FLASH: 8 };
const TAU = Math.PI * 2;
const MIST = [0xe4f2ea, 0xcfe6dc, 0xf4f8f0];   // fall doom: the canopy mist (pale jade-white, LEVEL_1_2 §11)
const rnd = Math.random;
const _c = new THREE.Color();
const colorCache = new Map();
function lin(hex) {
  let v = colorCache.get(hex);
  if (!v) { _c.set(hex); v = new Float32Array([_c.r, _c.g, _c.b]); colorCache.set(hex, v); }
  return v;
}

export class FX {
  constructor() {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.aPos = new Float32Array(MAX * 3); this.aCol = new Float32Array(MAX * 3);
    this.aMisc = new Float32Array(MAX * 4); // size, alpha, rot, shape
    this.aExt = new Float32Array(MAX * 4);  // aspect, add, age01, seed
    const dyn = (arr, n) => new THREE.InstancedBufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iPos', dyn(this.aPos, 3)); g.setAttribute('iCol', dyn(this.aCol, 3));
    g.setAttribute('iMisc', dyn(this.aMisc, 4)); g.setAttribute('iExt', dyn(this.aExt, 4));
    g.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */`
        attribute vec3 iPos; attribute vec3 iCol; attribute vec4 iMisc; attribute vec4 iExt;
        varying vec3 vCol; varying vec2 vUv; varying float vA; varying float vShape; varying vec3 vExt;
        void main(){
          vCol = iCol; vA = iMisc.y; vShape = iMisc.w; vUv = position.xy + 0.5; vExt = iExt.yzw;
          float c = cos(iMisc.z), s = sin(iMisc.z);
          vec2 q = mat2(c, s, -s, c) * (position.xy * vec2(iMisc.x, iMisc.x * iExt.x));
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
          mv.xy += q;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vCol; varying vec2 vUv; varying float vA; varying float vShape; varying vec3 vExt;
        void main(){
          vec2 d = vUv - 0.5; float r = length(d); float a = 0.0; vec3 col = vCol; float u = vExt.y;
          if (vShape < 0.5) {            // soft toon puff
            a = smoothstep(0.5, 0.36, r);
            float shade = smoothstep(0.1, -0.35, d.y + d.x * 0.3);
            col = mix(vCol, vCol * 0.72, shade);
          } else if (vShape < 1.5) {     // 4-point sparkle star
            float s = max(0.0, 1.0 - (abs(d.x) * 7.0 + abs(d.y) * 1.1)) + max(0.0, 1.0 - (abs(d.y) * 7.0 + abs(d.x) * 1.1));
            float core = smoothstep(0.2, 0.0, r);
            a = clamp(s + core, 0.0, 1.0); col = mix(vCol, vec3(1.0), core);
          } else if (vShape < 2.5) {     // leaf with a mid-rib
            vec2 p = d * vec2(2.2, 1.0); a = smoothstep(0.5, 0.42, length(p));
            col = vCol * (0.8 + 0.4 * (d.y + 0.5)) * (1.0 - 0.25 * smoothstep(0.03, 0.0, abs(d.x)));
          } else if (vShape < 3.5) {     // shockwave ring (thins out as it expands)
            float w = mix(0.1, 0.02, u);
            a = smoothstep(w, 0.0, abs(r - (0.47 - w))) ;
            col = mix(vCol, vec3(1.0), 0.35 * (1.0 - u));
          } else if (vShape < 4.5) {     // streak / spark line (quad stretched along X = velocity)
            a = (1.0 - smoothstep(0.0, 0.5, abs(d.x))) * smoothstep(0.5, 0.12, abs(d.y));
            col = mix(vCol, vec3(1.0), smoothstep(0.3, 0.0, abs(d.y)) * 0.7);
          } else if (vShape < 5.5) {     // flame teardrop: white-hot core → colour → red tip
            vec2 p = vec2(d.x * (1.6 + d.y * 1.4), d.y);
            float body = smoothstep(0.42, 0.18, length(p + vec2(0.0, 0.08)));
            a = body;
            float heat = smoothstep(0.22, 0.02, length(p + vec2(0.0, 0.16))) * (1.0 - u);
            col = mix(vCol, vec3(1.0, 0.93, 0.62), heat) * mix(1.0, 0.55, u);
            col = mix(col, vec3(0.85, 0.18, 0.05), smoothstep(0.35, 1.0, u) * 0.6);
          } else if (vShape < 6.5) {     // confetti card
            a = step(abs(d.x), 0.45) * step(abs(d.y), 0.45);
            col = vCol * (0.75 + 0.5 * vExt.z);
          } else if (vShape < 7.5) {     // water droplet with highlight
            a = smoothstep(0.5, 0.4, r);
            col = mix(vCol, vec3(1.0), smoothstep(0.16, 0.0, length(d - vec2(-0.12, 0.14))));
          } else {                       // soft glow flash
            a = pow(smoothstep(0.5, 0.0, r), 1.6);
          }
          a *= vA;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vExt.x));
        }`,
      transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
    this.geo = g;
    // particle state (SoA)
    const F = () => new Float32Array(MAX);
    this.n = 0;
    this.x = F(); this.y = F(); this.z = F(); this.vx = F(); this.vy = F(); this.vz = F();
    this.grav = F(); this.drag = F(); this.s0 = F(); this.s1 = F(); this.rot = F(); this.vr = F();
    this.life = F(); this.age = F(); this.cr = F(); this.cg = F(); this.cb = F(); this.shape = F();
    this.aspect = F(); this.add = F(); this.flut = F(); this.seed = F(); this.align = F();
    this.fields = [this.x, this.y, this.z, this.vx, this.vy, this.vz, this.grav, this.drag, this.s0, this.s1, this.rot, this.vr, this.life, this.age, this.cr, this.cg, this.cb, this.shape, this.aspect, this.add, this.flut, this.seed, this.align];
    this.density = 1;
    this.onStep = []; this.onFrame = [];
    // DOM layers
    this.popups = [];
    this.layer = null;   // (trimmed: DOM popups and coin flights are off in the portfolio)
    this.flyPool = []; this.flies = [];
    this._v = new THREE.Vector3();
  }

  attach(game) {
    this.game = game;
    game.scene.add(this.mesh);
    if (game.R?.tierName === 'low') this.density = 0.6;
    const ev = game.events;
    ev.on('score', (p) => { if (p.popup !== false) this.popup(p.x, p.y, p.amount); });
    ev.on('gem', (p) => this.popup(p.x, p.y + 0.6, tr('pop.idol'), 'idol'));
    ev.on('powerup', (p) => this.popup(p.x, p.y + 1.2, tr('pop.charm'), 'power'));
  }

  // ------------------------------------------------------------------ core pool
  /** Spawn one particle; returns its index (-1 when the pool is full). Tweak extra fields via the arrays. */
  emit(shape, x, y, z, vx, vy, life, s0, s1, color) {
    if (this.n >= MAX) return -1;
    const i = this.n++, c = lin(color);
    this.x[i] = x; this.y[i] = y; this.z[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = 0;
    this.grav[i] = 0; this.drag[i] = 2; this.s0[i] = s0; this.s1[i] = s1; this.rot[i] = 0; this.vr[i] = 0;
    this.life[i] = life; this.age[i] = 0; this.cr[i] = c[0]; this.cg[i] = c[1]; this.cb[i] = c[2]; this.shape[i] = shape;
    this.aspect[i] = 1; this.add[i] = 0; this.flut[i] = 0; this.seed[i] = rnd() * TAU; this.align[i] = 0;
    return i;
  }
  kill(i) {
    const j = --this.n;
    if (i === j) return;
    const f = this.fields; for (let k = 0; k < f.length; k++) f[k][i] = f[k][j];
  }
  count(k) { return Math.max(1, Math.round(k * this.density)); }

  // ------------------------------------------------------------------ effect vocabulary
  /** Legacy puff spray (kept for callers of the old API). color / size are optional (crumbling slabs: stone dust). */
  dust(x, y, n = 6, color = PALETTE.dust ?? 0xf2e6c8, size = 1) {
    for (let k = this.count(n); k-- > 0;) {
      const a = (rnd() - 0.5) * Math.PI, i = this.emit(SHAPE.PUFF, x + (rnd() - 0.5) * 0.4, y + 0.1, 0.2 + rnd() * 0.4, Math.sin(a) * (2 + rnd() * 2.5), 0.8 + rnd() * 1.6, 0.35 + rnd() * 0.3, (0.35 + rnd() * 0.25) * size, 0.05, color);
      if (i >= 0) { this.drag[i] = 5; this.grav[i] = -1.5; }
    }
  }
  /** Landing: two low puff fans skidding outwards along the ground, scaled by impact (0..1). */
  landDust(x, y, impact) {
    const n = this.count(4 + impact * 10);
    for (let k = 0; k < n; k++) {
      const side = k % 2 ? 1 : -1, sp = (3 + impact * 7) * (0.5 + rnd() * 0.7);
      const i = this.emit(SHAPE.PUFF, x + side * (0.2 + rnd() * 0.2), y + 0.08, 0.15 + rnd() * 0.5, side * sp, 0.4 + rnd() * (1 + impact * 2), 0.35 + rnd() * 0.3 + impact * 0.2, (0.28 + rnd() * 0.2) * (0.8 + impact * 0.8), 0.06, 0xf1e3c2);
      if (i >= 0) { this.drag[i] = 6; this.grav[i] = -1.2; this.rot[i] = rnd() * TAU; }
    }
    if (impact > 0.55) {
      this.ground(x, y + 0.05, 0.4, 2.4 + impact * 1.5, 0xfff1d0, 0.35);
      for (let k = this.count(4 + impact * 4); k-- > 0;) { // pebbles
        const i = this.emit(SHAPE.DROP, x + (rnd() - 0.5) * 0.6, y + 0.1, 0.4, (rnd() - 0.5) * 6, 3 + rnd() * 4, 0.5 + rnd() * 0.3, 0.12, 0.08, PALETTE.stoneMid ?? 0x9a8a70);
        if (i >= 0) { this.grav[i] = 24; this.drag[i] = 1; }
      }
    }
  }
  /** Jump take-off: a small cone of puffs + optional ring. */
  jumpDust(x, y, kind) {
    const n = this.count(kind === 'spring' ? 3 : 5);
    for (let k = 0; k < n; k++) {
      const side = k % 2 ? 1 : -1;
      const i = this.emit(SHAPE.PUFF, x + side * 0.15, y + 0.05, 0.3 + rnd() * 0.3, side * (1.5 + rnd() * 2), -0.2 + rnd() * 0.6, 0.3 + rnd() * 0.2, 0.3 + rnd() * 0.15, 0.05, 0xf1e3c2);
      if (i >= 0) this.drag[i] = 6;
    }
    if (kind === 'spring') this.ground(x, y + 0.2, 0.5, 2.6, PALETTE.flowerRed ?? 0xe0502a, 0.3, 0.6);
  }
  /** Wall kick: puffs blown off the wall + grit streaks. dir = wall side (+1 right). */
  wallKick(x, y, dir) {
    const wx = x + dir * 0.35;
    for (let k = this.count(5); k-- > 0;) {
      const i = this.emit(SHAPE.PUFF, wx, y + 0.4 + rnd() * 0.8, WALL_FX_Z, -dir * (1.5 + rnd() * 2.5), (rnd() - 0.3) * 2, 0.35 + rnd() * 0.2, 0.3 + rnd() * 0.15, 0.05, 0xeadbb8);
      if (i >= 0) this.drag[i] = 5;
    }
    this.streaks(wx, y + 0.8, 4, 0xfff0c0, -dir, 0.6, 7);
  }
  /** Continuous: run-dust trail puff behind the feet. */
  runPuff(x, y, dir, strength = 1) {
    const i = this.emit(SHAPE.PUFF, x - dir * 0.25, y + 0.08, 0.2 + rnd() * 0.4, -dir * (0.6 + rnd() * 1.2) * strength, 0.5 + rnd() * 0.9, 0.35 + rnd() * 0.25, (0.18 + rnd() * 0.16) * (0.7 + strength * 0.5), 0.36 * strength, 0xefe0bf);
    if (i >= 0) { this.drag[i] = 4; this.grav[i] = -0.8; this.rot[i] = rnd() * TAU; }
  }
  /** Continuous: skid smoke billowing ahead of the feet. */
  skidSmoke(x, y, dir) {
    const i = this.emit(SHAPE.PUFF, x + dir * 0.3, y + 0.06, 0.2 + rnd() * 0.5, dir * (1 + rnd() * 2), 0.6 + rnd() * 1.2, 0.45 + rnd() * 0.25, 0.22 + rnd() * 0.12, 0.5, 0xe5dccb);
    if (i >= 0) { this.drag[i] = 3.5; this.grav[i] = -1.5; this.rot[i] = rnd() * TAU; }
    if (rnd() < 0.35) this.streaks(x + dir * 0.2, y + 0.05, 1, 0xfff2c8, -dir, 0.25, 6);
  }
  /** Continuous: wall-slide dust + sparks where the boots grind the stone. */
  wallSlide(x, y, dir, t) {
    // QA: the old 0.16-tile cream puffs vanished against the limestone. Bigger, warmer grit clouds at the boots and at
    // the hand pressed on the wall, drifting out of the wall and up. z = WALL_FX_Z: in front of the masonry's front face
    // (levelBuilder Z_FRONT 1.4), which otherwise hides anything at the wall seam from the perspective camera
    const wx = x + dir * 0.33, wy = y + 0.25;
    const i = this.emit(SHAPE.PUFF, wx, wy + rnd() * 0.15, WALL_FX_Z, -dir * (0.6 + rnd() * 1.0), 0.5 + rnd() * 0.9, 0.45 + rnd() * 0.25, 0.26 + rnd() * 0.14, 0.55, rnd() < 0.5 ? 0xc9ae80 : 0xe2cfa4);
    if (i >= 0) { this.drag[i] = 4; this.grav[i] = -0.6; this.rot[i] = rnd() * TAU; }
    if (rnd() < 0.45) {
      const k = this.emit(SHAPE.PUFF, wx, y + 1.0 + rnd() * 0.2, WALL_FX_Z, -dir * (0.4 + rnd() * 0.6), 0.3 + rnd() * 0.5, 0.35 + rnd() * 0.2, 0.18 + rnd() * 0.1, 0.36, 0xd6c197);
      if (k >= 0) { this.drag[k] = 4; this.grav[k] = -0.4; this.rot[k] = rnd() * TAU; }
    }
    if (rnd() < 0.5) {
      const j = this.emit(SHAPE.STREAK, wx, wy + 0.1, WALL_FX_Z, -dir * (1 + rnd() * 2), 1.5 + rnd() * 2.5, 0.18 + rnd() * 0.12, 0.2, 0.08, rnd() < 0.5 ? 0xffe28a : 0xffb347);
      if (j >= 0) { this.grav[j] = 14; this.drag[j] = 2; this.align[j] = 1; this.aspect[j] = 0.22; this.add[j] = 0.9; }
    }
    void t;
  }
  sparkle(x, y, n = 8, color = PALETTE.goldLight, speed = 1) {
    for (let k = 0, m = this.count(n); k < m; k++) {
      const a = (k / m) * TAU + rnd() * 0.4, sp = (3 + rnd() * 3) * speed;
      const i = this.emit(SHAPE.STAR, x, y, 0.5, Math.cos(a) * sp, Math.sin(a) * sp, 0.45 + rnd() * 0.25, 0.45, 0, color);
      if (i >= 0) { this.drag[i] = 4; this.rot[i] = rnd(); this.vr[i] = 6; this.add[i] = 0.6; }
    }
  }
  /** Radial additive spark lines (velocity aligned). dir≠0 biases them to one side. */
  streaks(x, y, n, color, dir = 0, len = 0.5, speed = 9) {
    for (let k = 0, m = this.count(n); k < m; k++) {
      let a = rnd() * TAU; if (dir) a = (dir > 0 ? 0 : Math.PI) + (rnd() - 0.5) * 1.6;
      const sp = speed * (0.6 + rnd() * 0.6);
      const i = this.emit(SHAPE.STREAK, x, y, 0.55, Math.cos(a) * sp, Math.sin(a) * sp, 0.18 + rnd() * 0.14, len, len * 0.3, color);
      if (i >= 0) { this.drag[i] = 6; this.align[i] = 1; this.aspect[i] = 0.16; this.add[i] = 0.85; this.grav[i] = 6; }
    }
  }
  /** Camera-facing shockwave ring. */
  ring(x, y, s0, s1, color, life = 0.35, add = 0.7) {
    const i = this.emit(SHAPE.RING, x, y, 0.6, 0, 0, life, s0, s1, color);
    if (i >= 0) this.add[i] = add;
    return i;
  }
  /** Flattened ring lying on the ground (ripples, landings, splashes). */
  ground(x, y, s0, s1, color, life = 0.35, add = 0.3) {
    const i = this.ring(x, y, s0, s1, color, life, add);
    if (i >= 0) this.aspect[i] = 0.28;
  }
  flash(x, y, size, color, life = 0.16) {
    const i = this.emit(SHAPE.FLASH, x, y, 0.7, 0, 0, life, size, size * 1.3, color);
    if (i >= 0) this.add[i] = 1;
  }
  /** Stomp: star-burst + ring + streaks + flash; bigger with combo. */
  stompBurst(x, y, combo = 1, colors) {
    const c = Math.min(6, combo);
    this.flash(x, y, 1.4 + c * 0.2, 0xfff4c0, 0.12);
    this.ring(x, y, 0.4, 2.4 + c * 0.35, 0xfff0b0, 0.3, 0.8);
    this.sparkle(x, y, 5 + c, 0xffe07a, 0.9);
    this.streaks(x, y, 6 + c, 0xffffff, 0, 0.55, 10);
    for (let k = this.count(6); k-- > 0;) {
      const a = rnd() * TAU, sp = 3 + rnd() * 4;
      const i = this.emit(SHAPE.LEAF, x, y, 0.4, Math.cos(a) * sp, Math.sin(a) * sp + 2, 0.55 + rnd() * 0.3, 0.3, 0.1, colors ? colors[k % colors.length] : (k % 2 ? PALETTE.grassTip : PALETTE.leafTeal));
      if (i >= 0) { this.drag[i] = 3; this.grav[i] = 12; this.rot[i] = rnd() * 6; this.vr[i] = 10; }
    }
  }
  /** Legacy burst (enemy defeat etc.). */
  burst(x, y, n = 10, colors) {
    for (let k = this.count(n); k-- > 0;) {
      const a = rnd() * TAU, sp = 3 + rnd() * 4;
      const i = this.emit(SHAPE.LEAF, x, y, 0.4, Math.cos(a) * sp, Math.sin(a) * sp + 2, 0.5 + rnd() * 0.3, 0.3, 0.05, colors ? colors[k % colors.length] : (k % 2 ? PALETTE.grassTip : PALETTE.leafTeal));
      if (i >= 0) { this.drag[i] = 3; this.grav[i] = 12; this.rot[i] = rnd() * 6; this.vr[i] = 10; }
    }
    this.flash(x, y, 1.6, 0xffffff, 0.16);
  }
  /** Stone chips (guardian hits, block bumps). */
  chips(x, y, n, color = PALETTE.stoneMid ?? 0x9a8a70, up = 5) {
    for (let k = this.count(n); k-- > 0;) {
      const i = this.emit(SHAPE.CONFETTI, x + (rnd() - 0.5) * 0.6, y, 0.45, (rnd() - 0.5) * 5, up * (0.5 + rnd() * 0.7), 0.5 + rnd() * 0.3, 0.14 + rnd() * 0.08, 0.1, color);
      if (i >= 0) { this.grav[i] = 26; this.drag[i] = 1; this.rot[i] = rnd() * TAU; this.vr[i] = (rnd() - 0.5) * 20; }
    }
  }
  /** Dust drawn INWARD onto a point (a crumbling slab's reform): n puffs start on a ring and converge. */
  implode(x, y, n = 6, color = 0xcdb89a, r = 0.9, life = 0.35) {
    for (let k = this.count(n); k-- > 0;) {
      const a = (k / n) * TAU + rnd() * 0.5, sx = Math.cos(a) * r, sy = Math.sin(a) * r * 0.6;
      const i = this.emit(SHAPE.PUFF, x + sx, y + sy, 0.5, -sx / life, -sy / life, life, 0.3, 0.12, color);
      if (i >= 0) { this.drag[i] = 0; this.add[i] = 0.15; }
    }
  }
  /** Leaves shaken loose from the canopy: slow, fluttering fall. */
  leaves(x, y, n, spread = 0.8) {
    const cols = [PALETTE.grassTip ?? 0x9ccc3a, PALETTE.leafTeal ?? 0x2f8f6a, PALETTE.grassMid ?? 0x5aa83a, PALETTE.flowerOrange ?? 0xf08a24];
    for (let k = this.count(n); k-- > 0;) {
      const i = this.emit(SHAPE.LEAF, x + (rnd() - 0.5) * spread, y + rnd() * 0.3, 0.3 + rnd() * 0.5, (rnd() - 0.5) * 2.2, 1.5 + rnd() * 2.5, 1.2 + rnd() * 0.9, 0.26 + rnd() * 0.12, 0.2, cols[k % (rnd() < 0.15 ? 4 : 3)]);
      if (i >= 0) { this.grav[i] = 5; this.drag[i] = 2.5; this.flut[i] = 1.6 + rnd() * 1.4; this.rot[i] = rnd() * TAU; this.vr[i] = (rnd() - 0.5) * 6; }
    }
  }
  /** One flame tongue (checkpoint brazier / power aura embers). */
  flame(x, y, size = 0.5, color = 0xff8a1c) {
    const i = this.emit(SHAPE.FLAME, x + (rnd() - 0.5) * size * 0.35, y, 0.25, (rnd() - 0.5) * 0.4, 1.2 + rnd() * 1.2, 0.35 + rnd() * 0.25, size * (0.85 + rnd() * 0.4), size * 0.3, rnd() < 0.3 ? 0xff5a14 : color);
    if (i >= 0) { this.drag[i] = 1.5; this.grav[i] = -1.5; this.add[i] = 0.45; this.flut[i] = 0.5; this.aspect[i] = 1.4; }
  }
  ember(x, y, color = 0xffc040) {
    const i = this.emit(SHAPE.FLASH, x, y, 0.5, (rnd() - 0.5) * 0.8, 1 + rnd() * 1.6, 0.5 + rnd() * 0.4, 0.2 + rnd() * 0.12, 0.02, color);
    if (i >= 0) { this.drag[i] = 1.5; this.add[i] = 1; this.flut[i] = 0.8; }
  }
  /** Goal celebration: confetti cards + leaves fountain. */
  confetti(x, y, n, spread = 1) {
    const cols = [PALETTE.heroScarf ?? 0xd8322c, PALETTE.gold ?? 0xf2b134, PALETTE.jade ?? 0x2fbf8f, PALETTE.flowerOrange ?? 0xf08a24, PALETTE.flowerMagenta ?? 0xd0408a, 0xfff4d8];
    for (let k = this.count(n); k-- > 0;) {
      const a = Math.PI / 2 + (rnd() - 0.5) * 1.8 * spread, sp = 7 + rnd() * 8;
      const i = this.emit(SHAPE.CONFETTI, x, y, 0.3 + rnd() * 0.8, Math.cos(a) * sp, Math.sin(a) * sp, 2 + rnd() * 1.4, 0.2 + rnd() * 0.08, 0.16, cols[k % cols.length]);
      if (i >= 0) { this.grav[i] = 9; this.drag[i] = 2.2; this.flut[i] = 1.2 + rnd(); this.rot[i] = rnd() * TAU; this.vr[i] = (rnd() - 0.5) * 14; this.aspect[i] = 0.6; }
    }
  }
  /** Water splash: droplet crown + ground ripples. plume > 0 adds a tall column (pits: the surface sits below
   *  the camera's framing, so the spray has to rise into view). */
  splash(x, y, strength = 1, plume = 0) {
    const cols = [PALETTE.waterShallow ?? 0x7fe0d0, 0xeafffb, PALETTE.waterMid ?? 0x2fb0a8];
    for (let k = this.count(18 * strength + plume * 16); k-- > 0;) {
      const tall = k < plume * 16;
      const a = Math.PI / 2 + (rnd() - 0.5) * (tall ? 0.5 : 1.5), sp = tall ? 11 + rnd() * 7 : (5 + rnd() * 7) * strength;
      const i = this.emit(SHAPE.DROP, x + (rnd() - 0.5) * 0.5, y, 0.4 + rnd() * 0.4, Math.cos(a) * sp, Math.sin(a) * sp, 0.6 + rnd() * 0.4, 0.14 + rnd() * 0.12, 0.08, cols[k % 3]);
      if (i >= 0) { this.grav[i] = 26; this.drag[i] = 0.8; this.add[i] = 0.25; }
    }
    this.ground(x, y + 0.05, 0.5, 3.4 * strength, 0xdffff8, 0.55, 0.4);
    this.ground(x, y + 0.05, 0.3, 2.0 * strength, 0xdffff8, 0.75, 0.4);
    for (let k = this.count(5 + plume * 6); k-- > 0;) {
      const up = k < plume * 6 ? 6 + rnd() * 8 : 1 + rnd() * 2;
      const i = this.emit(SHAPE.PUFF, x + (rnd() - 0.5) * 0.8, y + 0.2, 0.5, (rnd() - 0.5) * 2, up, 0.6 + rnd() * 0.3, 0.4, 0.9, 0xeafffb);
      if (i >= 0) { this.drag[i] = 2.2; this.grav[i] = 3; this.add[i] = 0.2; }
    }
  }

  /** Fall doom (def.fallDoom): the canopy mist opens under a falling hero — a pale ring of puffs at the moment the fall
   *  is certain (no splash: the mist is never a surface). mistPuff() then closes it over her through the 0.3 s fade. */
  mistSwallow(x, y, vx = 0, vy = -8) {
    for (let k = this.count(10); k-- > 0;) {
      const a = (k / 10) * TAU + rnd() * 0.4, r = 0.4 + rnd() * 0.4;
      const i = this.emit(SHAPE.PUFF, x + Math.cos(a) * r, y + 0.5 + Math.sin(a) * r * 0.8, 0.6 + rnd() * 0.5, vx * 0.9 + Math.cos(a) * 1.2, vy * 0.9 + Math.sin(a) * 1.2, 0.5 + rnd() * 0.2, 0.4 + rnd() * 0.2, 1.3 + rnd() * 0.5, MIST[k % 3]);
      if (i >= 0) { this.drag[i] = 1.2; this.rot[i] = rnd() * TAU; this.add[i] = 0.1; }
    }
  }
  /** One puff of the doom mist, riding down with the hero (k = 0..1 through the fade: the puffs grow and thicken). */
  mistPuff(x, y, vx, vy, k) {
    const i = this.emit(SHAPE.PUFF, x + (rnd() - 0.5) * 0.9, y + 0.2 + rnd() * 1.4, 0.7 + rnd() * 0.4, vx * 0.95, vy * 0.95 + (rnd() - 0.3) * 1.5, 0.35 + rnd() * 0.15, 0.5 + k * 0.4, 1.1 + k * 0.9, MIST[Math.floor(rnd() * 3)]);
    if (i >= 0) { this.drag[i] = 0.6; this.grav[i] = 0; this.rot[i] = rnd() * TAU; this.add[i] = 0.08; }
  }

  // ------------------------------------------------------------------ DOM: popups + coin flights
  popup(x, y, text, kind = '') {
    if (!this.layer) return;
    const el = document.createElement('div');
    el.className = 'popup ' + kind;
    el.textContent = typeof text === 'number' ? num(text) : text;
    this.layer.appendChild(el);
    // stack instead of overprinting: a popup born next to a young one starts one line higher
    let stack = 0;
    for (const o of this.popups) if (o.t < 0.45 && Math.abs(o.x - x) < 1.3 && Math.abs(o.y + o.stack - (y + stack)) < 0.5) stack = o.y + o.stack - y + 0.55;
    this.popups.push({ el, x, y, t: 0, stack, lift: 0, w: 0, h: 0 });
  }
  /** A coin that flies from the world position to the HUD coin counter (pooled DOM nodes). */
  coinFly(x, y) {
    if (!this.layer || this.flies.length > 10) return;
    let el = this.flyPool.pop();
    if (!el) {
      el = document.createElement('div');
      el.style.cssText = 'position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;'
        + 'background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)';
    }
    this.layer.appendChild(el);
    const tgt = document.querySelector('#coins .ico') || document.getElementById('coins');
    const r = tgt?.getBoundingClientRect?.();
    this.flies.push({ el, x, y, t: 0, tx: r ? r.left + r.width / 2 : 60, ty: r ? r.top + r.height / 2 : 30, sx: 0, sy: 0, init: false });
  }

  // ------------------------------------------------------------------ simulation (sim time)
  step(dt) {
    for (let h = 0; h < this.onStep.length; h++) this.onStep[h](dt);
    let i = 0;
    while (i < this.n) {
      const age = (this.age[i] += dt);
      if (age >= this.life[i]) { this.kill(i); continue; }
      const k = Math.exp(-this.drag[i] * dt);
      this.vx[i] *= k; this.vy[i] = this.vy[i] * k - this.grav[i] * dt;
      let fx = 0;
      if (this.flut[i]) fx = Math.sin(age * 5.5 + this.seed[i]) * this.flut[i];
      this.x[i] += (this.vx[i] + fx) * dt; this.y[i] += this.vy[i] * dt; this.z[i] += this.vz[i] * dt;
      this.rot[i] += this.vr[i] * dt;
      i++;
    }
  }

  // ------------------------------------------------------------------ render (frame time)
  render(alpha, dt, cam) {
    for (let h = 0; h < this.onFrame.length; h++) this.onFrame[h](dt, cam);
    const n = this.n, P = this.aPos, C = this.aCol, M = this.aMisc, E = this.aExt;
    for (let i = 0; i < n; i++) {
      const u = this.age[i] / this.life[i], sh = this.shape[i];
      const i3 = i * 3, i4 = i * 4;
      P[i3] = this.x[i]; P[i3 + 1] = this.y[i]; P[i3 + 2] = this.z[i];
      C[i3] = this.cr[i]; C[i3 + 1] = this.cg[i]; C[i3 + 2] = this.cb[i];
      let size, a, rot = this.rot[i], aspect = this.aspect[i];
      if (sh === SHAPE.RING) { const e = 1 - (1 - u) * (1 - u) * (1 - u); size = this.s0[i] + (this.s1[i] - this.s0[i]) * e; a = Math.pow(1 - u, 1.5); }
      else if (sh === SHAPE.STAR) { size = (this.s0[i] + (this.s1[i] - this.s0[i]) * u) * (Math.sin(Math.min(1, u * 1.4) * Math.PI) + 0.2); a = 1 - u * u * u; }
      else if (sh === SHAPE.FLASH) { size = this.s0[i] + (this.s1[i] - this.s0[i]) * u; a = 1 - u; }
      else if (sh === SHAPE.PUFF) { const g = Math.min(1, u * 5); size = (this.s0[i] + (this.s1[i] - this.s0[i]) * u) * (0.55 + 0.45 * g); a = 1 - u * u; }
      else { size = this.s0[i] + (this.s1[i] - this.s0[i]) * u; a = 1 - u * u * u; }
      if (this.align[i]) {
        const vx = this.vx[i], vy = this.vy[i], sp = Math.sqrt(vx * vx + vy * vy);
        rot = Math.atan2(vy, vx);
        size *= 0.6 + Math.min(1.6, sp * 0.09);
      } else if (sh === SHAPE.CONFETTI && this.flut[i]) {
        aspect = 0.25 + Math.abs(Math.cos(this.age[i] * 9 + this.seed[i])) * 0.75;
      }
      M[i4] = size; M[i4 + 1] = a; M[i4 + 2] = rot; M[i4 + 3] = sh;
      E[i4] = aspect; E[i4 + 1] = this.add[i]; E[i4 + 2] = u; E[i4 + 3] = sh === SHAPE.CONFETTI ? Math.abs(Math.cos(this.age[i] * 9 + this.seed[i])) : this.seed[i];
    }
    this.geo.instanceCount = n;
    const at = this.geo.attributes;
    this.upload(at.iPos, n * 3); this.upload(at.iCol, n * 3); this.upload(at.iMisc, n * 4); this.upload(at.iExt, n * 4);
    this.renderDom(dt, cam);
  }
  upload(attr, count) {
    if (count === 0) return;
    if (attr.clearUpdateRanges) { attr.clearUpdateRanges(); attr.addUpdateRange(0, count); }
    attr.needsUpdate = true;
  }
  renderDom(dt, cam) {
    if (!this.popups.length && !this.flies.length) return;
    const v = this._v, w = innerWidth, h = innerHeight;
    // popups never sit on the hero: one that would overlap her box (plus its own half-size) is lifted above her head
    // (the lift only grows, so it never bobs), and fades a little faster while it is still close to her
    const hero = this.game?.player, gc = this.game?.camera;
    const ppu = gc?.halfH ? h / (2 * gc.halfH) : 40;          // screen pixels per world unit at the play plane
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.t += dt;
      if (p.t > 1) { p.el.remove(); this.popups[i] = this.popups[this.popups.length - 1]; this.popups.pop(); continue; }
      if (hero && !hero.dead && hero.x > -100) {
        if (!p.w) { p.w = (p.el.offsetWidth || 40) / 2 / ppu; p.h = (p.el.offsetHeight || 20) / 2 / ppu; }
        const wy = p.y + p.lift + p.t * 1.6;                    // (the stack offset rides on top of the avoidance lift)
        if (Math.abs(p.x - hero.x) < 0.5 + p.w && wy - p.h < hero.y + 2.0 && wy + p.h + p.stack > hero.y - 0.1) {
          p.lift += hero.y + 2.05 + p.h - wy; p.near = true;
        }
      }
      v.set(p.x, p.y + p.stack + p.lift + p.t * 1.6, 0.5).project(cam);
      const sx = (v.x * 0.5 + 0.5) * w, sy = (-v.y * 0.5 + 0.5) * h;
      const sc = p.t < 0.12 ? 0.6 + (p.t / 0.12) * 0.7 : p.t < 0.22 ? 1.3 - ((p.t - 0.12) / 0.1) * 0.3 : 1;
      p.el.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -50%) scale(${sc})`;
      const fade = p.near ? 0.55 : 0.7;
      p.el.style.opacity = p.t > fade ? String(Math.max(0, 1 - (p.t - fade) / (1 - fade))) : '1';
    }
    for (let i = this.flies.length - 1; i >= 0; i--) {
      const f = this.flies[i];
      if (!f.init) { v.set(f.x, f.y, 0.5).project(cam); f.sx = (v.x * 0.5 + 0.5) * w; f.sy = (-v.y * 0.5 + 0.5) * h; f.init = true; }
      f.t += dt;
      const D = 0.5, u = Math.min(1, f.t / D), e = u * u * (3 - 2 * u);
      // arc: rise first, then home in
      const x = f.sx + (f.tx - f.sx) * e, y = f.sy + (f.ty - f.sy) * e - Math.sin(u * Math.PI) * 60;
      const s = 1 - 0.35 * u;
      f.el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      f.el.style.opacity = u > 0.9 ? String((1 - u) * 10) : '1';
      if (u >= 1) { f.el.remove(); this.flyPool.push(f.el); this.flies[i] = this.flies[this.flies.length - 1]; this.flies.pop(); this.onCoinArrive?.(); }
    }
  }
  clear() {
    this.n = 0; this.geo.instanceCount = 0;
    for (const p of this.popups) p.el.remove(); this.popups = [];
    for (const f of this.flies) f.el.remove(); this.flies = [];
    this.onStep.length = 0; this.onFrame.length = 0;
  }
}
