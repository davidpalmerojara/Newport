/**
 * The workspace desk shared by `pantalla`, `taller` and `cierre`: where Mara
 * sits, what she types on, the laptop lid she closes, and the path to the arch
 * of the closing space. Mara's actions are time-based (src/mara); until
 * `mara.scrub()` lands the scroll beats trigger them at thresholds and jump
 * back to a rest pose when scrolled in reverse (see `toPhase`).
 */
import { maraHolder, resetPosture, takeMara } from './mara.js';

// Desk-local points of production/mara-workspace.js (placeholder diorama).
const SEAT = [-.29, .576, -.45];
const SCREEN = [-.24, 1.36, .56];
const LAMP = [.425, 1.69, .72];
const LID_CLOSED = -1.48;

let set = null;
let phase = null; // 'typing' | 'closing' | 'closed' | 'standing' | 'walking' | 'arrived'
let token = 0;

export function deskSet(ctx) {
  if (set) return set;
  const T = ctx.three;
  const ws = ctx.assets.live?.workspaceParts();
  if (!T || !ws) return null;
  ws.scene.updateMatrixWorld(true);
  const at = xyz => ws.desk.localToWorld(new T.Vector3(...xyz));
  const floor = [];
  let arch = null;
  ws.scene.traverse(object => {
    if (object.isMesh && object.name.startsWith('Excavated_bedrock')) floor.push(object);
    if (!arch && /ruin_arch/i.test(object.name)) arch = object;
  });
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  const groundAt = (x, z) => {
    ray.ray.origin.set(x, 2, z);
    return ray.intersectObjects(floor, false)[0]?.point.y ?? 0;
  };
  // The laptop follows the socket convention of docs/MARA.md for closeLaptop:
  // a `Lid` node and a SOCKET_Lid on its top edge (palm towards the lid).
  const { lid, laptop, lidOpen } = ws;
  lid.name = 'Lid';
  if (!lid.getObjectByName('SOCKET_Lid')) {
    const socket = new T.Object3D();
    socket.name = 'SOCKET_Lid';
    socket.position.set(0, .44, -.03);
    socket.rotation.y = Math.PI;
    lid.add(socket);
  }
  laptop.userData.setLid = f => { lid.rotation.x = lidOpen + (LID_CLOSED - lidOpen) * f; };
  const yaw = ws.desk.rotation.y;
  const archWorld = arch ? arch.getWorldPosition(new T.Vector3()) : at([-1.0, 0, -.06]);
  // Where she stops: in front of the arch, on the open floor side, facing it.
  const stop = archWorld.clone().add(new T.Vector3(.95, 0, .35));
  stop.y = groundAt(stop.x, stop.z);
  set = {
    ws, yaw, groundAt, laptop, lid, lidOpen,
    seat: at(SEAT), screen: at(SCREEN), lamp: at(LAMP),
    keys: { L: ws.desk.localToWorld(ws.leftKeys.clone()), R: ws.desk.localToWorld(ws.rightKeys.clone()) },
    arch: archWorld, stop,
  };
  return set;
}

export const deskPhase = () => phase;

/** Fast-forward Mara's simulation (deterministic: same steps every time). */
function settle(mara, seconds) {
  for (let t = 0; t < seconds; t += 1 / 30) mara.update(1 / 30);
}

/** Put Mara at the desk. instant=true: already seated and typing (jumps, reverse scroll). */
export function seat(ctx, { instant = false } = {}) {
  const s = deskSet(ctx);
  const mara = ctx.mara;
  if (!s || !mara) return false;
  const id = ++token;
  resetPosture(mara);
  takeMara('desk');
  s.ws.scene.add(mara.object3d);
  mara.object3d.visible = true;
  mara.setGround(s.groundAt);
  s.laptop.userData.setLid(0);
  const T = ctx.three;
  const front = new T.Vector3(Math.sin(s.yaw), 0, Math.cos(s.yaw));
  const stand = s.seat.clone().addScaledVector(front, .45);
  stand.y = s.groundAt(stand.x, stand.z);
  mara.teleport(stand, s.yaw);
  const sitting = mara.play('sitDown', { seat: s.seat, yaw: s.yaw, screen: s.screen });
  if (instant) settle(mara, 3.2);
  phase = 'typing';
  sitting.then(result => { if (!result.interrupted && id === token) typeLoop(ctx, id); });
  return true;
}

async function typeLoop(ctx, id) {
  const mara = ctx.mara;
  const s = set;
  for (let i = 0; id === token && phase === 'typing'; i++) {
    const result = await mara.play('type', { keys: s.keys, screen: s.screen, duration: 5 + (i % 2) * 2.5 });
    if (result.interrupted || id !== token) return;
    const pause = await (i % 3 === 1 ? mara.play('glance', { target: s.lamp, hold: .8 }) : mara.play('think', {}));
    if (pause.interrupted || id !== token) return;
  }
}

/** Is Mara at this desk (and not taken by another scene since)? */
export function atDesk() {
  return phase !== null && maraHolder() === 'desk';
}

/**
 * Closing sequence, driven by scroll thresholds: closeLaptop → standUp →
 * walkTo the arch. `onPhase` reports progress (taller.cerrar → cierre).
 */
export async function leaveDesk(ctx, onPhase = () => {}) {
  const mara = ctx.mara;
  const s = set;
  if (!s || phase !== 'typing') return;
  const id = ++token;
  const step = async (name, opts, next) => {
    phase = name;
    onPhase(name);
    const result = await mara.play(next, opts);
    return !result.interrupted && id === token;
  };
  if (!(await step('closing', { laptop: s.laptop }, 'closeLaptop'))) return;
  if (!(await step('standing', {}, 'standUp'))) return;
  if (!(await step('walking', { point: s.stop, speed: .8, face: Math.atan2(s.arch.x - s.stop.x, s.arch.z - s.stop.z) }, 'walkTo'))) return;
  phase = 'arrived';
  onPhase('arrived');
  mara.setLandmarks([{ position: s.arch.clone().setY(s.arch.y + 1.2), weight: 3 }]);
  mara.play('idle', {});
}

/** Run Mara's simulation ahead by `seconds`, letting action promises chain (jumps). */
export async function fastForward(ctx, seconds) {
  const mara = ctx.mara;
  for (let t = 0, i = 0; t < seconds; t += 1 / 30, i++) {
    mara.update(1 / 30);
    if (i % 6 === 5) await Promise.resolve();
  }
}
