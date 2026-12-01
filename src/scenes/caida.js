/**
 * caida — from #inicio to #mara-vey (docs/STORYBOARD.md). Scroll-driven and
 * reversible: in the hero diorama Mara runs to LEDGE_front and dives off it
 * (mara.scrub: walkTo → fall); the level rises from below the page and, from the
 * middle of the beat on, the level itself draws her falling onto its start
 * (game.drop). Until the level has loaded she only runs to the edge.
 */
import { between, clamp, mix, smooth } from '../core/util.js';
import { loadMara, maraHolder } from './shared/mara.js';
import { loadGame } from './shared/game.js';
import { hero, holdMara, loadHero, paintHero } from './shared/hero-frame.js';

// Progress where the level takes Mara (game.drop): as soon as she has left the
// hero island, so she is never out of sight in the middle of the fall (QA m3).
const HANDOVER = .38;
let game = null;
let from = null;
let fallDuration = 2.4;
let shown = 0;

const levelStage = () => document.querySelector('[data-demo-stage]');
const heroSection = () => document.querySelector('.hero');

// `fall` jogs to the edge without stopping, takes off and ends airborne.
const fallBeat = set => [['fall', { edge: set.anchor('LEDGE_front') }]];

function release(ctx) {
  ctx.stage.overlay.hide();
  heroSection().style.removeProperty('--mara-crossing');
  const stage = levelStage();
  delete stage.dataset.entry;
  if (!game?.started) {
    delete stage.dataset.drop;
    game?.drop(1, { redraw: true, hidden: true }); // the level shows Mara when it starts (nivel.enter)
  }
}

/** The level rising from below, masked, as the page scrolls into it. */
function paintLevel(ctx, p) {
  const stage = levelStage();
  const ceiling = document.querySelector('.site-header').offsetHeight;
  const { clientWidth: width, clientHeight: height } = stage;
  const stageTop = stage.getBoundingClientRect().top;
  const { overlay } = ctx.stage;
  const g = overlay.ctx;
  overlay.show();
  overlay.prepare(width, height, 1.35);
  stage.dataset.entry = 'crossing';
  const drop = between(p, HANDOVER, 1);
  game.drop(drop, { hidden: p < HANDOVER });
  const offset = Math.min(0, stageTop - ceiling) * smooth(clamp((p - .8) / .2));
  g.drawImage(game.canvas, 0, offset, width, height);
  const edge = height * mix(1.08, -.35, smooth(between(p, .2, 1)));
  const mask = g.createLinearGradient(0, edge - height * .22, 0, edge + height * .22);
  mask.addColorStop(0, 'transparent');
  mask.addColorStop(1, '#fff');
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = mask;
  g.fillRect(0, 0, width, height);
  g.globalCompositeOperation = 'source-over';
  stage.dataset.drop = drop.toFixed(3);
}

export default {
  id: 'caida',
  // The level holds Mara (game mode) once it has her: then it drives her, not the director.
  get usesMara() { return maraHolder() !== 'nivel'; },
  async load(ctx) {
    loadGame(ctx).then(session => { game = session; ctx.director.invalidate(); }, () => {});
    await loadHero(ctx);
    await loadMara(ctx).catch(() => null);
  },
  enter(ctx, { direction }) {
    ctx.director.claimCamera('caida');
    shown = direction < 0 ? 1 : 0;
    from = null;
  },
  update(ctx, dt, progress) {
    const mara = ctx.mara;
    // Once the visitor has played, the page simply scrolls between both worlds.
    if (game?.started || levelStage().dataset.state === 'unavailable' || !mara?.scrub) {
      release(ctx);
      return paintHero(ctx);
    }
    const target = game ? progress : Math.min(progress, HANDOVER * .9);
    shown = Math.abs(target - shown) < .003 ? target : mix(shown, target, 1 - Math.exp(-dt * 1000 / 63));
    heroSection().style.setProperty('--mara-crossing', smooth(clamp((shown - .05) / .55)));
    let baking = false;
    if (shown < HANDOVER) {
      // Mara in the hero diorama: run and dive off the front edge (reversible).
      if (!from) {
        holdMara(ctx);
        from = { position: mara.object3d.position.clone(), yaw: mara.yaw };
      } else holdMara(ctx); // back from the level: the same beat, the same start
      const result = mara.scrub(fallBeat(hero.set), between(shown, 0, HANDOVER) * fallDuration, { from, key: `fall:${from.position.x.toFixed(2)},${from.position.z.toFixed(2)}` });
      if (result.duration) fallDuration = result.duration;
      baking = result.duration === null;
    }
    paintHero(ctx, { force: true });
    if (game && shown > .2) paintLevel(ctx, shown);
    else if (ctx.stage.overlay.canvas.isConnected) release(ctx);
    return shown !== target || baking;
  },
  exit(ctx) {
    release(ctx);
  },
  dispose(ctx) { release(ctx); },
};
