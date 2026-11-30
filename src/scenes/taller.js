/**
 * taller — #experiencia. Mara works at a laptop among the ruins. With the
 * shared Mara (src/mara) she sits down and alternates type / think / glance at
 * the desk of production/mara-workspace.js; until she is ready, the keyframed
 * actor of live-scene.js types. Phase 2 adds the arrival from the mosaic
 * (pantalla) and taller.cerrar (closeLaptop → standUp → walk to the contact).
 */
import { isMobile } from '../core/util.js';
import { loadLive } from './shared/live.js';
import { loadMara, takeMara, resetPosture } from './shared/mara.js';

let seconds = 0;
let paintedAt = -Infinity;
let working = false;
const slot = () => document.querySelector('.experience-art');

// Desk-local points of production/mara-workspace.js.
const SEAT = [-.29, .576, -.45];
const SCREEN = [-.24, 1.36, .56];
const LAMP = [.425, 1.69, .72];

function deskSet(ctx) {
  const T = ctx.three;
  const ws = ctx.assets.live.workspace();
  if (!ws) return null;
  ws.scene.updateMatrixWorld(true);
  const at = xyz => ws.desk.localToWorld(new T.Vector3(...xyz));
  const floor = [];
  ws.scene.traverse(object => { if (object.isMesh && object.name.startsWith('Excavated_bedrock')) floor.push(object); });
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  const groundAt = (x, z) => {
    ray.ray.origin.set(x, 2, z);
    return ray.intersectObjects(floor, false)[0]?.point.y ?? 0;
  };
  return {
    ws,
    yaw: ws.desk.rotation.y,
    seat: at(SEAT),
    screen: at(SCREEN),
    lamp: at(LAMP),
    keys: { L: ws.desk.localToWorld(ws.leftKeys.clone()), R: ws.desk.localToWorld(ws.rightKeys.clone()) },
    groundAt,
  };
}

async function work(ctx, set) {
  const mara = ctx.mara;
  const stop = result => result?.interrupted;
  const T = ctx.three;
  const front = new T.Vector3(Math.sin(set.yaw), 0, Math.cos(set.yaw));
  const stand = set.seat.clone().addScaledVector(front, .45);
  stand.y = set.groundAt(stand.x, stand.z);
  mara.teleport(stand, set.yaw);
  if (stop(await mara.play('sitDown', { seat: set.seat, yaw: set.yaw, screen: set.screen }))) return;
  for (let i = 0; ; i++) {
    if (stop(await mara.play('type', { keys: set.keys, screen: set.screen, duration: 5 + (i % 2) * 2.5 }))) return;
    const pause = i % 3 === 1 ? mara.play('glance', { target: set.lamp, hold: .8 }) : mara.play('think', {});
    if (stop(await pause)) return;
  }
}

function begin(ctx) {
  if (!ctx.mara || !ctx.three || !ctx.assets.live) return;
  if (!takeMara('taller') && working) return;
  const set = deskSet(ctx);
  if (!set) return;
  working = true;
  resetPosture(ctx.mara);
  set.ws.scene.add(ctx.mara.object3d);
  ctx.mara.setGround(set.groundAt);
  work(ctx, set).catch(error => console.warn('[taller] Mara', error));
}

export default {
  id: 'taller',
  usesMara: true,
  async load(ctx) {
    await loadLive(ctx);
    await loadMara(ctx).catch(() => null);
  },
  enter(ctx) {
    ctx.director.claimCamera('taller');
    ctx.assets.live.configure();
    paintedAt = -Infinity;
    begin(ctx);
  },
  update(ctx, dt) {
    seconds += dt;
    const now = performance.now();
    const { stage } = ctx;
    const node = slot();
    const interval = isMobile() ? 40 : 29;
    if (stage.slot === node && now - paintedAt < Math.max(interval, ctx.quality.paintInterval(isMobile()))) return true;
    paintedAt = now;
    const rect = stage.fit(stage.prepare(node));
    const width = Math.round(Math.min(rect.w * stage.density, isMobile() ? 520 : 900));
    const actor = working ? 'external' : 'legacy';
    const model = ctx.assets.live.drawWorkspace({ width, seconds, actor });
    if (!model) return false;
    delete stage.canvas.dataset.motion;
    stage.canvas.dataset.scene = 'workspace';
    stage.put(model, rect);
    return true;
  },
  exit() {},
  dispose(ctx) { ctx.stage.attach(null); },
};
