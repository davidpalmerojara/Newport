import { LevelBuilder } from '@mara/levels/builder.js';

const level = new LevelBuilder(45, 16);
level.ground(0, 10, 3);
level.put(4, 3, 'S').put(8, 3, '>');
level.coins(6, 7, 3);

// A short jump. The lower shelf gives her room to try again if she misses.
level.ground(11, 13, 2);
level.ground(14, 24, 4);
level.arc(10, 15, 4, 2);
level.put(18, 4, 'K');
level.coins(20, 22, 4);

// Two wide steps lead to the sun totem.
level.ground(25, 27, 5);
level.ground(28, 44, 6);
level.coins(27, 27, 7).coins(29, 32, 7);
level.put(35, 6, 'G');

level.prop('ruin_arch', 4.5, 3, -3.1, 1.08, .12);
level.prop('temple_stepped', .6, 0, -11, .40, -.22);
level.prop('ruin_pillar_a', 17.5, 2.2, -4, .64, .2);
level.prop('ruin_arch', 36.5, 5.8, -4, .84, -.12);
level.prop('ruin_pillar_b', 39, 4.6, -3.1, .6, .4);

export default {
  id: 'portfolio-threshold',
  name: 'El umbral de la selva',
  seed: 8429,
  time: 90,
  map: level.toRows(),
  props: level.props,
};
