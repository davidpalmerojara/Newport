import { Game } from '@mara/game/game.js';
import { MathUtils, Vector3 } from 'three';
import { createRenderer } from '@mara/render/renderer.js';
import { startLoop } from '@mara/engine/loop.js';
import level from './mara-demo-level.js';

export async function openLevel(canvas, completed) {
  const stage = canvas.parentElement;
  const R = createRenderer({ canvas, tier: 'low', preserveDrawingBuffer: true });
  const keys = new Map();
  const edges = new Set();
  const held = action => [...keys.values()].includes(action);
  const input = {
    held,
    pressed: action => edges.delete(action),
    axisX: () => Number(held('right')) - Number(held('left')),
    lastDevice: 'keyboard',
  };
  const game = new Game({ renderer: R.renderer, R, input, difficulty: {
    preset: 'explorer', assists: { guideTrail: false, pitRescue: false, helpOffers: false },
  } });
  let loop;
  let playing = false;
  let lastDrop = 1;
  let hideActor = false;
  let finished = false;
  let hasStarted = false;
  const renderFrame = R.render;
  R.render = (scene, camera) => {
    if (hideActor && game.hero) {
      game.hero.root.visible = false;
      game.heroShadow.visible = false;
    }
    renderFrame(scene, camera);
  };

  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return;
    R.resize(stage.clientWidth, stage.clientHeight);
    game.resize(stage.clientWidth, stage.clientHeight);
    game.camera.setBands({ bottom: matchMedia('(pointer: coarse)').matches ? .20 : 0 });
    game.camera.snap(game.player, game.level);
  }

  try {
    await game.load(level);
    resize();
  } catch (error) {
    if (game.scene) game.dispose();
    R.renderer.dispose();
    R.renderer.forceContextLoss();
    throw error;
  }

  const start = game.level.start;
  const p = game.player;
  const cameraMark = { ...p, facing: 1 };

  function drop(progress, { redraw = false, hidden = false } = {}) {
    if (hasStarted || (!redraw && lastDrop === progress && hidden === hideActor)) return;
    lastDrop = progress;
    hideActor = hidden;
    // Drive the same player and the same camera that take over during play.
    const fall = progress * progress;
    p.x = p.px = start.x - .35 * (1 - progress);
    p.y = p.py = start.y + 5.25 * (1 - fall);
    p.vy = progress === 1 ? 0 : -5 - 11 * progress;
    p.grounded = progress === 1;
    p.facing = 1;
    cameraMark.y = start.y + 1.65 * (1 - fall);
    game.camera.snap(cameraMark, game.level);
    const pan = Math.min(6.5, game.camera.halfW * .67) * (1 - MathUtils.smoothstep(progress, .24, 1));
    for (const pose of [game.camera.pose0, game.camera.pose1]) {
      pose.p.x -= pan;
      pose.l.x -= pan;
    }
    game.render(1, 1 / 60);
  }

  function frameAt(position) {
    const camera = game.camera.cam;
    camera.updateMatrixWorld();
    const point = position.clone().project(camera);
    const x = (point.x + 1) / 2;
    const y = (1 - point.y) / 2;
    point.copy(position).add(new Vector3(0, 1.72, 0)).project(camera);
    return { x, y, height: y - (1 - point.y) / 2 };
  }

  function landingFrame() {
    cameraMark.y = start.y;
    game.camera.snap(cameraMark, game.level);
    return frameAt(new Vector3(start.x, start.y, 0));
  }

  function stop() {
    playing = false;
    keys.clear();
    edges.clear();
    loop?.stop();
    loop = undefined;
  }

  new ResizeObserver(() => {
    resize();
    if (!hasStarted) drop(lastDrop, { redraw: true, hidden: hideActor });
    else if (!playing) game.render(1, 0);
  }).observe(stage);
  drop(1, { redraw: true });

  return {
    drop,
    landingFrame,
    departureFrame() {
      return { ...frameAt(game.hero.root.position), facing: p.facing };
    },
    showActor(visible) {
      hideActor = !visible;
      game.render(1, 0);
    },
    start() {
      if (playing || finished) return;
      if (!hasStarted) drop(1, { redraw: true });
      hasStarted = playing = true;
      loop = startLoop({
        step: dt => game.step(dt),
        render(alpha, dt) {
          game.render(alpha, dt);
          if (game.state === 'clear' && game.clearT >= 1.18) {
            finished = true;
            stop();
            completed();
          }
        },
      });
      game.loop = loop;
    },
    stop,
    control(source, action, down) {
      if (!playing) return;
      if (down) {
        if (!held(action)) edges.add(action);
        keys.set(source, action);
      } else {
        keys.delete(source);
      }
    },
  };
}
