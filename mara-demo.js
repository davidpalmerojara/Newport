import { maraEntry } from './mara-entry.js';

const chapter = document.querySelector('[data-mara-demo]');
const clamp = value => Math.max(0, Math.min(1, value));
const mix = (from, to, amount) => from + (to - from) * amount;
const smooth = value => value * value * (3 - 2 * value);
let prepareLevel;

if (chapter) {
  const stage = chapter.querySelector('[data-demo-stage]');
  const canvas = stage.querySelector('canvas');
  const header = document.querySelector('.site-header');
  const heroSection = document.querySelector('.hero');
  const overlay = document.createElement('canvas');
  const picture = overlay.getContext('2d');
  overlay.className = 'mara-entry';
  overlay.setAttribute('aria-hidden', 'true');
  const start = stage.querySelector('[data-demo-start]');
  const pause = stage.querySelector('[data-demo-pause]');
  const complete = stage.querySelector('[data-demo-complete]');
  const continueLink = complete.querySelector('a');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const command = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    Space: 'jump', ArrowUp: 'jump', KeyW: 'jump',
  };
  let loading;
  let game;
  let frame = 0;
  let playing = false;
  let entered = false;
  let crossing;

  function takeOff(progress, ceiling) {
    const hero = maraEntry.hero;
    const origin = hero?.locate();
    if (!picture || !origin || origin.y - origin.height < ceiling || origin.y > innerHeight) return;
    crossing = { hero, origin, render: hero.take(), startAt: progress, shown: 0 };
    maraEntry.active = true;
    stage.dataset.entry = 'crossing';
    document.body.append(overlay);
  }

  function release() {
    crossing = undefined;
    maraEntry.active = false;
    delete stage.dataset.entry;
    if (!entered) delete stage.dataset.drop;
    overlay.remove();
    heroSection.style.removeProperty('--mara-crossing');
    if (!entered) game?.drop(1, { redraw: true });
  }

  function paint(shown, ceiling, stageTop) {
    const { clientWidth: width, clientHeight: height } = stage;
    const density = Math.min(devicePixelRatio, 1.35);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (overlay.width !== pixelWidth || overlay.height !== pixelHeight) {
      overlay.width = pixelWidth;
      overlay.height = pixelHeight;
      crossing.destination = undefined;
    }
    if (game && !crossing.destination) crossing.destination = game.landingFrame();
    picture.setTransform(density, 0, 0, density, 0, 0);
    picture.clearRect(0, 0, width, height);
    const offset = Math.min(0, stageTop - ceiling) * smooth(clamp((shown - .8) / .2));
    heroSection.style.setProperty('--mara-crossing', smooth(clamp((shown - .05) / .55)));

    if (game) {
      game.drop(shown, { hidden: true });
      picture.drawImage(canvas, 0, offset, width, height);
      const edge = height * mix(1.08, -.35, smooth(shown));
      const mask = picture.createLinearGradient(0, edge - height * .22, 0, edge + height * .22);
      mask.addColorStop(0, 'transparent');
      mask.addColorStop(1, '#fff');
      picture.globalCompositeOperation = 'destination-in';
      picture.fillStyle = mask;
      picture.fillRect(0, 0, width, height);
      picture.globalCompositeOperation = 'source-over';
    }

    const { origin, destination = { x: .35, y: .75, height: .19 } } = crossing;
    const travel = smooth(shown);
    const x = mix(origin.x, destination.x * width, travel);
    const follow = smooth(clamp(shown / .26));
    const ledge = mix(Math.max(origin.y, crossing.hero.locate().y), origin.y, follow);
    const dive = shown ** 2;
    const y = mix(ledge - ceiling, destination.y * height, dive) - Math.sin(Math.PI * shown) * height * .12 + offset;
    const actor = crossing.render(shown);
    const size = mix(origin.height, destination.height * height, travel) / actor.height;
    picture.drawImage(actor.surface, x - actor.x * size, y - actor.y * size, size, size);
    stage.dataset.drop = shown.toFixed(3);
  }

  function draw(now) {
    frame = 0;
    if (document.documentElement.classList.contains('opening-active')) return;
    const { top, bottom } = stage.getBoundingClientRect();
    const ceiling = header.offsetHeight;
    const edge = ceiling + stage.clientHeight * .97;
    const reduce = motion.matches || document.documentElement.classList.contains('motion-paused');
    const animate = !reduce && !navigator.connection?.saveData;
    const scrolling = scrollY > 12;
    const progress = clamp((edge - top) / Math.max(1, edge - ceiling));
    if (animate && !entered && bottom > ceiling && top < innerHeight * 1.45 && scrolling) load();

    if (crossing && (!animate || stage.dataset.state === 'unavailable' || bottom <= ceiling)) release();
    if (bottom <= ceiling || top >= innerHeight) {
      if (playing) halt();
    }
    if (entered || !animate || stage.dataset.state === 'unavailable') return;
    if (!crossing && scrolling && progress > 0 && progress < .88) takeOff(progress, ceiling);
    if (!crossing) return;

    const flight = crossing;
    // Keep the pose reversible until landing, and ease discrete mouse-wheel ticks.
    const target = Math.min(game ? 1 : .13, clamp((progress - flight.startAt) / (1 - flight.startAt)));
    const dt = Math.min(60, now - (flight.time ?? now - 16));
    flight.time = now;
    flight.shown = Math.abs(target - flight.shown) < .003 ? target : mix(flight.shown, target, 1 - Math.exp(-dt / 63));
    if (flight.shown === 0 && (!scrolling || progress === 0)) {
      release();
    } else if (flight.shown === 1) {
      activate();
      release();
    } else {
      paint(flight.shown, ceiling, top);
      if (flight.shown !== target) schedule();
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function load() {
    if (loading) return loading;
    stage.dataset.state = 'loading';
    loading = import('./assets/mara-demo/play.js').then(({ openLevel }) => openLevel(canvas, () => {
      playing = false;
      stage.dataset.state = 'complete';
      complete.hidden = false;
      continueLink.focus({ preventScroll: true });
    })).then(session => {
      game = session;
      maraEntry.game = {
        stage, canvas,
        take() {
          const pose = game.departureFrame();
          if (!Number.isFinite(pose.x) || pose.x < 0 || pose.x > 1 || pose.y < 0 || pose.y > 1) return null;
          const resume = playing;
          halt();
          game.showActor(false);
          return {
            pose,
            restore(rewind) {
              game.showActor(true);
              if (rewind && resume) activate();
            },
          };
        },
      };
      stage.dataset.state = 'ready';
      document.dispatchEvent(new Event('mara-exit-ready'));
      schedule();
      return session;
    }).catch(() => {
      stage.dataset.state = 'unavailable';
      schedule();
      return null;
    });
    return loading;
  }
  prepareLevel = load;

  function halt(returnFocus = false) {
    if (!playing) return;
    game.stop();
    playing = false;
    stage.dataset.state = 'paused';
    if (returnFocus) start.focus({ preventScroll: true });
  }

  function activate(focus = false) {
    game.start();
    entered = playing = true;
    stage.dataset.drop = '1.000';
    stage.dataset.state = 'playing';
    canvas.tabIndex = 0;
    if (focus) canvas.focus({ preventScroll: true });
  }

  start.addEventListener('click', async () => {
    const session = await load();
    if (!session || playing || stage.getBoundingClientRect().bottom <= header.offsetHeight) return;
    if (crossing) release();
    activate(true);
  });
  canvas.addEventListener('pointerdown', () => {
    if (playing) canvas.focus({ preventScroll: true });
  });
  pause.addEventListener('click', () => halt(true));

  stage.addEventListener('keydown', event => {
    if (!playing) return;
    if (event.code === 'Escape') {
      event.preventDefault();
      halt(true);
      return;
    }
    const action = command[event.code];
    if (!action || event.target !== canvas) return;
    event.preventDefault();
    if (!event.repeat) game.control(event.code, action, true);
  });
  stage.addEventListener('keyup', event => {
    const action = command[event.code];
    if (playing && action) game.control(event.code, action, false);
  });
  // The first horizontal command can take control without interrupting page navigation.
  document.addEventListener('keydown', event => {
    if (!playing || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target !== document.body && event.target !== document.documentElement) return;
    const action = command[event.code];
    if (action !== 'left' && action !== 'right') return;
    const { top, bottom } = stage.getBoundingClientRect();
    if (top > header.offsetHeight + 12 || bottom < innerHeight * .6) return;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    game.control(event.code, action, true);
  });
  stage.addEventListener('focusout', event => {
    if (!stage.contains(event.relatedTarget)) halt();
  });

  stage.querySelectorAll('[data-demo-control]').forEach(button => {
    button.addEventListener('pointerdown', event => {
      if (!playing) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      game.control(event.pointerId, button.dataset.demoControl, true);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, event => game?.control(event.pointerId, button.dataset.demoControl, false));
    }
  });

  start.hidden = false;
  pause.hidden = false;
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('blur', () => halt());
  motion.addEventListener('change', schedule);
  document.addEventListener('mara-entry-ready', schedule);
  document.addEventListener('portfolio-open', schedule);
  document.addEventListener('portfolio-motion', schedule);
  document.addEventListener('visibilitychange', () => { if (document.hidden) halt(); });
  schedule();
}

export { prepareLevel };
