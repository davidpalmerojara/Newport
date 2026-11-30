/**
 * The ONE three.js renderer of the page. Scenes never create their own: they
 * receive it in ctx.renderer. It renders offscreen; scenes copy its canvas into
 * the visible 2D surfaces of the stage (see stage.js).
 */
import { WebGLRenderer } from 'three';

export function createSharedRenderer({ onLost } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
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
