// Mara test bench (production/mara-bench.html): a small floor scene with a ledge, a tower + liana, a stool + desk +
// laptop and a few landmarks. Buttons play each action (or a whole scripted sequence); the timeline scrubs by
// re-simulating deterministically from t = 0. `window.bench` is the hook the Playwright recorder uses.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createMara, createCameraProp, createLaptopProp, createRope, createSeat, updateSharedUniforms } from './index.js';

const params = new URLSearchParams(location.search);
const W = () => innerWidth, H = () => innerHeight;
const FIXED = 1 / 60;

// ---------------------------------------------------------------------------- scene
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.setSize(W(), H());
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('view').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#cdd6dd');
scene.fog = new THREE.Fog('#cdd6dd', 14, 30);
const cam = new THREE.PerspectiveCamera(32, W() / H(), 0.05, 80);
cam.position.set(3.5, 2.4, 6.5);
const controls = new OrbitControls(cam, renderer.domElement);
controls.target.set(0, 1, 0);
const hemi = new THREE.HemisphereLight(0xe8eef5, 0x6b5a4a, 1.6);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0b8, 2.6);
sun.position.set(-4, 8, 5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, far: 30 });
sun.shadow.bias = -0.0004;
scene.add(sun);
const rim = new THREE.DirectionalLight(0x9fc4ff, 1.2); rim.position.set(4, 3, -5); scene.add(rim);

const mat = (c, r = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat('#b9b2a3'));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(20, 40, 0x8c8577, 0xa49d8e); grid.position.y = 0.001; scene.add(grid);
function block(x0, x1, z0, z1, h, color = '#8f8a7c') {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), mat(color));
  m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; scene.add(m);
  return { x0, x1, z0, z1, h };
}
const ledge = block(-3.4, -1.6, -1.0, 1.0, 0.5);
const tower = block(-1.4, -0.05, -3.4, -2.2, 1.5, '#7f7a6c');
const blocks = [ledge, tower];
function groundAt(x, z) {
  let y = 0;
  for (const b of blocks) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) y = Math.max(y, b.h);
  return y;
}

// desk + stool + laptop (Mara sits facing −Z)
const DESK = { x: 2.4, z: -0.6, top: 0.74, w: 1.1, d: 0.6 };
const deskG = new THREE.Group(); scene.add(deskG);
{
  const top = new THREE.Mesh(new THREE.BoxGeometry(DESK.w, 0.04, DESK.d), mat('#89604b', 0.55));
  top.position.set(DESK.x, DESK.top - 0.02, DESK.z); top.castShadow = top.receiveShadow = true; deskG.add(top);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, DESK.top - 0.04, 0.04), mat('#31383c', 0.5));
    leg.position.set(DESK.x + sx * (DESK.w / 2 - 0.04), (DESK.top - 0.04) / 2, DESK.z + sz * (DESK.d / 2 - 0.04)); leg.castShadow = true; deskG.add(leg);
  }
}
const seat = createSeat({ height: 0.46 });
seat.position.set(DESK.x, 0, 0.15);
seat.rotation.y = Math.PI; // SEAT_Top +Z → she faces −Z
scene.add(seat);
const laptop = createLaptopProp();
laptop.position.set(DESK.x - 0.02, DESK.top, DESK.z + DESK.d / 2 - 0.13);
scene.add(laptop);

// tower + rope
const rope = createRope({ top: new THREE.Vector3(0.28, 5.0, -2.8), length: 4.85, sway: 0.05 });
scene.add(rope.object3d);
// a second curve for the switch test: same line, slightly offset and longer (not drawn)
const ropeB = createRope({ top: new THREE.Vector3(0.3, 5.05, -2.79), length: 4.95, sway: 0.05 });
const beam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), mat('#5b4a3a')); beam.position.set(-0.3, 5.05, -2.8); scene.add(beam);

// landmarks
const landmarks = [
  [-3.2, 2.2, -3.5, '#d9a441'], [3.6, 1.1, 2.6, '#6aa3c8'], [-2.4, 0.5, 3.2, '#b45c5c'], [0.6, 3.4, -4.6, '#7fae6b'],
].map(([x, y, z, c]) => {
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, y, 12), mat('#9a9486')); p.position.set(x, y / 2, z); p.castShadow = true; scene.add(p);
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.25 }));
  s.position.set(x, y + 0.16, z); scene.add(s);
  return { position: s.position.clone(), name: c };
});

// ---------------------------------------------------------------------------- overlays
const over = new THREE.Group(); scene.add(over);
const dotGeo = new THREE.SphereGeometry(0.012, 8, 6);
const planted = { L: new THREE.MeshBasicMaterial({ color: '#1e88e5', depthTest: false }), R: new THREE.MeshBasicMaterial({ color: '#e53935', depthTest: false }) };
const slideMat = new THREE.MeshBasicMaterial({ color: '#ffea00', depthTest: false });
const handMat = new THREE.MeshBasicMaterial({ color: '#00e676', depthTest: false, wireframe: true });
const handMarks = { L: new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), handMat), R: new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), handMat) };
for (const k in handMarks) { handMarks[k].renderOrder = 10; over.add(handMarks[k]); }
const trail = [];
function clearTrail() { for (const m of trail) over.remove(m); trail.length = 0; }
let showOverlay = params.get('overlay') !== '0';

// ---------------------------------------------------------------------------- Mara
const gltf = await new GLTFLoader().loadAsync('../assets/mara/hero.glb');
let mara, camProp, runner, simT = 0, metrics;
const log = document.getElementById('log');
function logEvt(e, d) {
  if (!log) return;
  const line = `${simT.toFixed(2)}  ${e}${d?.name ? ' ' + d.name : ''}${d?.side ? ' ' + d.side : ''}`;
  log.textContent = (line + '\n' + log.textContent).slice(0, 4000);
}

const SEAT_POINT = new THREE.Vector3(DESK.x, 0.46, 0.15);
function laptopKeys() {
  laptop.updateMatrixWorld(true);
  return { L: laptop.getObjectByName('KEYS_L'), R: laptop.getObjectByName('KEYS_R') };
}
const P = (x, y, z) => new THREE.Vector3(x, y, z);

/** Scripted sequences (each step: [action, opts, holdSeconds?]); `at` = teleport before. */
const SCRIPTS = {
  walk: { at: [P(0, 0, -1), 0], steps: [['walkTo', { point: P(0, 0, 2.2) }], ['walkTo', { point: P(-1.2, 0, 0.6), face: 0 }], ['idle', {}, 1.2]] },
  turn: { at: [P(0, 0, 0), 0], steps: [['turnTo', { yaw: Math.PI * 0.95 }], ['idle', {}, 0.6], ['turnTo', { yaw: 0.6 }], ['idle', {}, 0.8]] },
  jumpDown: { at: [P(-1.75, 0.5, 0), Math.PI / 2], steps: [['idle', {}, 0.6], ['jumpDown', { to: P(-0.95, 0, 0.05) }], ['idle', {}, 1.0]] },
  land: { at: [P(0, 0, 0), 0], steps: [['land', { impact: 0.8 }], ['idle', {}, 0.6]] },
  idle: { at: [P(0, 0, 0), 0.3], steps: [['idle', { landmarks }, 16]] },
  photo: {
    at: [P(0.5, 0, 0.5), 0.2], steps: [
      ['takeOutCamera', {}], ['aimCamera', { target: landmarks[1].position }], ['shoot', { review: true }], ['idle', { variants: [] }, 0.6],
    ],
  },
  wave: { at: [P(0, 0, 0), -0.9], steps: [['wave', { target: P(2.2, 1.6, 4.6) }], ['idle', { variants: [] }, 0.8]] },
  fidget: { at: [P(0, 0, 0), 0.3], steps: [['idle', { landmarks, variants: ['scarf', 'goggles', 'shoulders', 'landmark'] }, 14]] },
  lookAround: { at: [P(0, 0, 0), 0], steps: [['lookAround', {}], ['idle', {}, 0.5]] },
  glance: { at: [P(0, 0, 0), 0], steps: [['glance', {}], ['glance', { target: landmarks[1].position }], ['idle', {}, 0.5]] },
  camera: {
    at: [P(0.5, 0, 0.5), 0.2], steps: [
      ['takeOutCamera', {}], ['aimCamera', { target: landmarks[1].position }], ['shoot', {}], ['shoot', {}], ['putAwayCamera', {}], ['idle', {}, 0.8],
    ],
  },
  liana: {
    at: [P(-0.6, 1.5, -2.8), Math.PI / 2], steps: [
      ['grabLiana', { rope: rope.curve }], ['descendLiana', { rope: rope.curve, speed: 0.55, until: 0.55 }], ['letGoLand', { rope: rope.curve }], ['idle', {}, 1.0],
    ],
  },
  desk: {
    at: [P(1.3, 0, -0.15), Math.PI / 2], steps: [
      ['sitDown', { seat: SEAT_POINT, yaw: Math.PI }], ['type', { keys: laptopKeys, screen: P(DESK.x - 0.02, 0.92, DESK.z - 0.05), laptop }, 4.5],
      ['think', {}], ['type', { keys: laptopKeys, laptop }, 2.5], ['glance', {}], ['closeLaptop', { laptop }], ['standUp', {}], ['idle', {}, 1],
    ],
  },
  // game mode: a fake side-scroller player drives setLocomotion (same inputs as the game's HeroRig), then free mode
  // arrives already hanging (from the level above); the rope switches to another curve mid-way (like the core's
  // crossfade from the game's rope to the diorama's liana.json) and its points move over time (tick)
  hangDescend: {
    at: [P(0.08, 0, -2.8), Math.PI / 2], steps: [
      ['descendLiana', { rope: (t) => (t < 2.5 ? rope.curve : ropeB.curve), fromHang: true, startT: 0.3, yaw: Math.PI / 2 }],
      ['letGoLand', {}], ['idle', {}, 0.8],
    ],
  },
  deskEnd: {
    at: [P(DESK.x, 0, -0.15), Math.PI], steps: [
      ['sitDown', { seat: SEAT_POINT, yaw: Math.PI, instant: true }], ['closeLaptop', { laptop }], ['standUp', {}], ['walkTo', { point: P(1.0, 0, 0.9), speed: 1.0 }],
    ],
  },
  fall: { at: [P(-3.2, 0.5, 0.0), Math.PI / 2], steps: [['fall', { edge: P(-1.65, 0.5, 0.0), land: true }], ['idle', {}, 0.8]] },
  fallAir: { at: [P(-3.2, 0.5, 0.0), Math.PI / 2], steps: [['fall', { edge: P(-1.65, 0.5, 0.0), air: 0.6 }], ['idle', {}, 1.5]] },
  game: { at: [P(-1, 0, 2), Math.PI / 2], steps: [['__game', {}, 4.2], ['walkTo', { point: P(1.6, 0, 1.2) }], ['idle', {}, 0.8]] },
  sit: { at: [P(DESK.x, 0, -0.15), Math.PI], steps: [['sitDown', { seat: SEAT_POINT, yaw: Math.PI }], ['idle', {}, 0.1], ['standUp', {}], ['idle', {}, 0.6]] },
};
// single actions reuse the sequence that sets them up
const SINGLE = {
  walkTo: 'walk', turnTo: 'turn', jumpDown: 'jumpDown', land: 'land', idle: 'idle', lookAround: 'lookAround', glance: 'glance',
  takeOutCamera: 'camera', aimCamera: 'camera', shoot: 'camera', putAwayCamera: 'camera',
  grabLiana: 'liana', descendLiana: 'liana', letGoLand: 'liana',
  sitDown: 'desk', type: 'desk', think: 'desk', closeLaptop: 'desk', standUp: 'desk',
};

class Runner {
  constructor(m, script) {
    this.m = m; this.steps = script.steps; this.i = -1; this.hold = null; this.done = false; this.t = 0;
    this.offEnd = m.on('action:end', (d) => { if (!d.interrupted && this.i >= 0 && d.name === this.steps[this.i]?.[0]) this.next(); });
  }
  next() {
    this.i++;
    const st = this.steps[this.i];
    if (!st) { this.done = true; return; }
    const [name, opts, hold] = st;
    const o = { ...opts };
    if (typeof o.keys === 'function') o.keys = o.keys();
    this.hold = hold != null ? this.t + hold : null;
    if (name === '__game') { this.game = { x: this.m.position.x, y: 0, vx: 0, vy: 0, t: 0, z: this.m.position.z }; return; }
    this.game = null;
    this.m.setLocomotion(null);
    this.m.play(name, o);
  }
  update(dt) {
    this.t += dt;
    if (this.i < 0) this.next();
    const g = this.game;
    if (g) {
      g.t += dt;
      const run = g.t > 0.4 && g.t < 3.4;
      g.vx += ((run ? 4.5 : 0) - g.vx) * Math.min(1, dt * 6);
      if (Math.abs(g.t - 1.6) < dt / 2 && g.y === 0) g.vy = 7.5;
      g.vy -= 22 * dt;
      g.y = Math.max(0, g.y + g.vy * dt);
      const grounded = g.y <= 0;
      if (grounded) g.vy = Math.max(0, g.vy);
      g.x += g.vx * dt;
      this.m.object3d.position.set(g.x, g.y, g.z);
      this.m.setLocomotion({ vx: g.vx, vy: g.vy, grounded, facing: 1, runSpeed: 9 });
    }
    if (this.hold != null && this.t >= this.hold) { this.hold = null; this.next(); }
  }
}

async function build(scriptName) {
  if (mara) { mara.dispose(); }
  if (camProp) camProp.removeFromParent();
  laptop.userData.setLid(0);
  mara = await createMara({}, { gltf, groundAt, seed: 11, look: params.get('look') ?? 'toon' });
  scene.add(mara.object3d);
  mara.object3d.traverse((o) => { if (o.isMesh && !o.userData.isOutline) o.castShadow = true; });
  mara.setLandmarks(landmarks);
  camProp = createCameraProp();
  camProp.visible = false;
  scene.add(camProp);
  mara.camera = camProp; // the camera actions pick this up when no prop is passed
  mara.on('*', (d, e) => logEvt(e, d));
  mara.on('*', (d, e) => metrics?.events.push([+simT.toFixed(3), e, d?.side ?? d?.name ?? '']));
  const sc = SCRIPTS[scriptName];
  mara.teleport(sc.at[0], sc.at[1]);
  runner = new Runner(mara, sc);
  simT = 0;
  clearTrail();
  metrics = { slide: { L: 0, R: 0 }, slideMax: 0, handErr: 0, handErrBy: {}, handErrMax: 0, events: [], prevAnk: { L: null, R: null } };
}

function measure() {
  const b = mara.body;
  for (const f of b.feet) {
    const ank = mara.bones[`Foot.${f.side}`].getWorldPosition(new THREE.Vector3());
    const plantedNow = !f.swing && !f.free && f.lift < 0.002 && Math.abs(f.pitch) < 0.02;
    const prev = metrics.prevAnk[f.side];
    if (plantedNow && prev) {
      const d = Math.hypot(ank.x - prev.x, ank.z - prev.z);
      metrics.slide[f.side] += d;
      metrics.slideMax = Math.max(metrics.slideMax, d);
      if (showOverlay && trail.length < 4000) {
        const dot = new THREE.Mesh(dotGeo, d > 0.003 ? slideMat : planted[f.side]);
        dot.position.set(ank.x, f.pos.y + 0.004, ank.z); dot.renderOrder = 9; over.add(dot); trail.push(dot);
      }
    }
    metrics.prevAnk[f.side] = plantedNow ? ank : null;
  }
  for (const s of ['L', 'R']) {
    const r = mara.req[s];
    handMarks[s].visible = showOverlay && r.w > 0.05;
    if (r.w > 0.05) handMarks[s].position.copy(r.pos);
    if (r.w > 0.95) {
      const e = mara.gripPoint(s).distanceTo(r.pos);
      metrics.handErr = Math.max(metrics.handErr, e);
      const k = `${mara.current}:${s}`;
      metrics.handErrBy[k] = +Math.max(metrics.handErrBy[k] ?? 0, e).toFixed(3);
    }
  }
}

function stepSim(dt) {
  runner.update(dt);
  rope.update(simT); ropeB.update(simT);
  mara.update(dt);
  simT += dt;
  measure();
}

async function seek(T, scriptName = current) {
  await build(scriptName);
  while (simT < T - 1e-6) stepSim(FIXED);
}

// ---------------------------------------------------------------------------- views
const views = {
  front: (c, p, h = 1.0, d = 4.6) => { c.position.set(p.x, p.y + h + 0.25, p.z + d); c.lookAt(p.x, p.y + h, p.z); },
  side: (c, p, h = 1.0, d = 4.6) => { c.position.set(p.x + d, p.y + h + 0.25, p.z); c.lookAt(p.x, p.y + h, p.z); },
  back: (c, p, h = 1.0, d = 4.6) => { c.position.set(p.x, p.y + h + 0.25, p.z - d); c.lookAt(p.x, p.y + h, p.z); },
  left: (c, p, h = 1.0, d = 4.6) => { c.position.set(p.x - d, p.y + h + 0.25, p.z); c.lookAt(p.x, p.y + h, p.z); },
  three: (c, p, h = 1.0, d = 4.6) => { c.position.set(p.x + d * 0.7, p.y + h + 0.8, p.z + d * 0.7); c.lookAt(p.x, p.y + h * 0.9, p.z); },
  // relative to her heading: over her right shoulder, and facing her
  ots: (c, p, h, d) => {
    const y = mara.yaw, f = new THREE.Vector3(Math.sin(y), 0, Math.cos(y)), l = new THREE.Vector3(Math.cos(y), 0, -Math.sin(y));
    c.position.copy(p).addScaledVector(f, -1.7).addScaledVector(l, -0.75).add(new THREE.Vector3(0, 1.75, 0));
    c.lookAt(p.clone().addScaledVector(f, 3).add(new THREE.Vector3(0, 1.35, 0)));
  },
  face: (c, p, h = 1.0, d = 4.6) => {
    const y = mara.yaw, f = new THREE.Vector3(Math.sin(y), 0, Math.cos(y));
    c.position.copy(p).addScaledVector(f, d).add(new THREE.Vector3(0, h + 0.25, 0)); c.lookAt(p.x, p.y + h, p.z);
  },
  top: (c, p) => { c.position.set(p.x, p.y + 6, p.z + 0.01); c.lookAt(p.x, p.y, p.z); },
};
let follow = params.get('view') ?? 'orbit';
function placeCam(c, view, opts = {}) {
  if (!views[view]) return;
  const p = mara.position.clone();
  views[view](c, p, opts.h ?? 0.95, opts.d ?? 4.6);
}

// ---------------------------------------------------------------------------- UI
let current = params.get('script') ?? 'walk';
let playing = true, wall = performance.now();
const scrub = document.getElementById('scrub');
const tlabel = document.getElementById('t');
const buttons = document.getElementById('buttons');
if (buttons) {
  const addBtn = (label, fn, cls = '') => { const b = document.createElement('button'); b.textContent = label; b.className = cls; b.onclick = fn; buttons.appendChild(b); };
  for (const k of Object.keys(SCRIPTS)) addBtn(k, () => { current = k; seek(0, k); playing = true; }, 'seq');
  const sep = document.createElement('div'); sep.className = 'sep'; buttons.appendChild(sep);
  for (const a of Object.keys(SINGLE)) addBtn(a, () => { current = SINGLE[a]; seek(0, current).then(() => { fastForwardTo(a); }); playing = true; });
  addBtn('⏯', () => { playing = !playing; }, 'ctl');
  addBtn('overlay', () => { showOverlay = !showOverlay; over.visible = showOverlay; }, 'ctl');
  for (const v of ['orbit', 'front', 'side', 'three', 'top']) addBtn(v, () => { follow = v; }, 'ctl');
}
/** run the sequence until action `a` starts */
function fastForwardTo(a) {
  let guard = 0;
  while (mara.current !== a && guard++ < 60 * 40 && !runner.done) stepSim(FIXED);
}
if (scrub) scrub.oninput = () => { playing = false; seek(+scrub.value, current); };

addEventListener('resize', () => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); });

await build(current);
function frame(now) {
  const dt = Math.min(0.05, (now - wall) / 1000); wall = now;
  if (playing && !window.__recording) {
    let acc = dt;
    while (acc > 1e-6) { const h = Math.min(FIXED, acc); stepSim(h); acc -= h; }
  }
  if (scrub && playing) { scrub.max = Math.max(+scrub.max, simT).toFixed(2); scrub.value = simT; }
  if (tlabel) tlabel.textContent = `${current} · ${simT.toFixed(2)} s · ${mara.current ?? '—'}`;
  if (follow !== 'orbit') placeCam(cam, follow); else controls.update();
  updateSharedUniforms(cam, sun.position.clone().normalize(), simT);
  if (!window.__recording) renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------------------------------------------------------------------------- recorder hook (Playwright)
window.bench = {
  scripts: Object.keys(SCRIPTS),
  /** Simulate `script` and render a contact sheet: frames every `every` s, one row per view. Returns { png, metrics }. */
  async sheet(script, { every = 0.2, from = 0, to = null, views: vs = ['front', 'side'], tile = 260, cols = 12, h = 0.95, d = 4.4, overlay = true, look = null, night = false, rim = null } = {}) {
    window.__recording = true;
    showOverlay = overlay; over.visible = overlay;
    current = script;
    await build(script);
    // night test: a dim cold scene, optionally with mara.setRim(rim)
    hemi.intensity = night ? 0.25 : 1.6; sun.intensity = night ? 0.35 : 2.6; sun.color.set(night ? 0x8fa6d8 : 0xffe0b8);
    scene.background.set(night ? '#1b2233' : '#cdd6dd');
    if (rim) mara.setRim({ ...rim, dir: rim.dir ? new THREE.Vector3(...rim.dir) : undefined });
    const frames = [];
    const end = to ?? 60;
    const c = new THREE.PerspectiveCamera(30, 1, 0.05, 80);
    const canvas = document.createElement('canvas');
    let t = 0;
    const samples = [];
    while (t < end && !(runner.done && to == null)) {
      if (t >= from - 1e-6 && (samples.length === 0 || t - samples[samples.length - 1] >= every - 1e-6)) {
        samples.push(t);
        const imgs = [];
        for (const v of vs) {
          placeCam(c, v, { h, d });
          if (look) c.lookAt(look);
          renderer.setSize(tile, tile, false);
          updateSharedUniforms(c, sun.position.clone().normalize(), simT);
          renderer.render(scene, c);
          const img = document.createElement('canvas'); img.width = tile; img.height = tile;
          img.getContext('2d').drawImage(renderer.domElement, 0, 0, tile, tile);
          imgs.push(img);
        }
        frames.push({ t: simT, imgs, action: mara.current });
      }
      stepSim(FIXED); t += FIXED;
      if (runner.done && to == null && t > 0) { /* capture the final state too */ }
      if (frames.length > 200) break;
    }
    const n = frames.length, rowsPer = Math.ceil(n / cols);
    canvas.width = cols * tile; canvas.height = rowsPer * vs.length * tile;
    const g = canvas.getContext('2d');
    g.fillStyle = '#222'; g.fillRect(0, 0, canvas.width, canvas.height);
    frames.forEach((f, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      f.imgs.forEach((img, vi) => {
        const x = col * tile, y = (row * vs.length + vi) * tile;
        g.drawImage(img, x, y);
        g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x, y, tile, 16);
        g.fillStyle = '#fff'; g.font = '11px monospace';
        g.fillText(`${f.t.toFixed(2)} ${vs[vi]} ${f.action ?? ''}`, x + 4, y + 12);
        g.strokeStyle = '#000'; g.strokeRect(x + 0.5, y + 0.5, tile - 1, tile - 1);
      });
    });
    renderer.setSize(W(), H());
    window.__recording = false;
    const m = { ...metrics, prevAnk: undefined, duration: +simT.toFixed(2) };
    return { png: canvas.toDataURL('image/png'), metrics: m };
  },
  /**
   * Scrub a script with mara.scrub at the given times (any order: forward, backward, jumps) and render a sheet.
   * Returns { png, duration, ms: average ms per scrub call (after the bake) }.
   */
  async scrubSheet(script, { times, views: vs = ['front', 'side'], tile = 240, cols = 12, h = 0.95, d = 4.0, holdAt = null, holdFrames = 20 } = {}) {
    window.__recording = true;
    await build(script);
    const sc = SCRIPTS[script];
    const steps = sc.steps.map(([n, o, hold]) => { const oo = { ...o }; if (typeof oo.keys === 'function') oo.keys = oo.keys(); return [n, oo, hold]; });
    const sopts = { from: { position: sc.at[0], yaw: sc.at[1] }, key: script, laptop, tick: (t) => { rope.update(t); ropeB.update(t); } };
    const full = await mara.bake(steps, sopts);
    const c = new THREE.PerspectiveCamera(30, 1, 0.05, 80);
    const canvas = document.createElement('canvas');
    const tl = times ?? Array.from({ length: 24 }, (_, i) => (full.duration * i) / 23);
    const imgs = [];
    let ms = 0;
    for (const t of tl) {
      rope.update(t); ropeB.update(t);
      const t0 = performance.now();
      mara.scrub(steps, t, sopts);
      ms += performance.now() - t0;
      mara.update(1 / 60);
      if (holdAt != null && Math.abs(t - holdAt) < 1e-6) for (let i = 0; i < holdFrames; i++) mara.update(1 / 60);
      const row = [];
      for (const v of vs) {
        placeCam(c, v, { h, d });
        renderer.setSize(tile, tile, false);
        updateSharedUniforms(c, sun.position.clone().normalize(), t);
        renderer.render(scene, c);
        const img = document.createElement('canvas'); img.width = tile; img.height = tile;
        img.getContext('2d').drawImage(renderer.domElement, 0, 0);
        row.push(img);
      }
      imgs.push({ t, row });
    }
    const rows = Math.ceil(imgs.length / cols);
    canvas.width = cols * tile; canvas.height = rows * vs.length * tile;
    const g = canvas.getContext('2d');
    g.fillStyle = '#222'; g.fillRect(0, 0, canvas.width, canvas.height);
    imgs.forEach((f, i) => f.row.forEach((img, vi) => {
      const x = (i % cols) * tile, y = (Math.floor(i / cols) * vs.length + vi) * tile;
      g.drawImage(img, x, y);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x, y, tile, 16);
      g.fillStyle = '#fff'; g.font = '11px monospace'; g.fillText(`scrub ${f.t.toFixed(2)} ${vs[vi]}`, x + 4, y + 12);
    }));
    renderer.setSize(W(), H());
    window.__recording = false;
    return { png: canvas.toDataURL('image/png'), duration: full.duration, events: full.events.filter((e) => e.name !== 'action:start').map((e) => `${e.t.toFixed(2)} ${e.name}`), ms: ms / tl.length };
  },
  /** Run a script headless and return metrics only. */
  async run(script, T = 60) {
    window.__recording = true;
    await build(script);
    while (simT < T && !runner.done) stepSim(FIXED);
    window.__recording = false;
    return { ...metrics, prevAnk: undefined, duration: +simT.toFixed(2) };
  },
  get mara() { return mara; },
  THREE,
};
document.title = 'Mara bench';
window.__benchReady = true;
