// Prints the portfolio level «El umbral» (src/game/level.js) as its ASCII map, with the anchors the page's beats use:
//   node production/mara-demo-level.js
import level, { W, H } from '../src/game/level.js';

const rows = level.map;
console.log(`${level.name} — ${W} × ${H} tiles (row label = y of the tile, from the bottom)`);
rows.forEach((r, i) => console.log(`${String(H - 1 - i).padStart(2)} ${r}`));
let ruler = '   ';
for (let x = 0; x < W; x++) ruler += x % 10 === 0 ? String(x / 10 % 10) : x % 5 === 0 ? '+' : ' ';
console.log(ruler);
console.log('lianas', JSON.stringify(level.lianas));
console.log('anchors', JSON.stringify(level.anchors));
console.log('coins', rows.join('').split('o').length - 1);
