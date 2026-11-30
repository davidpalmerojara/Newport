// Entry of the standalone test bundle (production/build-mara-demo.mjs → tmp/game-test/mara-game.js, used by
// production/game-test.html). The page imports src/game/index.js directly; this file only re-exports it.
export * from '../src/game/index.js';
export { default as level } from '../src/game/level.js';
export * as THREE from 'three';   // (the test page's ?shared mode builds a renderer of its own with the same three)
