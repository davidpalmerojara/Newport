// Presentation reacting to gameplay events: the particle calls of the game's src/fx/juice.js (plataformgame @b48bd46)
// for the events this level can raise, without the game's audio engine, music, rumble or popups — plus three tiny
// synthesized sounds (jump, coin, goal), off until the visitor turns sound on.
import { EV } from './engine/game/events.js';
import { P } from './engine/game/player.js';
import { PALETTE } from './engine/art/palette.js';
import { WATER_Y } from './engine/game/levelBuilder.js';

/** A few WebAudio blips (no samples). */
export function createSfx() {
  let ctx = null, on = false;
  const tone = (f0, f1, dur, type = 'triangle', gain = 0.12, delay = 0) => {
    if (!on) return;
    try {
      ctx ??= new AudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch { /* no audio */ }
  };
  return {
    get on() { return on; },
    set on(v) { on = !!v; if (!on && ctx) { ctx.close().catch(() => {}); ctx = null; } },
    jump: () => tone(330, 620, 0.12, 'square', 0.05),
    coin: () => { tone(988, 988, 0.07, 'square', 0.05); tone(1319, 1319, 0.16, 'square', 0.05, 0.06); },
    land: () => tone(140, 70, 0.08, 'sine', 0.06),
    goal: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.08, i * 0.11)),
    rescue: () => tone(300, 900, 0.5, 'sine', 0.05),
  };
}

export function wireJuice(game, sfx) {
  const ev = game.events, fx = game.fx, cam = game.camera;
  const kick = (a) => game.hero?.kick?.(a);
  const autoSquash = () => !!game.hero?.autoSquash;
  const shake = (a) => cam.shake(a);
  const S = { goalT: -1, goalX: 0, goalTop: 0, acc: { run: 0, skid: 0, conf: 0 } };

  ev.on(EV.JUMP, (p) => {
    if (p.kind === 'liana') return;
    if (!autoSquash() || p.kind === 'wall') kick(3.2);
    if (p.kind === 'wall') fx?.wallKick(p.x, p.y, -(game.player?.facing || 1));
    else fx?.jumpDust(p.x, p.y, p.kind);
    sfx?.jump();
  });
  ev.on(EV.LAND, (p) => {
    const I = p.impact || 0;
    if (!autoSquash()) kick(-2.5 - I * 5);
    if (I > 0.08) { fx?.landDust(p.x, p.y, I); sfx?.land(); } else { fx?.runPuff(p.x, p.y, 1, 0.4); fx?.runPuff(p.x, p.y, -1, 0.4); }
    if (I > 0.5) shake(0.1 + I * 0.25);
  });
  ev.on(EV.SKID, (p) => { for (let k = 0; k < 3; k++) fx?.skidSmoke(p.x, p.y, -p.dir); });
  ev.on(EV.STEP, (p) => {
    const sp = p.speed ?? P.walkMax;
    if (sp <= P.walkMax + 0.5 && Math.random() < 0.5) fx?.runPuff(p.x, p.y, Math.sign(game.player?.vx || 1), 0.35);
  });
  ev.on(EV.LIANA, (p) => {
    switch (p.phase) {
      case 'grab': {
        const k = p.speed01 ?? 0.5;
        fx?.leaves(p.hx, p.hy + 0.3, 2 + Math.round(3 * k), 0.5);
        fx?.chips(p.hx, p.hy, 3, 0x9a6a3c, 1.5);
        kick(-1.6);
        break;
      }
      case 'launch':
        fx?.streaks(p.x, p.y + 1, 4, 0xfff4dc, -(p.d || 1), 0.5, 8);
        if (p.perfect) { fx?.ring(p.x, p.y + 1, 0.3, 1.8, PALETTE.goldLight, 0.3, 0.6); fx?.sparkle(p.x, p.y + 1, 6, PALETTE.goldLight, 0.9); }
        kick(2.4);
        sfx?.jump();
        break;
      case 'drop': fx?.leaves(p.x, p.y + 1.8, 1, 0.3); break;
      default: break;
    }
  });
  ev.on(EV.COIN, (p) => {
    fx?.sparkle(p.x, p.y, 6, PALETTE.goldLight, 0.8);
    fx?.flash(p.x, p.y, 0.9, 0xffe9a0, 0.12);
    sfx?.coin();
  });
  ev.on(EV.CHECKPOINT, (p) => {
    const top = p.y + 2.45;
    for (let k = 0; k < 10; k++) fx?.flame(p.x, top, 0.7);
    fx?.ring(p.x, top, 0.3, 3, PALETTE.flowerOrange, 0.4, 0.9);
    fx?.sparkle(p.x, top, 14, PALETTE.glyphGlow, 0.9);
    fx?.flash(p.x, top, 2.2, 0xffc070, 0.2);
  });
  ev.on(EV.GOAL, (p) => {
    const top = (p.goalY ?? p.y) + 9.1;
    fx?.flash(p.x, top, 4, 0xfff0b0, 0.3);
    fx?.ring(p.x, top, 0.6, 6, PALETTE.gold, 0.6, 0.9);
    fx?.sparkle(p.x, top, 30, PALETTE.gold, 1.3);
    const gy = p.y + 1.2;
    fx?.flash(p.x, gy, 2.6, 0xfff0b0, 0.2);
    fx?.ring(p.x, gy, 0.4, 4.5, PALETTE.gold, 0.5, 0.9);
    fx?.confetti(p.x, gy, 44, 1.3);
    fx?.leaves(p.x, gy + 1, 12, 3);
    fx?.sparkle(p.x, gy, 14, PALETTE.goldLight, 1);
    S.goalT = 0;
    shake(0.3);
    sfx?.goal();
  });
  // the victory pose at the rope: a second, smaller shower of sparkles around her
  ev.on(EV.LEVEL_CLEAR, () => {
    const pl = game.player;
    fx?.sparkle(pl.x, pl.y + 1.4, 18, PALETTE.goldLight, 1.1);
    fx?.ring(pl.x, pl.y + 1, 0.4, 3.2, PALETTE.glyphGlow, 0.5, 0.8);
  });
  ev.on(EV.RESCUE, (p) => {
    if (p.phase === 'start') {
      fx?.leaves(p.fromX, Math.max(p.fromY, WATER_Y) + 0.5, 10, 1.5);
      fx?.ring(p.fromX, Math.max(p.fromY, WATER_Y) + 0.8, 0.4, 2.6, PALETTE.glyphGlow, 0.4, 0.7);
      sfx?.rescue();
    } else {
      fx?.landDust(p.x, p.y, 0.35);
      fx?.ring(p.x, p.y + 0.9, 1.4, 0.2, PALETTE.glyphGlow, 0.35, 0.8);
      fx?.sparkle(p.x, p.y + 0.9, 10, PALETTE.glyphGlow, 0.6);
    }
  });
  ev.on(EV.RESPAWN, (p) => {
    fx?.ring(p.x, p.y + 0.9, 2.6, 0.3, PALETTE.glyphGlow, 0.4, 0.9);
    fx?.sparkle(p.x, p.y + 0.9, 10, PALETTE.glyphGlow, 0.7);
  });

  // continuous emitters (sim time): run dust and the goal's confetti rain
  const A = S.acc;
  fx?.onStep?.push((dt) => {
    const pl = game.player; if (!pl) return;
    if (game.state === 'play' && !pl.dead) {
      const spd = Math.abs(pl.vx), dir = Math.sign(pl.vx) || pl.facing || 1;
      if (pl.grounded && spd > P.walkMax + 0.5) {
        A.run += dt; const strength = Math.min(1, (spd - P.walkMax) / (P.runMax - P.walkMax));
        while (A.run > 0.075) { A.run -= 0.075; fx.runPuff(pl.x, pl.y, dir, 0.5 + strength * 0.6); }
      } else A.run = 0;
      if (pl.skid && pl.grounded) { A.skid += dt; while (A.skid > 0.028) { A.skid -= 0.028; fx.skidSmoke(pl.x, pl.y, dir); } } else A.skid = 0;
    }
    if (S.goalT >= 0 && S.goalT < 2.6) {
      S.goalT += dt; A.conf += dt;
      const CONF = [PALETTE.heroScarf, PALETTE.gold, PALETTE.jade, PALETTE.flowerOrange, PALETTE.flowerMagenta, 0xfff4d8];
      while (A.conf > 0.05) {   // confetti + leaves raining in from just above the frame
        A.conf -= 0.05;
        const i = fx.emit(6, cam.focus.x + (Math.random() - 0.5) * 20, cam.focus.y + 6.5, 0.3 + Math.random(), (Math.random() - 0.5) * 2, -1 - Math.random() * 2, 2.6, 0.22, 0.18, CONF[(Math.random() * CONF.length) | 0]);
        if (i >= 0) { fx.grav[i] = 2.5; fx.drag[i] = 1.2; fx.flut[i] = 1.5 + Math.random(); fx.vr[i] = (Math.random() - 0.5) * 12; fx.aspect[i] = 0.6; }
        if (Math.random() < 0.3) fx.leaves(cam.focus.x + (Math.random() - 0.5) * 20, cam.focus.y + 6, 1, 0.5);
      }
    }
  });
}
