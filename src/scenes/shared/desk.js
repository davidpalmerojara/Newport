/**
 * The workspace (assets/models/diorama-workspace.glb + laptop, stool, lamp)
 * shared by `pantalla`, `taller` and `cierre`, and Mara at its desk.
 *  - typing (taller, pantalla): free-running `type` / `think` / `glance` (play)
 *  - leaving (cierre, taller.cerrar): one scroll-driven, reversible scrub
 *    sitDown{instant} → closeLaptop → standUp → walkTo WALK_exit
 */
import { once } from '../../core/loader.js';
import { loadMara, maraHolder, rimFor, takeMara } from './mara.js';
import { DIORAMA_MARA_SCALE, THREE, loadDiorama, loadProp } from './dioramas.js';

let mode = null; // 'typing' | 'scrub' | null
let token = 0;

export const loadWorkspace = once(async ctx => {
  const [ws, laptop, stool, lamp] = await Promise.all([
    loadDiorama(ctx, 'workspace'), loadProp('laptop'), loadProp('stool'), loadProp('lamp'),
  ]);
  const put = (object, key) => {
    object.position.copy(ws.anchor(key));
    ws.scene.add(object);
  };
  put(laptop, 'LAPTOP');
  put(stool, 'STOOL');
  put(lamp, 'LAMP');
  ws.scene.updateMatrixWorld(true);
  const bulb = lamp.getObjectByName('LAMP_BULB');
  if (bulb) {
    const light = new THREE.PointLight('#ffc07a', 3, 4, 2);
    light.position.copy(bulb.getWorldPosition(new THREE.Vector3()));
    ws.scene.add(light);
  }
  const lid = laptop.getObjectByName('Lid');
  const lidOpen = -.35;
  lid.rotation.x = lidOpen;
  let screen = null;
  laptop.getObjectByName('SCREEN')?.traverse(object => { if (!screen && object.isMesh) screen = object; });
  const seatNode = stool.getObjectByName('SOCKET_Seat');
  const seat = seatNode ? seatNode.getWorldPosition(new THREE.Vector3()) : ws.anchor('STOOL').setY(.46);
  const exit = ws.anchor('WALK_exit');
  exit.y = 0;
  laptop.userData.setLid = f => { lid.rotation.x = lidOpen + (Math.PI / 2 - lidOpen) * f; };
  return {
    ...ws, laptop, lid, lidOpen, screen, screenMaterial: screen?.material, seat,
    // The user sits on the laptop's +Z side, facing −Z (yaw π).
    yaw: Math.PI,
    stand: ws.anchor('MARA_stand'),
    exit,
  };
});

export const workspaceReady = ctx => Promise.all([loadWorkspace(ctx), loadMara(ctx).catch(() => null)]);

/** Bring Mara into the workspace scene (scale and ground of the art dioramas). */
function adopt(ctx, ws) {
  const mara = ctx.mara;
  mara.object3d.scale.setScalar(DIORAMA_MARA_SCALE);
  ws.scene.add(mara.object3d);
  mara.object3d.visible = true;
  mara.setGround(ws.groundAt);
  rimFor(mara, true);
  takeMara('desk');
}

/** Seated and typing (free-running), at once. */
export function typeAtDesk(ctx, ws) {
  if (!ctx.mara) return;
  if (mode === 'typing' && maraHolder() === 'desk') return;
  const mara = ctx.mara;
  const id = ++token;
  adopt(ctx, ws);
  mara.unscrub?.();
  ws.laptop.userData.setLid(0);
  mara.teleport(ws.stand, ws.yaw);
  mode = 'typing';
  mara.play('sitDown', { seat: ws.seat, yaw: ws.yaw, instant: true }).then(async result => {
    for (let i = 0; !result.interrupted && id === token; i++) {
      result = await mara.play('type', { laptop: ws.laptop, duration: 5 + (i % 2) * 2.5 });
      if (result.interrupted || id !== token) return;
      result = await (i % 3 === 1 ? mara.play('glance', { target: ws.anchor('LAMP').add(new THREE.Vector3(0, .45, 0)), hold: .8 }) : mara.play('think', {}));
    }
  });
}

const LEAVE = ws => [
  ['sitDown', { seat: ws.seat, yaw: ws.yaw, instant: true }],
  ['closeLaptop', { laptop: ws.laptop }],
  ['standUp', {}],
  ['walkTo', { point: ws.exit, speed: .85, settle: false }],
];
const leaveOptions = ws => ({ from: { position: ws.stand, yaw: ws.yaw }, key: 'desk-leave', laptop: ws.laptop, onLid: f => ws.laptop.userData.setLid(f) });

/** The closing steps at time t (seconds); returns the sequence duration once baked. */
export function leaveDesk(ctx, ws, t) {
  const mara = ctx.mara;
  if (!mara?.scrub) return null;
  if (mode !== 'scrub' || maraHolder() !== 'desk') {
    ++token;
    adopt(ctx, ws);
    mara.stop?.();
    mode = 'scrub';
  }
  return mara.scrub(LEAVE(ws), t, leaveOptions(ws)).duration;
}

/** Bake the leaving sequence early (no lag on the first scroll). */
export function bakeLeave(ctx, ws) {
  // Call once Mara is in the workspace (the twin copies her scale and ground).
  if (!ctx.mara?.bake || maraHolder() !== 'desk') return null;
  return ctx.mara.bake(LEAVE(ws), leaveOptions(ws));
}

export const deskMode = () => (maraHolder() === 'desk' ? mode : null);
