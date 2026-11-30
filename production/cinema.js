import {
  ACESFilmicToneMapping, AmbientLight, AnimationClip, AnimationMixer, DataTexture,
  DirectionalLight, Group, HemisphereLight, LinearFilter, LinearMipmapLinearFilter,
  LoopOnce, OrthographicCamera, RedFormat, RepeatWrapping, Scene, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const root = document.documentElement;
const hero = document.querySelector('.hero-art');
const transition = document.querySelector('.cinema');
const visual = transition.querySelector('.cinema-visual');
const sticky = transition.querySelector('.cinema-sticky');
const play = transition.querySelector('.cinema-play');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let heroVisible = false;
let cinemaVisible = false;
let frame = 0;
let introStart = null;
let playStart = null;
let replayComplete = false;
let currentCanvas = null;

function paused() {
  return document.hidden || prefersReducedMotion.matches || root.classList.contains('motion-paused');
}

export async function mount() {
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setClearColor(0, 0);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    const model = await new GLTFLoader().loadAsync(new URL('./arch-to-tesela.glb', import.meta.url).href);
    if (!model.animations.length) throw new Error('La escena no contiene la transformación.');
    start(renderer, model);
  } catch {
    renderer?.dispose();
    root.classList.remove('cinema-ready');
  }
}

function start(renderer, model) {
  // A single shared grayscale relief adds fine surface grain to the glTF
  // materials. Blender's procedural noise is retained in the still renders.
  const size = 128;
  const heights = new Uint8Array(size * size);
  let seed = 198402;
  for (let i = 0; i < heights.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    heights[i] = 72 + (seed >>> 25);
  }
  const grain = new DataTexture(heights, size, size, RedFormat);
  grain.magFilter = LinearFilter;
  grain.minFilter = LinearMipmapLinearFilter;
  grain.wrapS = grain.wrapT = RepeatWrapping;
  grain.generateMipmaps = true;
  grain.needsUpdate = true;
  model.scene.traverse(object => {
    if (!object.isMesh) return;
    object.material.bumpMap = grain;
    object.material.bumpScale = .048;
  });

  const scene = new Scene();
  const sculpture = new Group();
  sculpture.add(model.scene);
  scene.add(sculpture);
  scene.add(new AmbientLight(0xe7dacc, .45));
  scene.add(new HemisphereLight(0xdde8e5, 0x35322e, 1.1));
  for (const [color, power, coords] of [
    [0xffefd9, 2.75, [-4, 7, 6]],
    [0xb7c9c3, .88, [4, 3, 5]],
    [0xffc795, 3.35, [4, 4, -3]],
  ]) {
    const light = new DirectionalLight(color, power);
    light.position.set(...coords);
    scene.add(light);
  }
  const camera = new OrthographicCamera(-4, 4, 4, -4, .1, 55);
  const mixer = new AnimationMixer(model.scene);
  // Blender exports each tile's action separately. Sample them together at a
  // common time so reverse scrolling also returns every piece to its place.
  const clip = new AnimationClip('Arch to Tesela', -1, model.animations.flatMap(animation => animation.tracks));
  const action = mixer.clipAction(clip).setLoop(LoopOnce, 0);
  action.clampWhenFinished = true;
  action.play();
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'cinema-canvas';
  const measurement = { width: 0, height: 0 };

  function attach(container) {
    if (currentCanvas === container) return;
    currentCanvas?.removeAttribute('data-rendering');
    currentCanvas = container;
    if (!container) {
      canvas.remove();
      return;
    }
    container.append(canvas);
    container.dataset.rendering = '';
    measurement.width = 0;
  }

  function draw(container, progress, angle, lift = 0) {
    attach(container);
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    if (measurement.width !== width || measurement.height !== height) {
      measurement.width = width;
      measurement.height = height;
      const aspect = width / height;
      const view = 7.80 * Math.max(1, .88 / aspect);
      camera.top = view / 2;
      camera.bottom = -view / 2;
      camera.left = -view * aspect / 2;
      camera.right = view * aspect / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(devicePixelRatio, width > 1000 ? 1.3 : 1.5));
      renderer.setSize(width, height, false);
    }
    camera.position.set(5 - progress, 6.0 - progress * 1.7, 18);
    camera.lookAt(0, .48 - progress * .10, 0);
    sculpture.rotation.y = angle;
    sculpture.position.y = lift;
    action.paused = false;
    mixer.setTime(progress * (clip.duration - .001));
    renderer.render(scene, camera);
  }

  function render(now) {
    frame = 0;
    if (paused()) {
      introStart = null;
      playStart = null;
      replayComplete = false;
      attach(null);
      return;
    }
    if (cinemaVisible) {
      const bounds = transition.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - sticky.clientHeight);
      const top = sticky.getBoundingClientRect().top;
      let progress = Math.min(1, Math.max(0, ((top - bounds.top) / distance - .07) / .86));
      if (playStart !== null || replayComplete) {
        progress = replayComplete ? 1 : Math.min(1, (now - playStart) / 2400);
        if (progress === 1) {
          replayComplete = true;
          playStart = null;
        }
      }
      draw(visual, progress, .12 - progress * .27);
      transition.dataset.step = progress < .28 ? 'arch' : progress > .78 ? 'tesela' : 'between';
      if (playStart !== null) schedule();
    } else if (heroVisible) {
      if (introStart === null) introStart = now;
      const progress = Math.min(1, (now - introStart) / 1650);
      const drift = (1 - progress) ** 3;
      draw(hero, 0, -.58 * drift, -.35 * drift);
      if (progress < 1) schedule();
    } else {
      attach(null);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  root.classList.add('cinema-ready');
  play.hidden = false;
  const onScroll = () => {
    if (!cinemaVisible || paused()) return;
    replayComplete = false;
    schedule();
  };
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) heroVisible = entry.isIntersecting;
      else cinemaVisible = entry.isIntersecting;
    }
    schedule();
  }, { threshold: .15 });
  visibility.observe(hero);
  visibility.observe(visual);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('portfolio-motion', schedule);
  prefersReducedMotion.addEventListener('change', schedule);
  play.addEventListener('click', () => {
    if (paused()) return;
    replayComplete = false;
    playStart = performance.now();
    schedule();
  });
  canvas.addEventListener('webglcontextlost', () => {
    visibility.disconnect();
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
    document.removeEventListener('portfolio-motion', schedule);
    prefersReducedMotion.removeEventListener('change', schedule);
    cancelAnimationFrame(frame);
    attach(null);
    play.hidden = true;
    root.classList.remove('cinema-ready');
  });
}
