/** One stage for the live Blender assets, the scroll sequence and the static plates. */
import { maraEntry } from './mara-entry.js';
import { createDescent } from './mara-exit.js?v=3';
import { drawMosaic, sampleMosaic } from './mara-mosaic.js';

const root = document.documentElement;
const hero = document.querySelector('.hero-art');
const chapter = document.querySelector('.cinema');
const sticky = chapter.querySelector('.cinema-sticky');
const visual = chapter.querySelector('.cinema-visual');
const play = chapter.querySelector('.cinema-play');
const workspace = document.querySelector('.experience-art');
const stage = document.querySelector('[data-demo-stage]');
const mobile = matchMedia('(max-width: 760px)');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const between = (x, start, end) => clamp((x - start) / (end - start));
const ease = x => x * x * (3 - 2 * x);
const mix = (a, b, x) => a + (b - a) * x;

function still(name, width) {
  const image = new Image();
  image.src = new URL(`./assets/plates/${name}-${width}.webp`, import.meta.url);
  return image.decode().then(() => image);
}

const motionDisabled = () => systemMotion.matches || root.classList.contains('motion-paused');
const paused = () => document.hidden || motionDisabled();

export function mount() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  canvas.className = 'cinema-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let heroVisible = false;
  let visualVisible = false;
  let workspaceVisible = false;
  let rehearsal;
  let replayFinished = false;
  let raf = 0;
  let active = null;
  let sequence;
  let requestSequence;
  let live;
  let liveRequest;
  let prepared = false;
  let heroSeconds = 0;
  let heroClock;
  let heroPaint = 0;
  let workspaceSeconds = 0;
  let workspaceClock;
  let workspacePaint = 0;
  let mosaic;
  let fallbackMosaic;
  const descent = createDescent(stage, chapter, visual, fit);
  let displayed = 0;
  let previousTime;
  let density = 1;

  function schedule() {
    if (!raf) raf = requestAnimationFrame(render);
  }

  function loadLive() {
    if (motionDisabled()) return;
    liveRequest ??= import('./assets/plates/mara-live.js?v=11').then(({ openScene }) => openScene())
      .then(scene => { live = scene; schedule(); return scene; }).catch(() => null);
    return liveRequest;
  }

  function loadSequence() {
    if (motionDisabled()) return;
    const width = mobile.matches ? 720 : 1440;
    requestSequence ??= Promise.all([still('mara-night', width), still('mara-tesela', width)])
      .then(images => {
        sequence = images;
        root.classList.add('cinema-ready');
        play.hidden = false;
        schedule();
        return images;
      }).catch(() => { play.hidden = true; return null; });
    return requestSequence;
  }

  async function prepareRoute() {
    const [scene, images] = await Promise.all([loadLive(), loadSequence()]);
    if (!scene || !images || motionDisabled()) return false;
    const width = mobile.matches ? 480 : 800;
    if (!scene.captureMosaic() || !scene.drawWorkspace({ width })) return false;
    prepared = true;
    const { top, bottom } = hero.getBoundingClientRect();
    if (top >= innerHeight || bottom <= 0) return Boolean(scene.draw({ width, seconds: 0 }));
    const ready = heroMotion(performance.now());
    heroClock = undefined;
    return ready;
  }

  function attach(node) {
    if (node === active) return;
    active?.removeAttribute('data-rendering');
    active = node;
    if (!node) {
      canvas.remove();
      return;
    }
    node.appendChild(canvas);
    node.dataset.rendering = '';
  }

  function prepare(node) {
    attach(node);
    density = Math.min(devicePixelRatio, node.clientWidth > 850 ? 1.35 : 1.6);
    const width = Math.round(node.clientWidth * density);
    const height = Math.round(node.clientHeight * density);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, node.clientWidth, node.clientHeight);
    return { width: node.clientWidth, height: node.clientHeight };
  }

  function fit(bounds, scale = 1, aspect = 6 / 5) {
    const w = Math.min(bounds.width, bounds.height * aspect) * scale;
    const h = w / aspect;
    return { x: (bounds.width - w) / 2, y: (bounds.height - h) / 2, w, h };
  }

  function drawLive(rect, settings) {
    if (!live) return null;
    return live.draw({ width: Math.round(Math.min(rect.w * density, mobile.matches ? 560 : 1152)), ...settings });
  }

  function put(image, { x, y, w, h }, opacity = 1) {
    ctx.globalAlpha = opacity;
    ctx.drawImage(image, x, y, w, h);
    ctx.globalAlpha = 1;
  }

  function screenFrame(rect, corners) {
    const [start, right, , bottom] = corners.map(({ x, y }) => ({
      x: rect.x + x * rect.w, y: rect.y + y * rect.h,
    }));
    const width = Math.hypot(right.x - start.x, right.y - start.y);
    const height = Math.hypot(bottom.x - start.x, bottom.y - start.y);
    return { start, right, bottom, width, height };
  }

  function drawCameraScreen(screen, exposure, opacity) {
    const { start, right, bottom, width, height } = screen;
    if (width < 1 || height < 1) return;
    ctx.save();
    // Project the same photograph to the four corners of the LCD.
    ctx.transform((right.x - start.x) / width, (right.y - start.y) / width,
      (bottom.x - start.x) / height, (bottom.y - start.y) / height, start.x, start.y);
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    put(mosaic.frame, { x: 0, y: 0, w: width, h: height }, opacity);
    if (exposure > 0) {
      ctx.fillStyle = `rgb(255 245 227 / ${exposure * opacity})`;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();
  }

  function emergeFromScreen(screen, artwork, progress) {
    const { start, width, height } = screen;
    put(mosaic.frame, {
      x: mix(start.x, artwork.x, progress),
      y: mix(start.y, artwork.y, progress),
      w: mix(width, artwork.w, progress),
      h: mix(height, artwork.h, progress),
    });
  }

  function projection(p) {
    const [night, glaze] = sequence;
    const bounds = prepare(visual);
    const aim = between(p, .035, .57);
    const orbit = mix(.12, 1, ease(between(p, .01, .56)));
    const color = mix(.20, 1, ease(between(p, .02, .40)));
    const transfer = ease(between(p, .40, .52));
    const zoom = ease(between(p, .52, .67));
    const emerge = ease(between(p, .67, .77));
    const split = between(p, .81, .995);
    const cameraOpacity = 1 - ease(between(emerge, 0, .84));
    const rect = fit(bounds);
    const aspect = live?.photoAspect ?? 8 / 5;
    const artwork = fit(bounds, .92, aspect);
    chapter.dataset.step = p < .17 ? 'arch' : p > .87 ? 'tesela' : 'between';
    chapter.dataset.progress = p.toFixed(3);

    if (transfer > 0) {
      mosaic = live?.captureMosaic();
      if (!mosaic) mosaic = fallbackMosaic ??= sampleMosaic(glaze, aspect);
    }

    if (emerge === 1) {
      if (split > 0) drawMosaic(ctx, mosaic, artwork, split);
      else put(mosaic.frame, artwork);
      canvas.dataset.scene = split === 1 ? 'mosaic' : split > 0 ? 'tiles' : 'photo';
      return;
    }

    const model = drawLive(rect, { orbit, enamel: color, photo: aim, photoZoom: zoom });
    if (zoom) canvas.dataset.scene = 'camera';
    else if (transfer) canvas.dataset.scene = 'capture';
    else canvas.dataset.scene = model ? 'live' : 'plate';
    if (!model) {
      if (zoom > 0) put(mosaic.frame, artwork);
      else {
        put(night, rect);
        put(glaze, rect, color);
      }
      return;
    }
    put(model, rect, cameraOpacity);

    const shutter = aim > .645 && aim < .82 ? Math.sin(Math.PI * between(aim, .645, .82)) : 0;
    if (transfer > 0) {
      const lcd = live.photoScreen();
      const bottom = .21 + .46 * rect.w / (aspect * rect.h);
      const capture = [[.27, .21], [.73, .21], [.73, bottom], [.27, bottom]];
      const corners = transfer === 1 ? lcd : lcd.map(({ x, y }, i) => ({
        x: mix(capture[i][0], x, transfer),
        y: mix(capture[i][1], y, transfer),
      }));
      const screen = screenFrame(rect, corners);
      if (emerge > 0) emergeFromScreen(screen, artwork, emerge);
      else drawCameraScreen(screen, shutter * .28, ease(between(p, .40, .425)));
    }
    if (shutter > 0) {
      const point = live.flashPosition();
      const x = rect.x + point.x * rect.w;
      const y = rect.y + point.y * rect.h;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, rect.h * .19);
      glow.addColorStop(0, `rgb(255 243 216 / ${shutter * .7})`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, bounds.width, bounds.height);
    }
  }

  function heroMotion(now) {
    if (heroClock !== undefined && !maraEntry.active) heroSeconds += Math.min(now - heroClock, 100) / 1000;
    heroClock = now;
    if (maraEntry.active && active === hero) return true;
    if (active === hero && now - heroPaint < (mobile.matches ? 30 : 15)) return true;
    heroPaint = now;
    const bounds = prepare(hero);
    const rect = fit(bounds);
    const track = ease(between(heroSeconds, .42, 2.04));
    const sun = ease(between(heroSeconds, .43, 1.26)) * (1 - .62 * ease(between(heroSeconds, 1.45, live.duration)));
    const settings = { seconds: heroSeconds, roaming: true, orbit: .12 * track, push: .029 * track, sun };
    const model = drawLive(rect, { ...settings, hideActor: maraEntry.active });
    if (!model) return false;
    canvas.dataset.scene = 'live';
    canvas.dataset.motion = model.dataset.motion;
    const reveal = prepared ? 1 : ease(between(heroSeconds, 0, .26));
    const poster = hero.querySelector('img');
    if (reveal < 1 && poster.complete && poster.naturalWidth) put(poster, rect, 1 - reveal);
    put(model, rect, reveal);
    if (reveal === 1 && !maraEntry.active) {
      const firstFrame = !maraEntry.hero;
      const pose = live.framing();
      maraEntry.hero = {
        locate() {
          const { left, top } = hero.getBoundingClientRect();
          return { x: left + rect.x + pose.x * rect.w, y: top + rect.y + pose.y * rect.h, height: pose.height * rect.h };
        },
        take() {
          const render = live.traveler();
          prepare(hero);
          const backdrop = drawLive(rect, { ...settings, hideActor: true });
          if (backdrop) put(backdrop, rect);
          return render;
        },
      };
      if (firstFrame) document.dispatchEvent(new Event('mara-entry-ready'));
    }
    return true;
  }

  function scrollTarget() {
    const bounds = chapter.getBoundingClientRect();
    const travel = Math.max(1, bounds.height - sticky.clientHeight);
    return between((sticky.getBoundingClientRect().top - bounds.top) / travel, .045, .94);
  }

  function workspaceMotion(now) {
    if (workspaceClock !== undefined) workspaceSeconds += Math.min(now - workspaceClock, 100) / 1000;
    workspaceClock = now;
    if (active === workspace && now - workspacePaint < (mobile.matches ? 40 : 29)) return true;
    workspacePaint = now;
    const rect = fit(prepare(workspace));
    const width = Math.round(Math.min(rect.w * density, mobile.matches ? 520 : 900));
    const model = live.drawWorkspace({ width, seconds: workspaceSeconds });
    if (!model) return false;
    delete canvas.dataset.motion;
    canvas.dataset.scene = 'workspace';
    put(model, rect);
    return true;
  }

  function render(now) {
    raf = 0;
    if (root.classList.contains('opening-active')) return;
    if (!workspaceVisible || active !== workspace) workspaceClock = undefined;
    if (paused()) {
      descent.clear();
      maraEntry.hero = null;
      heroClock = undefined;
      workspaceClock = undefined;
      rehearsal = undefined;
      replayFinished = false;
      previousTime = undefined;
      if (active !== hero || systemMotion.matches || !live) attach(null);
      return;
    }
    if (sequence && descent.draw(live, now, schedule)) {
      heroClock = undefined;
      return;
    }
    if (visualVisible && sequence) {
      maraEntry.hero = null;
      heroClock = undefined;
      if (rehearsal !== undefined || replayFinished) {
        displayed = replayFinished ? 1 : clamp((now - rehearsal) / 6000);
        if (displayed >= 1) { replayFinished = true; rehearsal = undefined; }
      } else {
        const target = scrollTarget();
        const dt = Math.min(32, now - (previousTime ?? now - 16));
        if (active !== visual) displayed = target;
        if (Math.abs(target - displayed) < .0015) displayed = target;
        else displayed = mix(displayed, target, 1 - Math.exp(-dt / 60));
      }
      previousTime = now;
      delete canvas.dataset.motion;
      projection(displayed);
      if (rehearsal !== undefined || (!replayFinished && Math.abs(displayed - scrollTarget()) > .0015)) schedule();
      return;
    }
    previousTime = undefined;
    if (heroVisible && live && heroMotion(now)) {
      schedule();
      return;
    }
    heroClock = undefined;
    maraEntry.hero = null;
    if (workspaceVisible && live && workspaceMotion(now)) {
      schedule();
      return;
    }
    attach(null);
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (target === hero) {
        heroVisible = isIntersecting;
        if (isIntersecting) loadLive();
      } else if (target === visual) {
        visualVisible = isIntersecting;
        if (isIntersecting) { loadSequence(); loadLive(); }
      } else {
        workspaceVisible = isIntersecting;
        if (isIntersecting) loadLive();
      }
    }
    schedule();
  }, { threshold: .08 });
  observer.observe(hero);
  observer.observe(visual);
  observer.observe(workspace);

  const warmup = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadSequence();
  }, { rootMargin: '90% 0px' });
  warmup.observe(chapter);

  addEventListener('scroll', () => {
    if (paused()) return;
    replayFinished = false;
    schedule();
  }, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('mara-exit-ready', schedule);
  document.addEventListener('portfolio-open', schedule);
  document.addEventListener('portfolio-motion', () => {
    if (!paused() && visualVisible) loadSequence();
    if (!paused() && (heroVisible || visualVisible || workspaceVisible)) loadLive();
    schedule();
  });
  play.addEventListener('click', () => {
    if (paused()) return;
    replayFinished = false;
    rehearsal = performance.now();
    schedule();
  });
  return { prepareRoute };
}
