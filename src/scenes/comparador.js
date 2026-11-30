/**
 * comparador — #tesela. Pure HTML beat: the real comparator (Tesela vs WebP with
 * measured numbers). The mosaic above keeps its last frame (track.hold). On
 * entering, decoding starts; a jump from the menu shows the equal-size view.
 */
import { mountTesela } from './shared/comparator.js';

let comparator = null;

export default {
  id: 'comparador',
  async load() {
    comparator = await mountTesela().catch(() => null);
  },
  enter(ctx, { jump }) {
    if (!comparator) return;
    if (jump) comparator.setMode('equalSize');
    comparator.activate();
  },
  update() { return false; },
  exit() {},
  dispose() {
    comparator?.destroy();
    comparator = null;
  },
};
