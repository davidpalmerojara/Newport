/**
 * The hero diorama, shared by the `hero` scene and the `caida` scene (which
 * keeps drawing it while Mara leaves it). Ported from plates.js heroMotion.
 * Not a scene: scenes never call each other, they share this helper and state.
 */
import { between, ease, isMobile } from '../../core/util.js';
import { drawLive } from './live.js';
import { lightMara } from './mara.js';

export const hero = {
  seconds: 0,
  paintedAt: -Infinity,
  revealedAt: null, // time the live scene first replaced the poster
  rect: null,
  settings: null,
};

export const heroSlot = () => document.querySelector('.hero-art');

function settingsAt(seconds, duration, external) {
  const track = ease(between(seconds, .42, 2.04));
  const sun = ease(between(seconds, .43, 1.26)) * (1 - .62 * ease(between(seconds, 1.45, duration)));
  // With the shared Mara (src/mara) the diorama shows her instead of the keyframed actor.
  return { seconds, roaming: true, orbit: .12 * track, push: .029 * track, sun, actor: external ? 'external' : 'legacy' };
}

/**
 * Advance the hero clock by dt (unless frozen) and paint it (throttled by the
 * quality tier). Returns false when the live scene cannot draw.
 */
export function paintHero(ctx, dt, { frozen = false, hideActor = false, force = false } = {}) {
  const live = ctx.assets.live;
  if (!live) return false;
  if (!frozen) hero.seconds += dt;
  const now = performance.now();
  const { stage } = ctx;
  const slot = heroSlot();
  if (!force && stage.slot === slot && now - hero.paintedAt < ctx.quality.paintInterval(isMobile())) return true;
  hero.paintedAt = now;
  const bounds = stage.prepare(slot);
  const rect = stage.fit(bounds);
  hero.rect = rect;
  hero.settings = settingsAt(hero.seconds, live.duration, Boolean(ctx.mara));
  lightMara(ctx, live.camera, [-.36, .9, .6]);
  const model = drawLive(ctx, rect, { ...hero.settings, hideActor });
  if (!model) return false;
  stage.canvas.dataset.scene = 'live';
  stage.canvas.dataset.motion = model.dataset.motion;
  // Cross-fade from the poster during the first .26 s of live frames.
  hero.revealedAt ??= now;
  const reveal = ease(between((now - hero.revealedAt) / 1000, 0, .26));
  const poster = slot.querySelector('img');
  if (reveal < 1 && poster?.complete && poster.naturalWidth) stage.put(poster, rect, 1 - reveal);
  stage.put(model, rect, reveal);
  return true;
}

/** Where Mara stands on screen (viewport px), for the fall into the level. */
export function locateMara(ctx) {
  const live = ctx.assets.live;
  if (!live || !hero.rect) return null;
  const { left, top } = heroSlot().getBoundingClientRect();
  const pose = live.framing();
  const { rect } = hero;
  return { x: left + rect.x + pose.x * rect.w, y: top + rect.y + pose.y * rect.h, height: pose.height * rect.h };
}
