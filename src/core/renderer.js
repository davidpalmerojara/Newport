/**
 * The ONE three.js renderer of the page. Scenes never create their own: they
 * receive it in ctx.renderer. It renders offscreen; scenes copy its canvas into
 * the visible 2D surfaces of the stage (see stage.js).
 */
import { WebGLRenderer } from 'three';

/** The context attributes of the one renderer (the page's WebGL probe uses them too). */
export const CONTEXT_ATTRIBUTES = { alpha: true, antialias: true, powerPreference: 'low-power', depth: true, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false };

/** `canvas` + `context`: the probe's, so the page never creates a second WebGL context. */
export function createSharedRenderer({ onLost, canvas: probeCanvas, context } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ ...CONTEXT_ATTRIBUTES, canvas: probeCanvas, context });
  } catch {
    return null;
  }
  const canvas = renderer.domElement;
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    onLost?.();
  });
  return renderer;
}
