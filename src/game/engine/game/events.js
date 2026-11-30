// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/events.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// Tiny synchronous event bus. Gameplay emits; audio, FX and UI subscribe (keeps modules decoupled).
export class Events {
  constructor() { this.map = new Map(); }
  on(name, fn) {
    if (!this.map.has(name)) this.map.set(name, new Set());
    this.map.get(name).add(fn);
    return () => this.map.get(name)?.delete(fn);
  }
  emit(name, payload) {
    const s = this.map.get(name);
    if (s) for (const fn of [...s]) fn(payload);
    const any = this.map.get('*');
    if (any) for (const fn of [...any]) fn({ name, payload });
  }
  clear() { this.map.clear(); }
}

/** Canonical event names. Payloads always include world {x, y} when spatial. */
export const EV = {
  JUMP: 'jump',                 // {x,y, kind:'ground'|'wall'|'spring'|'double'|'liana'|'pop'}  liana = rope launch (once per
                                //   launch) · pop = the raft's buoyancy POP (docs/LEVEL_1_4.md §3.6)
  LAND: 'land',                 // {x,y, impact:number(0..1)}
  SKID: 'skid',                 // {x,y, dir}
  STEP: 'step',                 // {x,y} footstep (run cycle)
  WALL_SLIDE: 'wallSlide',      // {x,y, dir, active:boolean}
  GROUND_POUND: 'groundPound',  // {x,y, phase:'start'|'land'|'bounce', impact?:number}  start = mid-air spin/hang,
                                //   land = slam impact (also emits LAND impact 1), bounce = slammed an enemy
  GLIDE: 'glide',               // {x,y, active:boolean}
  LIANA: 'liana',               // {x,y, phase, id, …} swingable rope (docs/LIANA_SPEC.md §12). phase / extra fields:
                                //   grab {speed01,hx,hy} · launch {top,perfect,speed,d} · drop {kind:'jump'|'tip'} ·
                                //   fray {fray01,nx,ny} · snap {ax,ay} · bump · dismount · creak {amp} · restore
  SLAB: 'slab',                 // {x,y, w, id, phase, by?} crumbling slab (docs/LEVEL_1_3.md §3.12); x = centre of its top.
                                //   crack {by:'mara'|'thornback'|'guardian'|'impact'|'link'|'pound'} · groan · fall {rider} ·
                                //   shatter {drop} · splash · crush {enemy} · reform · back
  RAFT: 'raft',                 // {x,y, w, id, phase, by?} raft on the current (docs/LEVEL_1_4.md §3.12); x = deck centre.
                                //   castoff {by:'mara'|'bump'} · board {impact} · dunk · bump {other} · tip · fall {drop} ·
                                //   plunge · surface · wash {enemy} · ashore · strand · restock
  SEAL: 'seal',                 // {x,y, id, phase, …} Sun Seal (docs/LEVEL_1_6.md §3.7); x = the disc's centre, y = its top.
                                //   strike {by:'pound'|'slab', again, time} · warn · end · move {block, stone, lit} ·
                                //   close {block, lit} (stone is solid again) · wait {block} (stone waits: something overlaps)
  BOSS: 'boss',                 // {x,y, phase, hp, hpMax, …} the boss (docs/BOSS_1.md §4, §12-14); phase = the event:
                                //   intro · slam · hit · defeat · clearReady · phase {n} (a new fight phase: the HUD bar,
                                //   the Explorer phase checkpoint) · … (the Warden's own beats, §13.2 / §14)
  COIN: 'coin',                 // {x,y, total}
  GEM: 'gem',                   // {x,y, index, total}  (3 big "Sun Petals" per level)
  BLOCK_HIT: 'blockHit',        // {x,y, content:'coin'|'powerup'|'empty'}
  BLOCK_BREAK: 'blockBreak',    // {x,y}
  STOMP: 'stomp',               // {x,y, enemy, combo, armored?}  armored = bounced off an invulnerable enemy / boss part
  ENEMY_DEFEAT: 'enemyDefeat',  // {x,y, enemy, by:'stomp'|'bump'|'shell'|'crush'|'wash'}  crush = a falling slab (any
                                //   HP) · wash = swept off a raft into deep water
  POWERUP_SPAWN: 'powerupSpawn',// {x,y, kind}
  POWERUP: 'powerup',           // {x,y, kind, mercy?:boolean}  mercy = Sunstone blessing on respawn
  HURT: 'hurt',                 // {x,y, cause:'enemy'|'hazard', hearts?:number}
  DIE: 'die',                   // {x,y, cause:'enemy'|'hazard'|'pit'|'time'|'water'}  water = deep river (respawns like a pit)
  DOOM: 'doom',                 // {x,y, vx,vy}  fall doom (def.fallDoom): the fall can no longer land; DIE 'pit' follows
                                //   0.3 s later (docs/LEVEL_1_2.md §10.6)
  RESPAWN: 'respawn',           // {x,y}
  CHECKPOINT: 'checkpoint',     // {x,y, silent?:boolean}  silent = Explorer section-start checkpoint (no totem)
  ENEMY_ALERT: 'enemyAlert',    // {x,y, enemy, phase:'notice'|'lockon'|'wake'}  an enemy has spotted you ("!")
  ENEMY_ACT: 'enemyAct',        // {x,y, enemy, phase, …} a beast's move, for sound + FX (docs/ENEMIES_W1.md §3.9, §4.9):
                                //   bronzehorn brace · flip · hit · recover · turn · wake · belly · righting · crack ·
                                //   firebelly croak · armed · disarm · puff {kind} · leap {vx} · hop {vx} · land {leap}
  RESCUE: 'rescue',             // {x,y, phase:'start'|'end', fromX?, fromY?}  Helping Breeze pit rescue
  HEARTS: 'hearts',             // {hearts, max, delta}
  HELP_OFFER: 'helpOffer',      // {section, sectionIndex, deaths, options, defaultOption}
  DIFFICULTY: 'difficulty',     // {params}  difficulty/assists (re)applied
  SPRING: 'spring',             // {x,y}
  GOAL: 'goal',                 // {x,y, height01}  flag grabbed, height01 = where on the pole (score)
  LEVEL_START: 'levelStart',    // {id, name}
  LEVEL_CLEAR: 'levelClear',    // {id, coins, gems, idols, idolsTotal, time, timeBonus, timer, elapsed, score}
  SCORE: 'score',               // {x,y, amount, total}  (spawns floating popup)
  LIFE: 'life',                 // {lives}
  TIME_WARN: 'timeWarn',        // {time}
  PAUSE: 'pause',               // {paused:boolean}
  UI_MOVE: 'uiMove', UI_CONFIRM: 'uiConfirm', UI_BACK: 'uiBack',
  SHAKE: 'shake',               // {amount, duration}
  HITSTOP: 'hitstop',           // {duration}
  SOUND_CUE: 'soundCue',        // {name, cls, x, y} a tell / harm SFX was called (captions, edge marks, haptics: AUDIO_W1 §4.9)
};
