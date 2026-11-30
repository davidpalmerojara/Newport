// «El umbral» — the portfolio's short level, in world 1's style (the game's 1-1 «Emerald Threshold»: mossy limestone,
// the ruined arch, the Sun Temple silhouette, the jungle basin and a waterfall far away), authored with the game's own
// LevelBuilder DSL (engine/levels/builder.js). 75 × 18 tiles; x = column, y = row from the BOTTOM (feet stand on y).
//
//   y
//  17 ·······································································|·  ← open sky over the start: the
//  16 ······································L···································L··    page's «caída» drops Mara in
//  15 ······································|···································|··
//  14 ······································|···································|··
//  13 ······································|·············G (sun totem) ·······|··
//  12 ······································|···································|··
//  11 ·································oooooo··|····································|··
//  10 ·································======·|·o··································|··
//   9 ·····································oo|·o·o·································|··
//   8 ·····················o·o·········o······|········oo·o·o··········              |··
//   7 ···········o········o···o······%#########·······################ ... ######## |··
//   6 ·········o···o·····o·····o····%%#########·······################ ... ######## |··
//   5 ····S···o·····o··········K···%%%#########·······################ ... ######## |··
//   4 ··>·······####################%%%#########·······################ ... ######## |··
//   3 ##########################  ##############       ################ ... ######## |··
//      0    5    10   15   20   25   30   35   40   45   50   55   60   65   70   75
//
// (schematic: see the code for exact tiles.) Beats, left to right, for a first-time player (≈ 35-50 s; a scripted run
// takes ≈ 15 s):
//   1. Arrival (x 0-14): flat meadow under the open sky, in front of the ruined arch; a carved arrow says «this way»
//      and a coin trail along the floor teaches walking / running (Shift).
//   2. First hop (x 15): a one-tile step with a coin arc over it: the first jump.
//   3. The pool gap (x 23-26): a 4-tile gap over the jade pool (a walking jump clears it), coins on the arc.
//      Checkpoint totem at x 29.
//   4. The ledge climb (x 32-35): a small carved stair up to the high ledge (top 7). Optional: a rope-bridge plank
//      over the ledge with a coin trail (jump up through it).
//   5. The swinging liana (x 48-54): a 7-tile gap; the liana hanging over it catches her when she jumps from the
//      ledge (the game's auto-catch); Jump lets go. A long run-jump also clears it. A miss is never a death: the game's
//      Helping Breeze (Explorer preset) floats her back to the last safe ground in one second.
//   6. The goal (x 64): the Sun Totem on the final platform. After the grab she walks to the platform's edge (x 70.3)
//      and strikes the victory pose facing the long liana that hangs past the edge into the depths (x 72): the page's
//      «liana» beat grabs it and descends towards Tesela.
import { LevelBuilder } from './engine/levels/builder.js';

export const W = 75, H = 18;
const b = new LevelBuilder(W, H);
const WY = -3.2;   // water surface (game/levelBuilder.js WATER_Y)

// 1. arrival
b.ground(0, 14, 3);
b.put(4, 3, 'S');
b.put(7, 3, '>');                        // carved arrow glyph: «this way»
b.coins(9, 12, 3);                       // walk / run trail on the floor
// 2. first hop: a one-tile step
b.ground(15, 22, 4);
b.arc(13, 17, 4, 2);                     // coin arc over the step (the first jump)
b.coins(19, 21, 4);
// 3. the pool gap (23-26) and the checkpoint
b.arc(22, 27, 5, 3);                     // coins on the jump's arc
b.ground(27, 35, 4);
b.put(29, 4, 'K');                       // checkpoint totem
// 4. the ledge climb: a carved stair (tops 5, 6, 7) up to the high ledge
b.stairs(32, 4, 3);
b.ground(35, 47, 7);
b.coins(33, 34, 7);
b.plank(39, 44, 10); b.coins(39, 44, 11);   // optional rope bridge with a coin trail (jump up through it)
b.column(37, 8, 9);                      // two coins pointing up at the bridge
// 5. the swinging liana over the 7-tile gap (48-54)
b.liana(50, 16, 6);                      // pivot (50.5, 16), tip 10: her swing-bottom feet ≈ 1.2 above the ledges
b.arc(46, 56, 9, 2);                     // the swing's arc
// 6. the final platform, the Sun Totem and the long liana past the edge
b.ground(55, 70, 7);
b.coins(57, 61, 8);
b.put(64, 7, 'G');
b.liana(72, 17, 15, { sway: 2 });        // the long rope into the depths (tip at y 2): the page's «liana» beat

// set dressing (purely visual; z ≤ -3 behind the play strip, z ≥ 3 in front)
b.prop('env_ruin_arch', 5, WY - 0.1, -11, 1.45, 0.25)    // the threshold: the ruined arch behind the start
  .prop('rock_mossy_b', 1, WY, -4.6, 2.0, 0.3)
  .prop('heliconia', 13.2, 3, -2.0, 1.1, 0)
  .prop('ruin_pillar_b', 25, WY, -5.2, 1.15, 0.4)         // a broken column standing in the pool under the first gap
  .prop('monstera', 30.6, 4, -2.0, 1.15, 0.5)
  .prop('vine_hang', 39.15, 13.6, -0.55, 2.55, 0.8).prop('vine_hang', 44.85, 13.6, -0.55, 2.55, 2.4)
  .prop('rock_mossy_b', 51, WY, -6, 2.4, 1.1)
  .prop('fern', 46.5, 7, 2.6, 1.6, 1.2)
  .prop('heliconia', 58.6, 7, -2.0, 1.2, 1)
  .prop('fern', 67.5, 7, 2.6, 1.5, 0.3)
  .prop('temple_stepped', 92, WY - 1, -58, 1.9, -0.12);   // where the level walks toward: the Sun Temple's silhouette

export default {
  id: 'umbral',
  name: 'El umbral',
  seed: 1771,
  map: b.toRows(),
  lianas: b.lianas,
  props: b.props,
  waterfalls: [{ x: 40, z: -54, h: 24, w: 4 }],
  clearStopX: 70.25,       // after the goal she walks to the edge, by the long liana, and stops (game/game.js)
  /** Points the page's other beats use (world units; the gameplay plane is z = 0). */
  anchors: {
    start: { x: 4.5, y: 3 },                   // where the «caída» lands her (open sky above)
    goal: { x: 64.5, y: 7 },
    edge: { x: 70.25, y: 7 },                  // where she stands after the win
    liana: { x: 72.5, y: 17, tipY: 2, id: 1 }, // the long rope: pivot and tip (the «liana» beat)
  },
};
