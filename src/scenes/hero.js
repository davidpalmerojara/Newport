/**
 * hero — #inicio. The diorama from Mara Vey with the shared Mara (src/mara):
 * she waits on the stairs, jumps down (hero.intro), then explores the terrace
 * between landmarks (hero.explore: idle, walkTo, lookAround). The poster in the
 * HTML is visible from the first paint; the live scene cross-fades over it.
 * Until the shared Mara is ready the keyframed actor of live-scene.js plays.
 */
import { loadLive } from './shared/live.js';
import { MARA_SCALE, loadMara, resetPosture, takeMara } from './shared/mara.js';
import { hero, paintHero } from './shared/hero-frame.js';

// Diorama coordinates (production/mara-shot.js, mara-walk.js). three.js is
// read from ctx.three so this chunk does not pull it in before the poster paints.
const STAIRS = [.28, .673, -2.18];
const STAIRS_YAW = -.24;
const LANDING = [-.78, -.174, 2.15];
const LANDMARKS = [
  { x: -1.38, z: 1.19, focus: [-2.68, 2.75, -.18] },
  { x: -.26, z: .68, focus: [.45, 2.39, -4.10] },
  { x: 1.29, z: .83, focus: [2.57, 2.75, -.20] },
  { x: 1.39, z: 1.85, focus: [2.88, .46, .46] },
  { x: .28, z: 1.96, focus: [.15, 4.64, -.12] },
  { x: -1.47, z: 2.03, focus: [-2.94, .78, .50] },
];
const ROUTE = [1, 4, 2, 3, 0, 5];

let intro = true;
let started = false;

async function choreograph(ctx, { skipIntro = false } = {}) {
  const mara = ctx.mara;
  const live = ctx.assets.live;
  const v = xyz => new ctx.three.Vector3(...xyz);
  const stop = result => result?.interrupted;
  if (skipIntro) {
    mara.teleport(v(LANDING), .19);
  } else {
    mara.teleport(v(STAIRS), STAIRS_YAW);
    if (stop(await mara.play('idle', { duration: .5, variants: [] }))) return;
    if (stop(await mara.play('jumpDown', { to: v(LANDING) }))) return;
  }
  intro = false;
  mara.setLandmarks(LANDMARKS.map(({ focus }) => ({ position: v(focus) })));
  for (let i = 0; ; i++) {
    if (stop(await mara.play('idle', { duration: 2.6 + (i % 3) * 1.1 }))) return;
    const { x, z, focus } = LANDMARKS[ROUTE[i % ROUTE.length]];
    if (stop(await mara.play('walkTo', { point: v([x, live.groundAt(x, z), z]), speed: .85 }))) return;
    if (stop(await mara.play('lookAround', { points: [{ point: v(focus), hold: 1.3 }] }))) return;
  }
}

/** Bring the shared Mara onto the diorama (first time: stairs + jump; later: the terrace). */
function begin(ctx) {
  if (!ctx.mara || !ctx.assets.live) return;
  const moved = takeMara('hero');
  if (started && !moved) return;
  const again = started;
  started = true;
  if (again) {
    resetPosture(ctx.mara);
    ctx.mara.object3d.scale.setScalar(MARA_SCALE);
    ctx.assets.live.adopt(ctx.mara.object3d);
    ctx.mara.setGround(ctx.assets.live.groundAt);
  }
  choreograph(ctx, { skipIntro: again || !intro }).catch(error => console.warn('[hero] Mara', error));
}

export default {
  id: 'hero',
  usesMara: true,
  async load(ctx) {
    // Not awaited: the scene is "ready" at once and paints when the 3D lands.
    loadLive(ctx).then(() => ctx.director.invalidate(), () => {});
    loadMara(ctx).then(() => { begin(ctx); ctx.director.invalidate(); }, error => console.warn('[hero] shared Mara unavailable, keyframed actor kept', error));
  },
  enter(ctx) {
    ctx.director.claimCamera('hero');
    ctx.assets.live?.configure();
    begin(ctx);
  },
  update(ctx, dt) {
    if (!ctx.assets.live) return false;
    return paintHero(ctx, dt);
  },
  get state() {
    if (started) return intro ? 'hero.intro' : 'hero.explore';
    return hero.seconds < 2.42 ? 'hero.intro' : 'hero.explore';
  },
  pause() {},
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
