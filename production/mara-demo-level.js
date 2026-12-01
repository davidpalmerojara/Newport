// Prints a portfolio level as its ASCII map, with the anchors the page's beats use:
//   node production/mara-demo-level.js [short]      (default: the long «El umbral», src/game/level.js)
const short = process.argv[2] === 'short';
const mod = await import(short ? '../src/game/level-short.js' : '../src/game/level.js');
const level = mod.default, { W, H } = mod;

const rows = level.map;
console.log(`${level.name}${short ? ' (corto)' : ''} — ${W} × ${H} tiles (row label = y of the tile, from the bottom)`);
rows.forEach((r, i) => console.log(`${String(H - 1 - i).padStart(2)} ${r}`));
let ruler = '   ';
for (let x = 0; x < W; x++) ruler += x % 10 === 0 ? String(x / 10 % 10) : x % 5 === 0 ? '+' : ' ';
console.log(ruler);
if (level.movers?.length) console.log('movers', JSON.stringify(level.movers));
if (level.lianas?.length) console.log('lianas', JSON.stringify(level.lianas));
console.log('anchors', JSON.stringify(level.anchors));
console.log('coins', rows.join('').split('o').length - 1);
