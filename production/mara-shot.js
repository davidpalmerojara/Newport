import { Euler, Group, MathUtils, Quaternion, Vector3 } from 'three';
import { createMaraWalk } from './mara-walk.js';

const { clamp, lerp, smoothstep } = MathUtils;
const up = new Vector3(0, 1, 0);
const right = new Vector3(1, 0, 0);
const departure = .78;
const firstContact = 1.66;
const secondContact = 1.79;
export const maraDuration = 2.42;

// Coordinates are in the exported set. The first two boots stand on the same
// tread, and the lead boot reaches the bedrock one beat before the other.
const stairs = new Vector3(.28, .673, -2.18);
const landing = new Vector3(-.78, -.174, 2.15);
const stairsYaw = -.24;
const landingYaw = .19;
const rootKeys = [
  [0, stairs.toArray(), [0, 0, 0]],
  [.24, [.299, .66, -2.198], [.045, -.23, -.13]],
  [.55, [.305, .48, -2.24], [-.095, -.04, .08]],
  [departure, [.235, .74, -1.94], [-1.085, 2.55, 4.40]],
  [firstContact, [-.72, -.21, 1.93], [-1.085, -4.71, 4.40]],
  [secondContact, [-.78, -.338, 2.115], [0, .06, .34]],
  [2.15, [-.782, -.194, 2.148], [.022, .20, .018]],
  [maraDuration, landing.toArray(), [0, 0, 0]],
];

function rootAt(time, out) {
  const index = rootKeys.findIndex(([t]) => t >= time);
  if (index < 1) return out.copy(index === 0 ? stairs : landing);
  const [start, a, da] = rootKeys[index - 1];
  const [end, b, db] = rootKeys[index];
  const span = end - start;
  const t = (time - start) / span;
  const t2 = t * t;
  const t3 = t2 * t;
  const component = axis =>
    (2 * t3 - 3 * t2 + 1) * a[axis] + (-2 * t3 + 3 * t2) * b[axis]
    + span * ((t3 - 2 * t2 + t) * da[axis] + (t3 - t2) * db[axis]);
  return out.set(component(0), component(1), component(2));
}

function leg(joints, side) {
  const hip = joints.get(`UpperLeg${side}`);
  const shin = joints.get(`LowerLeg${side}`);
  const boot = joints.get(`Foot${side}`);
  const origin = new Vector3();
  const next = new Vector3();
  const direction = new Vector3();
  const wanted = new Vector3();
  const bend = new Vector3();
  const knee = new Vector3();
  const reachable = new Vector3();
  const delta = new Quaternion();
  const world = new Quaternion();
  const parent = new Quaternion();
  const footPitch = new Quaternion();
  const thighLength = hip.node.getWorldPosition(origin).distanceTo(shin.node.getWorldPosition(next));
  const shinLength = shin.node.getWorldPosition(origin).distanceTo(boot.node.getWorldPosition(next));

  function aim(bone, child, target) {
    bone.getWorldPosition(origin);
    child.getWorldPosition(next).sub(origin).normalize();
    wanted.copy(target).sub(origin).normalize();
    delta.setFromUnitVectors(next, wanted);
    bone.getWorldQuaternion(world).premultiply(delta);
    bone.parent.getWorldQuaternion(parent).invert();
    bone.quaternion.copy(parent.multiply(world));
  }

  return (target, forward, yaw, pitch) => {
    for (const joint of [hip, shin, boot]) joint.node.quaternion.copy(joint.rest);
    hip.node.getWorldPosition(origin);
    direction.copy(target).sub(origin);
    const length = clamp(direction.length(), .10, thighLength + shinLength - .002);
    direction.normalize();
    bend.copy(forward).addScaledVector(direction, -forward.dot(direction)).normalize();
    const along = (thighLength ** 2 - shinLength ** 2 + length ** 2) / (2 * length);
    knee.copy(origin).addScaledVector(direction, along)
      .addScaledVector(bend, Math.sqrt(Math.max(0, thighLength ** 2 - along ** 2)));
    reachable.copy(origin).addScaledVector(direction, length);
    aim(hip.node, shin.node, knee);
    aim(shin.node, boot.node, reachable);
    boot.node.parent.getWorldQuaternion(parent).invert();
    world.setFromAxisAngle(up, yaw).multiply(footPitch.setFromAxisAngle(right, pitch)).multiply(boot.basis);
    boot.node.quaternion.copy(parent.multiply(world));
  };
}

// Pose deltas use the character-space convention of the gameplay rig.
export function createMaraShot(model, groundAt, random) {
  const joints = new Map();
  model.updateMatrixWorld(true);
  model.traverse(node => {
    if (!node.isBone) return;
    const basis = node.getWorldQuaternion(new Quaternion());
    joints.set(node.name.replaceAll('.', ''), {
      node, rest: node.quaternion.clone(), basis, inverse: basis.clone().invert(),
    });
  });
  const euler = new Euler();
  const rotation = new Quaternion();
  function pose(name, x, y = 0, z = 0) {
    const joint = joints.get(name);
    if (!joint) return;
    const side = name.endsWith('R') ? -1 : 1;
    rotation.setFromEuler(euler.set(x, side * y, side * z));
    joint.node.quaternion.copy(joint.rest).multiply(joint.inverse).multiply(rotation).multiply(joint.basis);
  }

  const actor = new Group();
  actor.name = 'Mara';
  actor.scale.setScalar(1.24);
  actor.add(model);
  actor.updateMatrixWorld(true);
  const feet = ['L', 'R'].map(side => {
    const lead = side === 'L';
    const start = new Vector3(lead ? .145 : -.145, .121, -.018).applyAxisAngle(up, stairsYaw).add(stairs);
    const end = new Vector3(lead ? .154 : -.14, .14, lead ? .045 : -.105).applyAxisAngle(up, landingYaw).add(landing);
    const contact = lead ? firstContact : secondContact;
    const roll = lead ? .58 : .72;
    const stairsForward = new Vector3(Math.sin(stairsYaw), 0, Math.cos(stairsYaw));
    const toeOff = start.clone().addScaledVector(stairsForward, .156 * (1 - Math.cos(roll)));
    toeOff.y += .156 * Math.sin(roll);
    const from = toeOff.sub(rootAt(departure, new Vector3()));
    const to = end.clone().sub(rootAt(contact, new Vector3()));
    return { side, lead, start, end, contact, roll, stairsForward, from, to, solve: leg(joints, side) };
  });
  const walk = createMaraWalk(landing, landingYaw, feet.map(foot => ({ position: foot.end, yaw: landingYaw })), groundAt, random);
  const target = new Vector3();
  const forward = new Vector3();
  const aimOrigin = new Vector3();
  const aimHand = new Vector3();
  const aimTarget = new Vector3();
  const aimTurn = new Quaternion();
  const aimWorld = new Quaternion();
  const aimParent = new Quaternion();

  function reachHands(left, right, weight = 1, passes = 3) {
    for (const [side, goal] of [['L', left], ['R', right]]) {
      const hand = joints.get(`Hand${side}`).node;
      const shoulder = joints.get(`UpperArm${side}`).node;
      const elbow = joints.get(`LowerArm${side}`).node;
      for (let pass = 0; pass < passes; pass++) {
        for (const joint of [elbow, shoulder]) {
          joint.getWorldPosition(aimOrigin);
          hand.getWorldPosition(aimHand).sub(aimOrigin).normalize();
          aimTarget.copy(goal).sub(aimOrigin).normalize();
          aimTurn.setFromUnitVectors(aimHand, aimTarget);
          joint.getWorldQuaternion(aimWorld).premultiply(aimTurn);
          joint.parent.getWorldQuaternion(aimParent).invert();
          joint.quaternion.slerp(aimParent.multiply(aimWorld), weight);
        }
      }
    }
  }

  function handCenter(out) {
    joints.get('HandL').node.getWorldPosition(out);
    return out.add(joints.get('HandR').node.getWorldPosition(aimHand)).multiplyScalar(.5);
  }

  const leftWrist = new Vector3();
  const rightWrist = new Vector3();
  const hands = ['HandL', 'HandR'].map(name => joints.get(name));
  const deskTurn = new Quaternion();
  const palmDown = new Quaternion().setFromAxisAngle(up, Math.PI)
    .multiply(new Quaternion().setFromAxisAngle(right, -Math.PI / 2));

  function restoreHands() {
    for (const hand of hands) hand.node.quaternion.copy(hand.rest);
  }

  function work(seconds, leftKeys, rightKeys, { open, editing, typing, review }) {
    const read = 1 - typing;
    const pad = 1 - editing;
    const tap = Math.sin(Math.PI * open);
    const breathing = Math.sin(seconds * 1.73);
    const pace = seconds * 11.4 + .9 * Math.sin(seconds * 2.15);
    const leftPress = Math.max(0, Math.sin(pace)) ** 3 * typing;
    const rightPress = Math.max(0, Math.sin(pace * 1.17 + 1.5)) ** 3 * typing;
    const desk = actor.parent;
    const yaw = desk.rotation.y;
    actor.position.set(-.28, -.56 + .004 * breathing, -.39 + .023 * read);
    actor.rotation.set(0, .035, 0);
    forward.set(Math.sin(yaw + .035), 0, Math.cos(yaw + .035));
    pose('Hips', .03, 0, 0);
    pose('Spine', .16 - .035 * read, .021 * breathing, -.017);
    pose('Chest', .10 - .02 * read, -.022, .016 * breathing);
    pose('Head', .065 + .15 * typing + .095 * tap + .02 * Math.sin(seconds * 1.4), .04 * Math.sin(seconds * .8), -.024 - .025 * review);
    for (const foot of feet) {
      pose(`UpperArm${foot.side}`, .19, 0, -.34);
      pose(`LowerArm${foot.side}`, .63);
      target.set(foot.lead ? -.136 : -.434, .122, foot.lead ? .255 : .175);
      foot.solve(desk.localToWorld(target), forward, yaw + (foot.lead ? -.10 : .15), 0);
    }
    for (const part of ['ScarfA', 'ScarfB', 'Pony']) {
      for (let joint = 1; joint <= (part === 'ScarfA' ? 5 : 4); joint++) {
        pose(`${part}${joint}`, .03 * breathing, 0, .018 * Math.sin(seconds * 1.2 - joint * .4));
      }
    }
    leftWrist.copy(leftKeys);
    leftWrist.x += .025 * Math.sin(seconds * 4.38) * typing;
    leftWrist.y += .014 * (1 - leftPress);
    leftWrist.z += .020 * leftPress - .018 * pad;
    rightWrist.copy(rightKeys);
    rightWrist.x += .024 * Math.sin(seconds * 4.9 + 1) * typing + .12 * pad;
    rightWrist.y += .016 * (1 - rightPress) - .018 * tap;
    rightWrist.z += .019 * rightPress - .09 * pad + .012 * tap;
    reachHands(desk.localToWorld(leftWrist), desk.localToWorld(rightWrist), .98, 8);
    deskTurn.setFromAxisAngle(up, yaw);
    [leftPress, rightPress].forEach((press, index) => {
      const hand = hands[index].node;
      aimWorld.setFromAxisAngle(right, .08 + .07 * press).multiply(palmDown).premultiply(deskTurn);
      hand.parent.getWorldQuaternion(aimParent).invert();
      hand.quaternion.copy(aimParent.multiply(aimWorld));
    });
  }

  function move(seconds) {
    const t = clamp(seconds, 0, maraDuration);
    rootAt(t, actor.position);
    actor.rotation.y = lerp(stairsYaw, landingYaw, smoothstep(t, .94, 1.90));
    forward.set(Math.sin(actor.rotation.y), 0, Math.cos(actor.rotation.y));
    const coil = smoothstep(t, .12, .54) * (1 - smoothstep(t, .54, .82));
    const drive = smoothstep(t, .55, .87) * (1 - smoothstep(t, 1.02, 1.39));
    const brace = smoothstep(t, 1.35, 1.77) * (1 - smoothstep(t, 1.79, 2.27));
    const sway = smoothstep(t, .74, 1.11) * (1 - smoothstep(t, 1.24, 1.82));
    const rest = smoothstep(t, 1.92, maraDuration);
    pose('Hips', 0, .04 * rest, -.023 * rest);
    pose('Spine', .39 * coil - .075 * drive + .35 * brace + .02 * rest, -.065 * rest, .048 * rest);
    pose('Chest', .13 * coil + .08 * brace, -.14 * sway + .045 * rest, -.075 * sway - .018 * rest);
    pose('Head', .10 * (1 - smoothstep(t, .24, .50)) - .26 * coil - .09 * drive - .16 * brace,
      .10 * smoothstep(t, 1.65, 2.27));
    for (const foot of feet) {
      const { side, lead } = foot;
      pose(`UpperArm${side}`, (lead ? .58 : .49) * coil - (lead ? 1.00 : .65) * drive - .31 * brace,
        .13 * sway, -.50 + (lead ? .27 : .49) * drive + .28 * brace);
      pose(`LowerArm${side}`, .13 + (lead ? .72 : .52) * drive + .34 * brace + (lead ? .045 : -.04) * rest);
    }
    for (const part of ['ScarfA', 'ScarfB', 'Pony']) {
      const sign = part === 'ScarfB' ? -.7 : 1;
      for (let joint = 1; joint <= (part === 'ScarfA' ? 5 : 4); joint++) {
        const lag = joint * .032;
        const lift = smoothstep(t, .70 + lag, 1.00 + lag) * (1 - smoothstep(t, 1.20 + lag, 1.61 + lag));
        const rebound = smoothstep(t, 1.64 + lag, 1.82 + lag) * (1 - smoothstep(t, 1.92 + lag, 2.22 + lag));
        pose(`${part}${joint}`, .22 * lift - .16 * rebound, 0, sign * (.15 * lift - .09 * rebound));
      }
    }

    for (const foot of feet) {
      let pitch = 0;
      let yaw = landingYaw;
      if (t <= departure) {
        pitch = foot.roll * smoothstep(t, .61, departure);
        yaw = stairsYaw;
        target.copy(foot.start).addScaledVector(foot.stairsForward, .156 * (1 - Math.cos(pitch)));
        target.y += .156 * Math.sin(pitch);
      } else if (t < foot.contact) {
        const flight = (t - departure) / (foot.contact - departure);
        const tuck = Math.sin(Math.PI * flight) ** 1.6;
        yaw = lerp(stairsYaw, landingYaw, smoothstep(flight, 0, 1));
        pitch = foot.roll * (1 - smoothstep(flight, 0, .58)) - .16 * tuck;
        target.copy(foot.from).lerp(foot.to, smoothstep(flight, 0, 1)).add(actor.position);
        target.x += (foot.lead ? .074 : -.07) * tuck;
        target.y += (foot.lead ? .30 : .41) * tuck;
        target.z += (foot.lead ? .23 : -.18) * tuck;
      } else {
        target.copy(foot.end);
      }
      foot.solve(target, forward, yaw, pitch);
    }
  }

  function explore(seconds) {
    const { position, yaw, legs, phase, gazeYaw, gazePitch, swing, weight } = walk(seconds);
    actor.position.copy(position);
    actor.rotation.y = yaw;
    forward.set(Math.sin(yaw), 0, Math.cos(yaw));
    pose('Hips', 0, .04 - .18 * swing, -.023 + .095 * swing);
    pose('Spine', .02 + weight, -.065 + .19 * gazeYaw, .048 - .12 * swing);
    pose('Chest', .30 * weight, .045 - .18 * swing + .22 * gazeYaw, -.018 + .04 * swing);
    pose('Head', gazePitch + .22 * weight, gazeYaw * .79, -.035 * gazeYaw);
    for (const foot of feet) {
      const sign = foot.lead ? 1 : -1;
      pose(`UpperArm${foot.side}`, .34 * sign * swing + .10 * weight, 0, -.50 + .20 * weight);
      pose(`LowerArm${foot.side}`, .13 + (foot.lead ? .045 : -.04) + .16 * Math.max(0, -sign * swing));
    }
    for (const part of ['ScarfA', 'ScarfB', 'Pony']) {
      for (let joint = 1; joint <= (part === 'ScarfA' ? 5 : 4); joint++) {
        pose(`${part}${joint}`, .48 * weight, 0, .048 * swing * (part === 'ScarfB' ? -.65 : 1));
      }
    }
    feet.forEach((foot, side) => {
      const boot = legs[side];
      foot.solve(boot.position, forward, boot.yaw, boot.pitch);
    });
    return phase;
  }

  return { actor, move, explore, reachHands, handCenter, work, restoreHands };
}
