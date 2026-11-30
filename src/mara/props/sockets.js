// Socket convention shared by every prop Mara holds (see docs/MARA.md § Props).
// A socket is an Object3D named SOCKET_*: its origin is where the centre of the glove's grip goes (the tube the
// curled fingers make); its local −Z points from the palm into the object; its local +X runs along the grip toward
// the thumb / index side. Local +Y only completes the frame (the hand's finger direction is derived per side).
import { Matrix4, Object3D, Vector3 } from 'three';

const _x = new Vector3(), _y = new Vector3(), _z = new Vector3(), _m = new Matrix4();
/** Create a socket at `pos` with the palm facing `palm` and the thumb side along `thumb` (parent space). */
export function makeSocket(name, pos, palm, thumb) {
  const o = new Object3D();
  o.name = name;
  o.position.copy(pos);
  _z.copy(palm).normalize().negate();
  _x.copy(thumb).addScaledVector(_z, -thumb.dot(_z)).normalize();
  _y.crossVectors(_z, _x);
  o.quaternion.setFromRotationMatrix(_m.makeBasis(_x, _y, _z));
  return o;
}
