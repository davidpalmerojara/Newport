/**
 * hero — #inicio, on the art's hero diorama. Mara waits on the temple stairs
 * (MARA_stairs), jumps down to the terrace (hero.intro), then explores it
 * between the pillars and the temple (hero.explore: idle, walkTo, lookAround).
 * The poster (same camera) is visible from the first paint.
 */
import { loadMara } from './shared/mara.js';
import { hero, holdMara, loadHero, paintHero } from './shared/hero-frame.js';

const WANDER = [[-1.1, .15], [1.05, -.25], [.2, .85], [-.6, -.45], [.9, .7]];
let intro = true;
let token = 0;

async function choreograph(ctx, { skipIntro }) {
  const id = ++token;
  const mara = ctx.mara;
  const set = hero.set;
  const T = ctx.three;
  const stop = result => result?.interrupted || id !== token;
  const terrace = set.anchor('MARA_terrace');
  const looks = ['LOOK_pillarL', 'LOOK_pillarR', 'LOOK_temple'].map(key => set.anchor(key)?.add(new T.Vector3(0, 1.6, 0))).filter(Boolean);
  if (skipIntro) mara.teleport(terrace, 0);
  else {
    mara.teleport(set.anchor('MARA_stairs'), 0);
    if (stop(await mara.play('idle', { duration: .6, variants: [] }))) return;
    if (stop(await mara.play('jumpDown', { to: terrace }))) return;
  }
  intro = false;
  ctx.director.invalidate();
  mara.setLandmarks(looks.map(position => ({ position })));
  for (let i = 0; ; i++) {
    if (stop(await mara.play('idle', { duration: 2.4 + (i % 3) * 1.1 }))) return;
    const [dx, dz] = WANDER[i % WANDER.length];
    const point = terrace.clone().add(new T.Vector3(dx, 0, dz));
    const y = set.groundAt(point.x, point.z);
    if (Number.isFinite(y)) point.y = y;
    if (stop(await mara.play('walkTo', { point, speed: .85 }))) return;
    if (stop(await mara.play('lookAround', { points: [{ point: looks[i % looks.length], hold: 1.3 }] }))) return;
  }
}

function begin(ctx) {
  if (!ctx.mara || !hero.set) return;
  const started = token > 0;
  if (!holdMara(ctx) && started) return;
  choreograph(ctx, { skipIntro: started || !intro }).catch(error => console.warn('[hero] Mara', error));
}

export default {
  id: 'hero',
  usesMara: true,
  async load(ctx) {
    // Not awaited: the scene is "ready" at once; it paints when the diorama lands.
    loadHero(ctx).then(() => loadMara(ctx)).then(() => { begin(ctx); ctx.director.invalidate(); }, error => {
      console.warn('[hero] diorama or Mara unavailable', error);
      ctx.director.invalidate();
    });
  },
  enter(ctx) {
    ctx.director.claimCamera('hero');
    begin(ctx);
  },
  update(ctx) {
    return paintHero(ctx);
  },
  get state() { return intro ? 'hero.intro' : 'hero.explore'; },
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
