// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/game/game.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
//
// Game session: owns the three.js scene for a level, the simulation (player / entities / camera) and bridges gameplay
// events to FX. Trimmed for the portfolio level: no rafts / rivers, crumbling slabs, Sun Seals, boss, enemies, relic
// blocks, power-ups, help offers, sections, timer, lives or score screens; the difficulty is the game's Explorer preset,
// frozen below (with its Helping Breeze pit rescue). The hero comes from a factory (src/game/hero.js) so the portfolio
// can hand in its shared Mara.
import * as THREE from 'three';
import { Events, EV } from './events.js';
import { parseLevel } from './tilemap.js';
import { buildLevelScene } from './levelBuilder.js';
import { Player, P, FALL_DOOM } from './player.js';
import { LIANA } from './liana.js';
import { GameCamera } from './camera.js';
import { Coin, Checkpoint, Goal, spawnExtra } from './entities/index.js';
import { SUN_TOTEM } from '../actors/totems.js';
import { createBlobShadow } from '../actors/props.js';
import { updateSharedUniforms } from '../render/materials.js';
import { lianaHandDrop } from '../render/liana.js';
import * as A from '../art/assets.js';

const SIM_DT = 1 / 120;   // engine/loop.js fixedDt (render interpolation)
const NULL_INPUT = Object.freeze({ axisX: () => 0, held: () => false, pressed: () => false });

/** resolveDifficulty('explorer', { guideTrail: false, helpOffers: false }) of src/game/difficulty.js, frozen (the
 *  portfolio has no menus), minus the Sunstone restore (there are no power-ups in this level). */
export const DIFF = Object.freeze({
  preset: 'explorer', gameSpeed: 1, timer: false, timeLimit: null, maxHearts: 3, heartsMode: true, heartRegenDelay: 10,
  oneHit: false, invincible: false, hurtInvulnMul: 1.25, pitRescue: true, pitRescueY: -2, pitRescueHeartCost: 0,
  rescueDuration: 1, rescueInvuln: 1.5, lives: 5, infiniteLives: true, enemySpeedMul: 0.8, enemySightMul: 0.8,
  enemyTelegraphMul: 1.35, enemyHpBonus: 0, coyoteMul: 1.5, bufferMul: 1.4, lianaGrabMul: 1.25, frayMul: 1.35,
  crumbleMul: 1.35, checkpoints: 'all', extraHazards: false, scoreMul: 1, helpOffers: false, respawnPower: false,
  mercyPowerAfterDeaths: null, guideTrail: false,
});

/** src/game/difficulty.js isSafeSpot: standing on solid ground (both feet), no solid / hazard around her body. */
function isSafeSpot(map, x, y, halfW = 0.31) {
  const ty = Math.floor(y - 0.01), fy = Math.floor(y + 0.01);
  const sup = (tx) => (map.isSolid(tx, ty) && !map.isCrumble?.(tx, ty)) || map.isOneWay(tx, ty);
  if (!sup(Math.floor(x - halfW)) || !sup(Math.floor(x + halfW))) return false;
  const tx = Math.floor(x);
  for (let dy = 0; dy < 2; dy++) {
    if (map.isSolid(tx, fy + dy)) return false;
    for (let dx = -1; dx <= 1; dx++) if (map.isHazard(tx + dx, fy + dy) || map.isHazard(tx + dx, ty)) return false;
  }
  return true;
}

export class Game {
  /** @param {{renderer:THREE.WebGLRenderer, R:object, input:object, fx?:object, makeHero:()=>Promise<object>}} o */
  constructor({ renderer, R, input, fx, makeHero }) {
    this.renderer = renderer; this.R = R; this.input = input; this.fx = fx; this.makeHero = makeHero;
    this.diff = DIFF;
    this.events = new Events();
    this.scene = new THREE.Scene();
    this.camera = new GameCamera(16 / 9);
    this.entities = [];
    this.t = 0;
    this.state = 'play';
    this.cutscene = false;
    this.stats = { coins: 0, coinsLevel: 0, hearts: 3, maxHearts: 3, rescues: 0, elapsed: 0, falls: 0 };
  }

  async load(levelDef) {
    this.level = parseLevel(levelDef);
    this.map = this.level.map;
    this.stats.hearts = this.stats.maxHearts = this.diff.maxHearts;
    // the Blender kit: only the props this level lists (+ the bridge plank when it has one-way tiles)
    // (temple_stepped only marks where the environment builds the Sun Temple's silhouette: its kit model stays hidden)
    const names = new Set((levelDef.props ?? []).map((p) => p.name).filter((n) => A.ASSET_NAMES.includes(n) && n !== 'temple_stepped'));
    if (levelDef.map.some((r) => r.includes('='))) names.add('rope_bridge_segment');
    await A.loadAssets([...names]);
    this.assets = { has: (n) => A.hasAsset(n), clone: (n) => A.cloneAsset(n) };
    const built = await buildLevelScene(this, this.level, { tier: this.R.tierName });
    this.updaters = built.updaters;
    const s = this.level.start;
    this.checkpoint = { x: s.x, y: s.y };
    this.safeGround = { x: s.x, y: s.y }; this.safeT = 0;
    this.player = new Player(this, s.x, s.y);
    this.hero = await this.makeHero();   // (src/game/hero.js: the shared Mara, taken into this scene by hero.claim)
    this.heroShadow = createBlobShadow(1.0);
    this.scene.add(this.heroShadow);
    for (const sp of this.level.spawns) {
      let e = null;
      switch (sp.ch) {
        case 'o': e = new Coin(this, sp); break;
        case 'K': e = new Checkpoint(this, sp); break;
        case 'G': e = new Goal(this, sp); break;
        default: e = spawnExtra(this, sp);   // glyph signs, lianas (entities/index.js)
      }
      if (e) this.addEntity(e);
    }
    for (const e of this.entities) { e.spawnAt = { x: e.x, y: e.y }; if (e instanceof Goal) e.bannerY0 = e.banner.position.y; }
    this.allEntities = [...this.entities];                  // (portfolio) resetLevel() brings every one back
    this.lianas = this.entities.filter((e) => e.isLiana);   // swingable ropes (Player.tryGrabLiana scans these)
    this.coinCount = this.entities.filter((e) => e instanceof Coin).length;
    this.camera.snap(this.player, this.level);
    this.wireEvents();
    this.fx?.attach?.(this);
    this.R.setupPost?.(this.scene, this.camera.cam);
    this.events.emit(EV.LEVEL_START, { id: levelDef.id, name: levelDef.name });
  }

  addEntity(e) { this.entities.push(e); this.scene.add(e.obj); }

  wireEvents() {
    const ev = this.events;
    ev.on(EV.DIE, (p) => this.onDeath(p));
    ev.on(EV.SHAKE, (p) => this.camera.shake(p.amount ?? 0.2));
    ev.on(EV.RESPAWN, () => { for (const e of this.lianas ?? []) e.reset(); });
  }

  // ---------- gameplay API used by entities ----------
  collectCoin(x, y, fromBlock = false) {
    this.stats.coins++; this.stats.coinsLevel++;
    this.events.emit(EV.COIN, { x, y, total: this.stats.coins, fromBlock });
  }
  loseHeart() {
    this.stats.hearts--;
    this.events.emit(EV.HEARTS, { hearts: this.stats.hearts, max: this.stats.maxHearts, delta: -1 });
  }
  addScore() {}
  stomp() {}
  onHeadBump(tx, ty) { this.events.emit(EV.BLOCK_HIT, { x: tx + 0.5, y: ty, content: 'solid' }); }
  setCheckpoint(x, y) {
    this.checkpoint = { x, y }; this.safeGround = { x, y };
    this.events.emit(EV.CHECKPOINT, { x, y });
  }
  restorePower() { return false; }
  reachGoal(goal, h01) {
    if (this.player.liana) this.player.leaveLiana('goal');
    this.state = 'clear';
    const p = this.player;
    this.events.emit(EV.GOAL, { x: goal.x, y: p.y, height01: h01, goalY: goal.y });
    this.clearT = 0;
    this.goal = goal;
    this.slideV = Math.min(0, p.vy);   // continuous grab: keep her falling speed, then settle into the slide
  }
  onDeath(p) {
    this.state = 'dead';
    this.deadT = 0;
    this.player.vy = 14;
    this.deathCause = p?.cause;
    this.respawnDelay = this.deathCause === 'pit' || this.deathCause === 'water' ? 0.9 : 1.4;
  }
  respawn() {
    const p = this.player;
    p.resetMotion?.();
    p.x = p.px = this.checkpoint.x; p.y = p.py = this.checkpoint.y + 0.01; p.vx = p.vy = 0; p.dead = false; p.power = 0; p.invulnT = 1;
    this.stats.hearts = this.diff.maxHearts; this.safeGround = { ...this.checkpoint };
    this.camera.snap(p, this.level);
    this.state = 'play';
    this.events.emit(EV.RESPAWN, { x: p.x, y: p.y });
  }

  // ---------- (portfolio) restart in place and skip to the end, without rebuilding the scene ----------
  /** Everything back to the level's first frame: coins, totems, ropes, stats, a fresh player at the start. */
  resetLevel() {
    const s = this.level.start;
    for (const e of this.allEntities) {
      e.x = e.px = e.spawnAt.x; e.y = e.py = e.spawnAt.y;
      if (e instanceof Coin) { e.dead = false; e.popT = -1; if (!e.obj.parent) this.scene.add(e.obj); }
      else if (e instanceof Checkpoint) { e.active = false; }
      else if (e instanceof Goal) { e.taken = false; e.banner.position.y = e.bannerY0; }
      else if (e.isLiana) e.reset();
    }
    this.entities = [...this.allEntities];
    Object.assign(this.stats, { coins: 0, coinsLevel: 0, hearts: this.diff.maxHearts, rescues: 0, elapsed: 0, falls: 0 });
    this.state = 'play'; this.goal = null; this.clearT = 0; this.clearStillT = null; this.victoryT = null; this.clearedEmitted = false;
    this.rescueTo = null;
    this.checkpoint = { x: s.x, y: s.y }; this.safeGround = { x: s.x, y: s.y }; this.safeT = 0;
    this.player = new Player(this, s.x, s.y);
    this.hero.resetSecondary?.();
    if (this.fx) this.fx.n = 0;
    this.camera.snap(this.player, this.level);
  }
  /** Skip: she stands at the platform's edge by the long rope, in the victory pose (no gameplay events). */
  finishAtEdge() {
    const goal = this.allEntities.find((e) => e instanceof Goal);
    const p = this.player;
    if (p.liana) p.leaveLiana('goal');
    p.resetMotion?.();
    if (goal) { goal.taken = true; this.goal = goal; }
    const x = this.level.def.clearStopX ?? goal?.x ?? p.x, y = goal?.y ?? p.y;
    p.x = p.px = x; p.y = p.py = y; p.vx = p.vy = 0; p.grounded = true; p.facing = 1; p.dead = false;
    this.state = 'clear'; this.clearT = 2; this.clearStillT = 2; this.victoryT = 2; this.clearedEmitted = true;
    this.camera.snap(p, this.level);
    for (const e of this.lianas) e.step(1 / 120);
  }

  // ---------- Helping Breeze (pit rescue) ----------
  isTempStone() { return false; }
  isDeadEnd() { return false; }
  trackSafeGround(dt) {
    const p = this.player;
    this.safeT = p.grounded ? this.safeT + dt : 0;
    if (this.safeT < 0.15 || !isSafeSpot(this.map, p.x, p.y)) return;
    this.safeGround.x = p.x; this.safeGround.y = p.y;
  }
  /** Called by Player when the feet drop below diff.pitRescueY. Returns true when the rescue took over. */
  startRescue(p, o = null) {
    if ((!this.diff.pitRescue && !o?.to) || this.state !== 'play') return false;
    this.state = 'rescue'; this.rescueT = 0; this.rescueFrom = { x: p.x, y: p.y };
    if (o?.to) this.rescueTo = o.to;
    p.resetMotion?.(); p.dead = false;
    const to = this.rescueTo ?? this.safeGround;
    this.stats.falls++;
    this.events.emit(EV.RESCUE, { phase: 'start', x: to.x, y: to.y, fromX: p.x, fromY: p.y });
    return true;
  }
  stepRescue(dt) {
    const p = this.player, d = this.diff, a = this.rescueFrom, b = this.rescueTo ?? this.safeGround;
    this.rescueT += dt;
    const t = Math.min(1, this.rescueT / d.rescueDuration), k = t * t * (3 - 2 * t);
    p.px = p.x; p.py = p.y;
    p.x = a.x + (b.x - a.x) * k; p.y = a.y + (b.y + 0.4 - a.y) * k + Math.sin(k * Math.PI) * 2.5;
    p.vx = (p.x - p.px) / dt; p.vy = (p.y - p.py) / dt;          // for the rig's air pose / scarf only
    if (Math.abs(b.x - a.x) > 0.05) p.facing = Math.sign(b.x - a.x);
    p.grounded = false;
    if (t < 1) return;
    p.x = p.px = b.x; p.y = p.py = b.y; p.vx = p.vy = 0; p.grounded = true;
    p.invulnT = d.rescueInvuln;
    this.rescueTo = null;
    this.stats.rescues++;
    this.state = 'play';
    this.events.emit(EV.RESCUE, { phase: 'end', x: b.x, y: b.y });
  }

  // ---------- simulation ----------
  step(dt) {
    for (const e of this.entities) { e.px = e.x; e.py = e.y; }
    this.t += dt;
    if (this.state === 'play') {
      this.player.step(dt, this.cutscene ? NULL_INPUT : this.input);
      if (this.state === 'rescue') { this.camera.update(dt, this.player, this.level); this.fx?.step?.(dt); return; }
      for (const e of this.entities) if (!e.dead) e.step(dt);
      if (this.entities.some((e) => e.dead)) this.entities = this.entities.filter((e) => !e.dead);
      this.stats.elapsed += dt;
      this.trackSafeGround(dt);
    } else if (this.state === 'rescue') {
      this.stepRescue(dt);
    } else if (this.state === 'dead') {
      this.deadT += dt;
      const p = this.player;
      if (this.deadT > 0.35) { p.vy -= 40 * dt; p.y += p.vy * dt; }
      if (this.deadT > (this.respawnDelay ?? 1.4)) this.respawn();
    } else if (this.state === 'clear') {
      this.clearT += dt;
      const p = this.player, gl = this.goal;
      p.px = p.x; p.py = p.y;                                  // (render interpolation: player.step does not run here)
      if (this.clearT < 1.2) {                                 // slide down the totem from where she grabbed it
        const dx = gl.x - 0.45 - p.x;
        p.x += Math.abs(dx) < 0.005 ? dx : dx * (1 - Math.exp(-dt / 0.04));
        const top = gl.y + SUN_TOTEM.grab + 0.3, cap = p.y > top ? 16 : 7;
        this.slideV = Math.max(-cap, (this.slideV ?? 0) - dt * (p.y > top ? 60 : 40));
        p.y = Math.max(gl.y, p.y + this.slideV * dt);
        p.vx = 0; p.vy = 0; p.grounded = p.y <= gl.y + 0.01;
      } else {
        // (portfolio) then walk to the rope at the platform's edge and stop there: the page's liana beat starts from it
        const stopX = this.level.def.clearStopX ?? Infinity;
        p.vx = p.x < stopX - 0.02 ? Math.min(4.2, (stopX - p.x) * 5 + 0.6) : 0;
        p.x = Math.min(stopX, p.x + p.vx * dt);
        p.y = Math.max(gl.y, p.y - dt * 9); p.grounded = p.y <= gl.y + 0.01; p.facing = 1;
        if (p.vx === 0 && this.clearStillT == null) this.clearStillT = this.clearT;
      }
      for (const e of this.entities) if (!e.dead && e instanceof Goal) e.step(dt);
      for (const e of this.lianas) e.step(dt);   // (portfolio) the ropes keep swaying / waking up: the long one is the exit
      if (this.clearStillT != null && this.clearT - this.clearStillT > 0.15 && !this.clearedEmitted) {
        this.clearedEmitted = true;
        this.victoryT = this.clearT;
        this.events.emit(EV.LEVEL_CLEAR, { id: this.level.def.id, coins: this.stats.coinsLevel, coinsTotal: this.coinCount,
          elapsed: +this.stats.elapsed.toFixed(2), falls: this.stats.falls });
      }
    }
    this.camera.update(dt, this.player, this.level);
    this.fx?.step?.(dt);
  }

  /** Pose the hero, entities and environment for this frame (no draw). */
  pose(alpha, frameDt) {
    const p = this.player;
    const t = this.t - (1 - alpha) * SIM_DT;
    this.renderT = t;
    this.camera.interpolate(alpha);
    const x = THREE.MathUtils.lerp(p.px, p.x, alpha), y = THREE.MathUtils.lerp(p.py, p.y, alpha);
    if (!this.hero.claimed) { this.heroShadow.visible = false; this.poseWorld(alpha, frameDt, t); return; }
    // liana swing (LIANA_SPEC §8.1): the rig tilts about her hands by φ
    const phi = p.pvisTh + (p.visTh - p.pvisTh) * alpha;
    if (phi !== 0) {
      const cy = y + P.height / 2;
      let rx = x - LIANA.bodyMid * Math.sin(phi), ry = cy + LIANA.bodyMid * Math.cos(phi) - LIANA.handY;
      const ct = this.t - p.lianaCatchT;
      if (ct < 0.4) { const k = Math.exp(-ct / 0.06); rx += p.lianaSnapX * k; ry += p.lianaSnapY * k; }
      const drop = lianaHandDrop(p, t);
      if (drop) { rx += drop * Math.sin(phi); ry -= drop * Math.cos(phi); }
      this.hero.root.position.set(rx, ry, 0);
    } else this.hero.root.position.set(x, y, 0);
    const doom = p.doomT >= 0 ? (this.state === 'dead' ? 1 : Math.min(1, (p.doomT + alpha * SIM_DT) / FALL_DOOM.fade)) : 0;
    if (doom > 0) { this.hero.root.position.y -= 0.8 * doom; this.hero.root.scale.setScalar(1 - 0.7 * doom * doom); }
    else if (this.hero.root.scale.x !== 1) this.hero.root.scale.setScalar(1);
    this.hero.setFacing(p.facing);
    const blink = p.invulnT > 0 && Math.sin(t * 40) > 0;
    this.hero.root.visible = !this.hideHero && !blink && doom < 1;
    const anim = p.animState(this.state === 'dead', this.victoryT != null ? 'victory' : undefined);
    anim.swingTh = phi;
    this.hero.update(frameDt, anim);
    let gy = Math.floor(p.y + 0.01);
    while (gy > -3 && !this.map.isSolid(Math.floor(p.x), gy - 1) && !this.map.isOneWay(Math.floor(p.x), gy - 1)) gy--;
    this.heroShadow.visible = !this.hideHero && gy > -3 && this.state !== 'dead' && !(p.doomT >= 0);
    this.heroShadow.position.set(x, gy + 0.03, 0.1);
    const h = Math.max(0, p.y - gy);
    this.heroShadow.scale.setScalar(Math.max(0.35, 1 - h * 0.08));
    this.heroShadow.material.opacity = Math.max(0.25, 1 - h * 0.1);
    this.poseWorld(alpha, frameDt, t);
  }
  /** Entities, environment, shared uniforms and particles for this frame. */
  poseWorld(alpha, frameDt, t) {
    for (const e of this.entities) e.sync(alpha, t);
    for (const u of this.updaters) u(t, frameDt);
    updateSharedUniforms(this.camera.cam, this.sunDir, t);
    this.hero.updateUniforms?.(this.camera.cam, this.sunDir, t);
    this.fx?.render?.(alpha, frameDt, this.camera.cam);
  }

  render(alpha, frameDt) {
    this.pose(alpha, frameDt);
    this.R.render(this.scene, this.camera.cam);
  }

  resize(w, h) { this.camera.setAspect(w / h); }

  dispose() {
    try { this.env?.dispose?.(); } catch (e) { console.warn('[env] dispose', e); }
    this.events.clear();
    this.fx?.clear?.();
    const owned = this.hero?.claimed;
    this.hero?.release?.();
    if (owned && this.hero.root.parent === this.scene) this.scene.remove(this.hero.root);
    this.R?.disposeScene?.(this.scene);
    this.scene.clear();
  }
}
