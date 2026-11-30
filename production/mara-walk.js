import { MathUtils, Vector3 } from 'three';

const { clamp, lerp, smoothstep } = MathUtils;
const up = new Vector3(0, 1, 0);
const turnBy = angle => Math.atan2(Math.sin(angle), Math.cos(angle));

// All destinations lie inside the open terrace. Each has something in the
// ruins for Mara to look at while she weighs up the next direction.
const landmarks = [
  { x: -1.38, z: 1.19, focus: new Vector3(-2.68, 2.75, -.18) },
  { x: -.26, z: .68, focus: new Vector3(.45, 2.39, -4.10) },
  { x: 1.29, z: .83, focus: new Vector3(2.57, 2.75, -.20) },
  { x: 1.39, z: 1.85, focus: new Vector3(2.88, .46, .46) },
  { x: .28, z: 1.96, focus: new Vector3(.15, 4.64, -.12) },
  { x: -1.47, z: 2.03, focus: new Vector3(-2.94, .78, .50) },
];

// Ease into and out of the walk, keeping an even pace across the middle steps.
function travel(fraction) {
  const ramp = .18;
  const t = clamp(fraction, 0, 1);
  if (t < ramp) return t * t / (2 * ramp * (1 - ramp));
  if (t > 1 - ramp) return 1 - travel(1 - t);
  return (t - ramp / 2) / (1 - ramp);
}

function lookToward(position, facing, focus) {
  const dx = focus.x - position.x;
  const dz = focus.z - position.z;
  const yaw = clamp(turnBy(Math.atan2(dx, dz) - facing), -.79, .79);
  const pitch = clamp(-Math.atan2(focus.y - position.y - 1.75, Math.hypot(dx, dz)), -.40, .34);
  return { yaw, pitch };
}

export function createMaraWalk(landing, facing, boots, groundAt, random = Math.random) {
  const recent = [];
  let stepSide = 0;
  let route;
  const position = new Vector3();
  const legs = boots.map(() => ({ position: new Vector3(), yaw: 0, pitch: 0 }));

  function plant(root, yaw, side) {
    const position = new Vector3(side === 0 ? .147 : -.147, 0, side === 0 ? .04 : -.085)
      .applyAxisAngle(up, yaw).add(root);
    position.y = groundAt(position.x, position.z) + .122;
    return { position, yaw };
  }

  function plan(start, origin, initialYaw, initialBoots) {
    const options = landmarks.filter(point => !recent.includes(point) && Math.hypot(point.x - origin.x, point.z - origin.z) > .60);
    const mark = options[Math.floor(random() * options.length)];
    recent.push(mark);
    if (recent.length > 3) recent.shift();
    const destination = new Vector3(mark.x, groundAt(mark.x, mark.z) - .018, mark.z);
    const heading = Math.atan2(mark.x - origin.x, mark.z - origin.z);
    const turn = turnBy(heading - initialYaw);
    const facing = initialYaw + turn;
    const gaze = lookToward(origin, initialYaw, mark.focus);
    const pause = lerp(recent.length === 1 ? .84 : .76, recent.length === 1 ? 1.26 : 2.15, random());
    const alternative = pause > 1.35 && random() > .46 ? options.find(point => point !== mark) : null;
    const firstGaze = alternative ? lookToward(origin, initialYaw, alternative.focus) : gaze;
    const steps = [];
    let planted = initialBoots;
    let time = start + pause;
    const turns = Math.abs(turn) > .30 ? Math.ceil(Math.abs(turn) / 1.03) : 0;
    const strideStart = turns ? facing : initialYaw;

    function addStep(end, root, yaw, kind, travelStart = 0, travelEnd = 0) {
      const side = stepSide;
      const next = planted.slice();
      next[side] = plant(root, yaw, side);
      steps.push({ start: time, end, side, boots: planted, next, yaw, kind, travelStart, travelEnd,
        lift: kind === 'turning' ? lerp(.085, .14, random()) : lerp(.12, .18, random()) });
      planted = next;
      stepSide = 1 - stepSide;
      time = end;
    }

    if (turns) stepSide = turn > 0 ? 0 : 1;
    for (let i = 0; i < turns; i++) {
      const yaw = lerp(initialYaw, facing, (i + 1) / turns);
      addStep(time + lerp(.29, .38, random()), origin, yaw, 'turning');
    }

    const count = Math.ceil(origin.distanceTo(destination) / .36) + 1;
    const paces = Array.from({ length: count }, () => lerp(.40, .49, random()));
    const walkTime = paces.reduce((sum, pace) => sum + pace, 0);
    const walkStart = time;
    const placement = new Vector3();
    for (let i = 0; i < count; i++) {
      const end = time + paces[i];
      const ahead = i >= count - 2 ? 1 : travel((end - walkStart + paces[i] * .52) / walkTime);
      placement.copy(origin).lerp(destination, ahead);
      addStep(end, placement, facing, 'walking', (time - walkStart) / walkTime, (end - walkStart) / walkTime);
    }
    return { start, end: time, origin, destination, initialYaw, strideStart, facing, firstGaze, gaze, pause, steps, boots: planted };
  }

  return seconds => {
    route ??= plan(0, landing, facing, boots);
    while (seconds >= route.end) {
      route = plan(route.end, route.destination, route.facing, route.boots);
    }
    const index = route.steps.findIndex(step => seconds >= step.start && seconds < step.end);
    if (index < 0) {
      const time = seconds - route.start;
      const look = smoothstep(time, .11, route.pause * .39);
      const decide = smoothstep(time, route.pause * .37, route.pause * .68);
      const release = smoothstep(time, route.pause * .70, route.pause);
      const aim = clamp(turnBy(route.facing - route.initialYaw), -.62, .62);
      const returnToPose = route.start === 0 ? .10 * (1 - look) : 0;
      route.steps[0].boots.forEach((boot, side) => {
        legs[side].position.copy(boot.position);
        legs[side].yaw = boot.yaw;
        legs[side].pitch = 0;
      });
      const gazeYaw = lerp(route.firstGaze.yaw, route.gaze.yaw, decide) * look;
      const gazePitch = lerp(route.firstGaze.pitch, route.gaze.pitch, decide) * look * (1 - release);
      return { position: position.copy(route.origin), yaw: route.initialYaw, legs, phase: 'looking',
        gazeYaw: lerp(gazeYaw + returnToPose, aim, release), gazePitch,
        swing: 0, weight: smoothstep(time, 0, .38) * .012 * Math.sin(time * 4) };
    }

    const step = route.steps[index];
    const fraction = (seconds - step.start) / (step.end - step.start);
    const liftTime = smoothstep(fraction, .045, .94);
    const lifted = Math.sin(Math.PI * liftTime);
    const previousYaw = index ? route.steps[index - 1].yaw : route.initialYaw;
    const walking = step.kind === 'walking';
    const pathTime = lerp(step.travelStart, step.travelEnd, fraction);
    const yaw = walking ? lerp(route.strideStart, route.facing, smoothstep(pathTime, 0, .30))
      : lerp(previousYaw, step.yaw, smoothstep(fraction, .06, .94));
    position.copy(route.origin).lerp(route.destination, travel(pathTime));
    const speed = smoothstep(pathTime, 0, .22) * (1 - smoothstep(pathTime, .79, 1));
    position.y -= .053 * speed + .026 * lifted;
    const direction = step.side === 0 ? 1 : -1;
    position.x -= Math.cos(yaw) * direction * lifted * .038;
    position.z += Math.sin(yaw) * direction * lifted * .038;

    for (let side = 0; side < legs.length; side++) {
      const foot = legs[side];
      const from = step.boots[side];
      const to = step.next[side];
      const weight = side === step.side ? liftTime : 0;
      foot.position.copy(from.position).lerp(to.position, weight);
      foot.yaw = lerp(from.yaw, to.yaw, weight);
      foot.pitch = side === step.side ? .24 * Math.sin(2 * Math.PI * weight) * lifted : 0;
      if (side === step.side) foot.position.y += step.lift * lifted;
    }

    const anticipation = clamp(turnBy(route.facing - yaw), -.62, .62);
    return { position, yaw, legs, phase: step.kind, gazeYaw: anticipation, gazePitch: -.045 * speed,
      swing: direction * lifted * (walking ? lerp(.27, 1, speed) : .28), weight: speed * .065 };
  };
}
