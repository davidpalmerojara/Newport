// Entry of the standalone test bundle (production/build-mara-demo.mjs → tmp/game-test/mara-game.js, used by
// production/game-test.html). The page imports src/game/index.js / src/game/mount.js directly; this only re-exports.
export * from '../src/game/index.js';
export { mountLevel } from '../src/game/mount.js';
export { default as level } from '../src/game/level.js';
export { default as shortLevel } from '../src/game/level-short.js';
export * as THREE from 'three';   // (the test page's ?shared mode builds a renderer of its own with the same three)
