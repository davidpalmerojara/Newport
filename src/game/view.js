// The level's view of the WebGL renderer: the `R` object the engine expects (tierName, render, resize, setupPost,
// disposeScene), built either on the page's SHARED renderer (ctx.renderer: one renderer for the whole site) or on a
// canvas of its own (the standalone test page). Replaces the game's src/render/renderer.js (plataformgame @b48bd46):
// same tone mapping / colour space / shadow settings and the same jungle grade (render/env/grade.js), but it saves and
// restores every renderer setting it touches, so the other scenes of the page keep theirs.
import * as THREE from 'three';
import { setShaderQuality } from './engine/render/materials.js';
import { disposeScene } from './engine/engine/perf.js';
import { createGrade } from './engine/render/env/grade.js';

const isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent || ''));

/** 'low' | 'med' | 'high' from ?q=, ctx.quality or the device. */
export function pickTier(quality) {
  const q = new URLSearchParams(location.search).get('q');
  if (q === 'low' || q === 'med' || q === 'high') return q;
  if (quality && typeof quality === 'object') quality = quality.tier;   // the page's ctx.quality (src/core/quality.js)
  if (quality === 'medium') return 'med';
  if (quality === 'off') return 'low';
  if (quality === 'low' || quality === 'med' || quality === 'high') return quality;
  if (isMobile()) return (navigator.hardwareConcurrency || 4) >= 8 ? 'med' : 'low';
  return 'high';
}

/**
 * @param {{renderer?:THREE.WebGLRenderer, canvas?:HTMLCanvasElement, tier:'low'|'med'|'high', preserveDrawingBuffer?:boolean}} o
 */
export function createView(o) {
  const tierName = o.tier;
  const shared = !!o.renderer;
  setShaderQuality(tierName);
  const renderer = o.renderer ?? new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.preserveDrawingBuffer });
  if (!shared) {
    const maxDpr = { low: 1.25, med: 1.6, high: 2 }[tierName];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr, isMobile() ? 1.5 : Infinity));
  }
  const ours = {
    outputColorSpace: THREE.SRGBColorSpace, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.0,
  };
  let grade = null, gScene = null, gCam = null;
  const saved = {};
  const _size = new THREE.Vector2();

  function apply() {
    if (!shared) return;
    saved.outputColorSpace = renderer.outputColorSpace; saved.toneMapping = renderer.toneMapping;
    saved.toneMappingExposure = renderer.toneMappingExposure; saved.shadow = renderer.shadowMap.enabled;
    saved.shadowType = renderer.shadowMap.type; saved.autoClear = renderer.autoClear; saved.target = renderer.getRenderTarget();
    renderer.setRenderTarget(null);
  }
  function restore() {
    if (!shared) return;
    renderer.outputColorSpace = saved.outputColorSpace; renderer.toneMapping = saved.toneMapping;
    renderer.toneMappingExposure = saved.toneMappingExposure; renderer.shadowMap.enabled = saved.shadow;
    renderer.shadowMap.type = saved.shadowType; renderer.autoClear = saved.autoClear;
    renderer.setRenderTarget(saved.target);
  }
  function set() {
    Object.assign(renderer, ours);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.autoClear = true;
  }
  if (!shared) set();

  const R = {
    renderer, tierName, shared,
    /** (re)build the post chain for a level scene (none on 'low'). */
    setupPost(scene, camera) {
      grade?.dispose?.(); grade = null; gScene = scene; gCam = camera;
      if (tierName === 'low') return;
      grade = createGrade({ renderer, scene, camera, tier: 'high', bloom: tierName === 'high', fxaa: tierName === 'high' });
    },
    resize(w, h) {
      if (!shared) renderer.setSize(w, h, false);
      renderer.getSize(_size);
      grade?.setSize(_size.x, _size.y);
    },
    /** Drawing-buffer aspect (CSS px) of the renderer's canvas. */
    aspect() { renderer.getSize(_size); return _size.y ? _size.x / _size.y : 16 / 9; },
    render(scene, camera) {
      apply(); set();
      try {
        if (grade && scene === gScene && camera === gCam) grade.render(); else renderer.render(scene, camera);
      } finally { restore(); }
    },
    disposeScene(scene) { const r = disposeScene(scene); renderer.info.render.frame++; return r; },
    dispose() {
      grade?.dispose?.(); grade = null;
      if (!shared) { renderer.dispose(); renderer.forceContextLoss?.(); }
    },
  };
  return R;
}
