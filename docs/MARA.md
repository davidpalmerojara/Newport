# Mara — character runtime (`src/mara/`)

One Mara for the whole site: the real game model (`assets/mara/hero.glb`, copied from plataformgame
`public/assets/models/hero.glb` @ 9d73d6c, 513 KB, ~14 k tris, 34 bones, no clips) driven by a single procedural pose
pipeline. The game's rig (`src/actors/heroRig.js`) is vendored in `src/mara/vendor/` and still drives her in game mode;
free mode (every scene of the adventure) adds planted-foot locomotion, look-at, actions and props on top.

Owner: character agent. Scenes never move her bones: they call the API below.

## Files

| Path | What |
| --- | --- |
| `src/mara/index.js` | `createMara(ctx, opts)`, `ACTIONS`, `TIMINGS`, prop factories, `updateSharedUniforms` |
| `src/mara/mara.js` | the `Mara` class: pipeline, body (feet, gait), layers, look-at, IK requests, props |
| `src/mara/util.js` | math, 2-bone IK, hand frames, curve helpers, seeded RNG |
| `src/mara/actions/core.js` | `idle`, `walkTo`, `turnTo`, `lookAround`, `glance`, `jumpDown`, `land`, `fall` (alias `dive`) |
| `src/mara/scrub.js` | `scrub` / `bake` / `unscrub`: scroll-driven, reversible beats |
| `src/mara/actions/camera.js` | `takeOutCamera`, `aimCamera`, `shoot`, `putAwayCamera` |
| `src/mara/actions/rope.js` | `grabLiana`, `descendLiana`, `letGoLand` |
| `src/mara/actions/desk.js` | `sitDown`, `type`, `think`, `closeLaptop`, `standUp` |
| `src/mara/props/*.js` | placeholder camera, laptop, stool, rope + the socket convention |
| `src/mara/vendor/*` | trimmed copies of heroRig.js, materials.js, palette.js, liana.js (headers list every change) |
| `src/mara/bench.js`, `production/mara-bench.html` | test bench (dev only) |

The old keyframed page actor (`production/mara-shot.js`, `mara-walk.js`, `mara-camera.js`, `mara-workspace.js`) is
gone: every scene uses this Mara now.

Sizes: `src/mara` bundles to 92 KB minified / 34 KB gzip (three excluded); `hero.glb` 513 KB (223 KB gzip).
CPU: ~0.5 ms per `update` on a desktop core (two 2-bone IKs per limb, 3 spring chains at 90 Hz substeps).

## Quick start

```js
import { createMara, updateSharedUniforms } from './src/mara/index.js';
const mara = await createMara(ctx, { groundAt: (x, z) => y, seed: 3 });   // url defaults to /assets/mara/hero.glb
scene.add(mara.object3d);              // direct child of the scene (or of an unrotated group)
mara.teleport(new Vector3(0, 0, 0), Math.PI / 2);
mara.setLandmarks([{ position: arch }, { position: temple, weight: 2 }]);
await mara.play('walkTo', { point, speed: 1.1, face: yaw });
// every frame (director), AFTER the scene moved anything Mara holds on to (rope, laptop…):
mara.update(dt);
updateSharedUniforms(camera, sunDirWorld, time);   // toon rim light (look: 'toon' only)
```

Units: 1 unit = 1 m, Mara is 1.76 tall at scale 1 (use `object3d.scale.setScalar(k)` for another size; all actions
scale). She faces +Z at yaw 0; yaw is a rotation about +Y (yaw π/2 faces +X). All targets are **world** points.

### `createMara(ctx, opts)`
`opts`: `url`, `gltf` (pre-loaded), `look` (`'toon'` = game shading + rim, default; `'standard'` = the GLB's PBR vertex
colours, matches the current page), `outline` (ink hull, default true), `groundAt(x, z)` (default flat y = 0; return
`NaN` for "no ground" to keep the previous height), `seed` (idle choices are deterministic), `autoIdle` (default true:
whenever no action plays she idles; seated / hanging / airborne postures idle in place). `ctx.quality.tier === 'low'`
drops the toon rim / sheen extras (as in the game).

## API

| Member | |
| --- | --- |
| `object3d` | the one Object3D (root → swing → yaw → squash → model). Free mode writes its position; game mode leaves it to the game |
| `update(dt)` | once per frame (dt clamped to 1/20) |
| `play(name, opts) → Promise<{name, interrupted}>` | starts an action; a new `play` interrupts the current one (its layers fade out, the promise resolves with `interrupted: true`) |
| `stop()` | end the current action (idle takes over) |
| `current` | name of the running action or null |
| `setLocomotion(s)` | game mode, see below; `setLocomotion(null)` returns to free mode where she stands |
| `setLookTarget(v \| null)` | smooth head tracking (spine 12 %, chest 20 %, neck 26 %, head 42 % of the yaw, clamped ±106°/−34…+43°, critically damped). Actions override it while they need the eyes |
| `attach(prop, 'handR' \| 'handL' \| 'both')`, `detach(prop)` | see Props |
| `on(evt, fn) → off`, `off(evt, fn)`; `'*'` = all | events are queued and fired at the end of `update` |
| `teleport(pos, yaw)` | `reset()` + stand there now (also resets the springs) |
| `reset()` | drop every held posture at once — seated, on the rope, holding the camera (hidden + detached), layers, look targets, pinned feet — and the running action; she stays standing where she is (free mode). Use it when a scene takes her over |
| `scrub(seq, t, opts)`, `bake(seq, opts)`, `unscrub()`, `clearBakes()` | scroll-driven beats, see below |
| `setRim({ color, intensity, dir, fill, fillColor })` | per-scene relight of the toon look: rim colour / strength (default 0.8), `dir` = world direction the rim comes from (null = the shared sun of `updateSharedUniforms`), `fill` 0..1 = flat lift of her albedo for night scenes (try 0.25–0.4 with a cool `fillColor`). Omitted keys keep their value; `setRim(null)` restores the defaults. With `look: 'standard'` only the fill applies (as emissive) |
| `setGround(fn)`, `setLandmarks(list)`, `setColliders([{a, b, r}])` | ground callback, idle points of interest, extra capsules for scarf / ponytail |
| `position`, `yaw`, `scale`, `bones`, `gripPoint(side)` | read-only helpers |

### Game mode (`setLocomotion`)
Same input object as the game's `HeroRig.update(dt, s)`: `vx, vy, grounded, runSpeed, wall, skid, glide, crouch, hurt,
pose ('idle'|'victory'|'look'), landImpact, liana, lianaLaunch, lianaDrop, groundPound, swingTh, yaw`, plus `facing`
(−1 | 1, calls `setFacing`) and `onLiana` (alias of `liana`). Call it every frame and position `object3d` yourself
exactly as the game did (`root.position.set(x, y, 0)`). The game's state machine, squash & stretch, 3/4 yaw spring and
liana swing are unchanged; look-at and held props still work. `mara.rig` is the underlying vendored `HeroRig`
(`kick`, `resetSecondary`…). Leaving game mode (`setLocomotion(null)` or any `play`) keeps her where she is, feet
under her ankles.

## Pipeline (one writer per bone)

1. **Action** (generator, one per frame) moves the root, plans steps, sets layer parameters and the action look target.
2. **Base pose** (`Pose` buffer of character-space Euler deltas, the game's format): free mode = stand (breathing,
   weight shifts, optional hand-on-belt) blended with the walk upper body by the gait weight; game mode = the vendored
   state machine.
3. **Layers** (`mara.layer(name, { pre, post, fade, order })`, linear-time crossfades with smootherstep): `pre` writes
   Pose channels (masked override or additive), `post` requests hand targets / places props.
4. **Look-at** (additive on Spine/Chest/Neck/Head).
5. **FK** (`rig._applyPose`).
6. **Legs**: pelvis lowers just enough for both ankles to be reachable with soft knees (planted feet always win), then
   world 2-bone IK onto the feet; foot = yaw + pitch over the rest orientation with heel / ball pivots; toes stay
   flat while the heel is up.
7. **Arms**: world 2-bone IK onto requested grip points with elbow poles; hand orientation from the request.
   A partial weight moves the hand in a straight line from its FK position (no arcs through space).
8. **Props** follow the hands (parented) or are placed before the hands (two-hand carry).
9. **Springs** (ponytail, 2 scarf tails) with world velocity / acceleration; colliders: torso, head, hips + scene capsules.
10. **Outline** is an inverted hull bound to the same skeleton.

## Locomotion rules
- Legs stay long where people's do: a reaching (heel strike) or pushing (heel up) leg may extend to 99.85 % of its
  length, a flat standing one keeps a soft knee (99.4 %); the pelvis turns with the stride. At heel strike the front
  knee bends ~5°, the back one ~35–40° on its toes, ~14° at mid-stance.
- Walk phase advances with the root's **actual displacement** (one step per step length); each foot lands where the
  root will be when it lands plus half a step, so planted feet never move (bench metric: < 1 mm/frame, total drift
  < 1 cm over a 13 s walk). Heel strike → foot flat (0.13 s) → heel peel before lift-off.
- Speed profile: accelerate over `accel` s, decelerate on a √ profile over `stopDist` m; the last steps curve toward
  `face`; arrival = settle step of the trailing foot + a small weight settle.
- Turns are always stepped: ≤ 72° per pair of steps, the foot on the turning side opens first, the head leads.
  Short walks use two short steps instead of a lunge.

## Actions and options (defaults in `TIMINGS`, every key is overridable per call)

| Action | Options | Events | Notes |
| --- | --- | --- | --- |
| `idle` | `duration`, `landmarks`, `variants` (forced order; `[]` = none), `shift` (s: first weight shift), `look` (Vector3: a held gaze, e.g. the horizon) | `idle:variant` | weight shift every 4.5–9 s (sometimes the unloaded foot shuffles); every 2–5 s one of: look at a landmark (turns toward it if > 90° behind), glance, scarf tug, push goggles, hand on belt (toggle), shoulder roll, look at the ground. Seated / hanging: that posture's idle |
| `walkTo` | `point`, `speed` (1.15 m/s; > 1.6 = jog), `face` (yaw), `look`, `settle` (true), `through` (false: keep going, no stop), `zones` (stretches walked differently: `{ from, to, ramp, speed, stride, stance, balance, look }`, e.g. a plank) | `contact:footL/R`, `arrive` | step-turns first if the target is > 32° off |
| `turnTo` | `yaw` or `point` | `contact:*` | stepped, the body turning on one continuous ease across all the steps (smooth when scrubbed) |
| `lookAround` | `points: [{point, hold}]` | | 5 looks, slower head |
| `glance` | `target`, `hold` | | quick look and back |
| `wave` | `target` (whom she waves at, e.g. the camera position), `side` ('R'), `waves` (3), `period` (0.46 s), `raise` (0.45), `lower` (0.5), `turn` (true) | `wave` | turns toward the target if it is > 26° off (keeps a little of the turn in the torso), weight onto the far leg, hand above the shoulder palm out, waves from the elbow with the hand tilting, head tilted toward it, then lowers |
| `jumpDown` | `to` (landing ground point), `hop` (m/s up, 1.35), `lead` ('L') | `takeoff`, `contact:footL`, `contact:footR`, `land {impact}` | anticipation 0.34, push 0.15, ballistic flight (g = 9.81·scale), contacts 85 ms apart, absorb 0.15 + recover 0.3 (scales with the drop) |
| `land` | `impact` 0..1 | `contact:*`, `land` | absorb in place (e.g. when the game drop hands her over) |
| `fall` / `dive` | `edge` (take-off point on the ledge), `speed` (jog 2.4 m/s), `hop` (2.1 m/s up), `air` (1.1 s of flight), `spread` (0.55: when the ready shape starts), `land` (false) | `takeoff` (+ `contact:*`, `land` with `land: true`) | jogs to the edge without stopping, springs off, arms spread / chest arched / eyes down, then gathers legs under her with arms up (ready to land). Ends airborne after `air` s (hand her to the game, or she keeps falling and lands by herself) |
| `takeOutCamera` | `prop` | `camera:grab`, `camera:ready` | right hand to the right-hip pouch, prop appears in the hand at the dip, both hands bring it to the chest, glance at the LCD |
| `aimCamera` | `target` | `camera:aimed` | raises SOCKET_Eye to her eye with both hands, aims at `target`, slight forward lean (hips + spine), head tilted into it; right elbow down-and-out (~45°), left elbow tucked under the camera; turns if the target is > 40° off. Reads in an over-the-shoulder shot |
| `shoot` | `count`, `review` (true \| `{ lower, hold, reaim, pose: 'chest' \| 'out', side, up, forward, turn, tilt }`) | `shutter {position, target}`, `camera:review` | held breath (0.22 s), the press (right shoulder squeezes, camera dips 2°, 0.09 s), `shutter`, recoil (5°, 1 cm, head back a touch); with `review` she lowers the camera to the chest and checks the screen (0.9 s), optionally raising it again. `pose: 'out'` (used by the film's P06, not the site): held lower and out in front of her right hip (Hips space 0.27 right, 0.19 up, 0.33 forward), turned 0.42 rad to her right, screen tilted up 0.75 rad so it reads from above / behind her right shoulder; head down toward it |
| `putAwayCamera` | | `camera:away` | lower, left hand lets go, stow, hand back |
| `grabLiana` | `rope` (Curve), `speed` (approach, 1.2) | `grab:rope` | walks to 0.36 m from the rope (no arrival pause), reaches (through the front), grips, hops on, wraps the legs; then hangs (idle = hang) |
| `descendLiana` | `rope`, `speed` (0.5 m/s), `until` (feet height to stop at, 0.45), `fromHang` / `startT` (start already hanging, both hands at fraction `startT` of the rope, default 0.42 = liana.json `grip_t`), `yaw` | `grab:rope {fromHang}`, `release:handL/R`, `grip:handL/R` | hand over hand: each hand holds 80 % of a 0.5 m cycle, re-grips 0.4 m lower; body pulses with the changes; legs clamp the rope |
| `hang` | `rope`, `startT`, `yaw`, `duration` (∞) | (`grab:rope` if it starts the hang) | holds on: gentle pendulum about the hands, loose legs; starts hanging at `startT` if she is not on this rope yet. Also the idle while she hangs between actions |
| `letGoLand` | `rope` | `release:rope`, `contact:*`, `land` | hands off, small push away, fall, left then right foot, absorb |
| `sitDown` | `seat` (seat surface centre), `yaw` (facing when seated), `approach` (0.3), `screen`, `instant` (start already seated) | `seated` | walks to the seat front facing away, looks back, right hand feels for the seat, pelvis back then down, counter-lean, settle bounce, hands to thighs, one foot slides forward |
| `type` | `laptop` (uses `KEYS_L`/`KEYS_R` + `userData.keySize`) or `keys: {L, R}` (Object3D / Vector3), `screen`, `duration` (∞) | `key {side}` | hands hover 2.2 cm over keys picked around each zone, wrist taps (1.2 cm dip + wrist tilt), words of 3–7 strokes, spaces, pauses 0.25–1.8 s with a nod |
| `think` | `duration` (2.8) | | leans back, right knuckles to the chin, eyes up and aside, then back |
| `closeLaptop` | `laptop`, `onLid(f)` | `laptopClosed` | leans in, right hand onto SOCKET_Lid, closes about the hinge (`userData.setLid(f)` or the `Lid` node's X rotation), the hand rides the edge, comes back |
| `standUp` | | `standing` | one foot back, lean, push off the thighs, pelvis forward then up, settle |

Common events: `action:start`, `action:end {name, interrupted}`.

### Ropes
`rope` is a `THREE.Curve` in world space (getPointAt(0) = top, 1 = bottom) **or a provider `(t) => Curve`**, read
every frame: `t` is the scrub time while scrubbing (the same `t` your `tick(t)` gets), Mara's own clock otherwise (for
live play, close over your own clock instead). Points may move every frame, and the provider may return a different
curve mid-way (e.g. the game's exit rope → the diorama's `liana.json` tube): positions along the rope are kept as
**fractions** of it, so a curve of another length keeps her at the same relative spot (make the two curves meet where
you switch, or she jumps with them). The level hand-off: `descendLiana({ rope, fromHang: true, startT: grip_t, yaw })`
→ `letGoLand()`; scrubbed: `mara.scrub([['descendLiana', {...}], ['letGoLand', {}]], t, { from, tick, key })`.

## Props (sockets)
A socket is an Object3D named `SOCKET_*`: origin = centre of the glove's grip; local **−Z** = palm direction (into the
object); local **+X** = along the grip toward the thumb / index side; +Y only completes the frame. The hand's finger
direction is derived per side, so one socket works for either hand.

- `assets/models/camera.glb` (art) should contain: `SOCKET_Grip` (right hand), `SOCKET_Support` (left hand under the
  lens), `SOCKET_Eye` (viewfinder / LCD centre, brought to the eye), `SOCKET_Lens` (shutter flash origin). Origin at the
  body centre, lens along +Z, +Y up, metres. Placeholder: `createCameraProp()`.
- `assets/models/laptop.glb` should contain: a `Lid` node pivoting about its local X at the hinge (0 = upright,
  −0.35 open, +π/2 closed, screen on its +Z face), `SOCKET_Lid` (child of `Lid`, top edge centre), `KEYS_L` / `KEYS_R`
  (typing zone centres); optional `userData.keySize {x, z}` and `userData.setLid(f)`. The user sits on the +Z side.
  Placeholder: `createLaptopProp()`.
- Seat: any point + yaw (placeholder `createSeat()` exposes `SEAT_Top`). Rope: any `THREE.Curve` in world space,
  top → bottom (placeholder `createRope()`).

`attach(prop, 'handR')` parents the prop to the hand so its `SOCKET_Grip` sits in the grip; `'both'` carries it in
front of her (the camera actions move it) with the right hand on `SOCKET_Grip` and the left on `SOCKET_Support`.

## Scroll-driven beats: `scrub`

Beats tied to the scroll stay reversible: instead of `play`, call `mara.scrub(seq, t, opts)` every frame with the
beat's time `t` (seconds; map scroll progress to it). `seq` is an action name or a list of steps
`[name, opts, holdSeconds?]` (the same steps you would `play` one after another; `holdSeconds` bounds free-running ones).

```js
const beat = [['grabLiana', { rope: curve }], ['descendLiana', { rope: curve, until: 0.45 }], ['letGoLand', { rope: curve }]];
const sopts = { from: { position: ledge, yaw: Math.PI / 2 }, key: 'liana', tick: (t) => rope.setTime(t) };
await mara.bake(beat, sopts);                     // optional: bake at load (small chunks, does not block)
// scene.update(ctx, dt, progress):
const { duration } = mara.scrub(beat, progress * TOTAL, sopts);
```

- **How:** the sequence is simulated once on a hidden twin (same GLB, scale, ground, landmarks, seed) through the real
  pipeline at a fixed 60 Hz from `opts.from`, recording every 1/30 s the root, all 34 bones (springs included), the
  hips offset, the held camera and the laptop lid. `scrub(t)` interpolates two records and poses her — **0.2–0.5 ms**
  per call, identical forward and backward. Baking costs about the sequence's length × 30 updates; `scrub` bakes
  lazily within `budgetMs` (6 ms) per call, so a first fast scroll may trail for a few frames; `bake()` avoids that.
- **opts:** `from {position, yaw}` (start; default: where she is at the first call), `actionOpts` / `hold` (for a
  single action name), `key` (cache key; default derived from the steps' plain values — pass one when opts hold
  functions or objects that change), `seed`, `tick(t)` (called before each baked step: put scene state Mara touches,
  e.g. a swaying rope, at time t — and use the same function of t when you draw the scene), `laptop` / `onLid(f)` (the
  lid follows a baked `closeLaptop`), `budgetMs`. The cache keeps 10 sequences (`clearBakes()` empties it).
- **Returns** `{ t, duration (null until fully baked), baked, events }`. Events crossed while scrubbing **forward**
  are also emitted (`{ ...data, scrub: true, t }`); scrolling back re-poses without replaying them.
- While scrubbed, `update(dt)` does not move her. `play`, `teleport`, `reset`, `setLocomotion` or `unscrub()` hand her
  back to the live pipeline where the scrub left her (standing; postures are not carried over: a scrubbed beat that
  ends seated or holding the camera should keep scrubbing, or `teleport` into the next beat's start).
- Starting a beat in a posture: `['sitDown', { seat, yaw, instant: true }]` as the first step starts her seated
  (e.g. `closeLaptop` → `standUp` → `walkTo`).
- **Hang idle while scrubbing:** when the scroll rests on a hanging frame for 0.3 s, a gentle pendulum about the hands,
  loose legs and a small head move fade in (on Mara's clock, via `update(dt)`), and fade out as soon as the scroll moves.
  `opts.alive: false` turns it off.
- The coordinator's beats, all verified in the bench (`?script=` + `bench.scrubSheet`): `jumpDown` (hero intro),
  `fall` (into the level), `grabLiana` + `descendLiana` + `letGoLand`, `descendLiana{fromHang}` + `letGoLand` (rope provider
that switches curve at 2.5 s, bench `hangDescend`), `takeOutCamera` + `aimCamera` + `shoot`,
  `sitDown{instant}` + `closeLaptop` + `standUp` + `walkTo`. Free-running actions (`idle`, `type`, `think`, `glance`,
  `lookAround`) stay time-based with `play`.

## How scenes should use her
- Give her the ground (`groundAt`) before the first walk; teleport once when a scene starts with `jump = true`.
- Chain actions with `await` (or the `action:end` event when stepping time manually). Put the narrative beats on
  events (`shutter` → flash + photo, `laptopClosed` → next state, `contact:footL` → dust / sound).
- A rope that sways: update the curve before `mara.update`. A lid driven by the scene: pass `onLid` and leave
  `setLid` out.
- Reduced motion: don't run actions; `teleport` to the beat's rest pose and call `update(0)` once (or play a short
  `idle` with `variants: []`).

## Limits (honest)
- No finger bones: grips are the modelled half-curl; typing is wrist taps; the shutter is a wrist beat + event.
- Painted face: no blinks, no expressions (not faked). Eyes are part of the head.
- No collision avoidance: walk paths are straight lines; scenes choose free paths (e.g. approach the desk side-on).
  Walking off a ledge steps down (no jump) — use `jumpDown`.
- Rope: the body hangs from the curve but does not push it; a scene that wants the rope to bend under her should read
  `mara.gripPoint('R')`. Legs clamp the rope approximately (no real wrap).
- Typing reaches assume a desk about 0.74 m high and a seat about 0.46 m; much other layouts need `approach` and key
  positions that are within ~0.5 m of the shoulders.
- Free mode assumes `object3d`'s parent is unrotated (positions are converted, yaw is not).

## Offline clips for Blender
`node production/mara/export-anim.mjs` bakes scripted sequences (the `shots()` table in
`production/mara/export-anim.html`) through this pipeline on the hero diorama's real ground and writes skinned glTF to
`production/anim/` (source for the Blender film, not shipped; 30 fps, root motion on the `Mara` node at scale 0.967, every bone keyed incl. scarf / ponytail,
the camera prop under `HandR` with a scale-0 key when hidden). Set the Blender scene to 30 fps before importing.

`node production/mara/export-anim.mjs phase2` writes the other pre-rendered shots to the same `production/anim/`,
each in its diorama's world space (`dioramas.json`):

| Clip | Diorama | Frames @30 | Content |
| --- | --- | --- | --- |
| `p05-liana` | tesela | 188 (6.2 s) | already hanging at t 0.66 of `liana.json` (+ `LIANA_anchor`), 0.8 s hang, hand over hand 0.8–3.6 s, lets go 1 m up, lands L-R, glances up at the arch |
| `p06-foto` | tesela | 242 (8.0 s) | starts on P05's last frame: walks to `MARA_photo`, turns to `PHOTO_target`, pouch → camera (prop `CameraProp` under HandR, scale 1 while out), raise, steady, press + shutter + recoil, then (frames 209–223) brings it out in front of her right hip, screen tilted up toward the push-in over her right shoulder, held frames 223–241 (camera prop ≈ world (−0.73, 1.11, 2.10), screen normal (0.09, 0.68, 0.73)) |
| `p09-pantalla` | workspace | 118 (3.9 s) | seated at the stool's `SOCKET_Seat` (yaw π), typing; 2.6–3.3 s glance at the desk notebook spot and back |
| `p10-taller-loop` | workspace | 61 (2.0 s) | seamless typing loop; frame 0 = P09's last frame = its own wrap |
| `p11-cerrar` | workspace | 433 (14.4 s) | starts on P10's frame 0 (0.35 s blend-in), closes the laptop (lid on a `Laptop/Lid` node, rotation.x −0.35 → +π/2, 0.3–0.9 s), stands, then walks on without stopping (1.3 m/s) over the film's plank (`production/blender/film/shot3-marks.json`: first foot on it f227, last f292–296, first foot off f305; slower, shorter steps, arms out for the first ~3 steps, eyes on the arch), through the closing arch, and stops under it (`arrive` f378); the last 0.5 s settle onto p12-saludo frame 0 exactly (closing-island offset (7.228, 0, 5.557)), so the cut is a continuation |
| `p12-saludo` | closing | 90 (3.0 s) | from `MARA_under_arch` with P11's last heading: turns to the visitor (the desktop camera), waves twice, lowers the hand |
| `p12-loop` | closing | 61 (2.0 s) | seamless idle (breath, scarf, gaze on the visitor); frame 0 = P12-saludo's last frame |

P11 → P12 change islands: place the closing island so `MARA_under_arch` sits on P11's end point (the exporter prints
the offset; P11 ends at workspace (2.90, 0.00, 1.94), heading 0.97 rad). The stool is not moved by the clips.

## Bench
Serve the repo root (`python3 -m http.server 5610`) and open `/production/mara-bench.html?script=desk`
(scripts: walk, turn, jumpDown, land, idle, fidget, lookAround, glance, camera, liana, desk, deskEnd, hangDescend, photo, wave, sit, fall, fallAir, game; views also `ots` over her right shoulder and `face` in front of her; `sheet(..., { night: true, rim })` tests setRim in a dim scene). Buttons play a
sequence or jump to one action; the slider scrubs by deterministic re-simulation; overlay = planted-foot trail (blue L,
red R, yellow = slid > 3 mm in a frame) and hand targets (green). `window.bench.sheet(script, opts)` renders contact
sheets and returns metrics (foot slide, hand-target error per action, events) for Playwright;
`window.bench.scrubSheet(script, { times })` scrubs a script at arbitrary times (forward / backward) and renders them.
