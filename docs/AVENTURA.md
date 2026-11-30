# La aventura de Mara — arquitectura y contratos

Documento de coordinación del rediseño (rama `aventura-mara`). Lo mantiene el coordinador; los agentes lo leen antes de
tocar nada y no cambian los contratos sin acordarlo.

## Punto de partida

La versión importada ya tiene el héroe en three.js con los modelos reales de Mara Vey (`plates.js`,
`production/live-scene.js`, `mara-shot.js`, `mara-walk.js`, hoy sustituidos por los dioramas de arte y `src/mara`), un nivel jugable con el motor real (`mara-demo.js`,
`assets/mara-demo/`), una liana 2D (`mara-exit.js`), la foto y el visor, el mosaico (`mara-mosaic.js`), el decodificador
real de Tesela y un diorama de trabajo (`production/mara-workspace.js`, hoy `diorama-workspace.glb`). Se evoluciona, no se reescribe:
HTML estático + módulos ES + esbuild. Sin React: no aporta nada aquí y el contenido profesional debe seguir en HTML
indexable.

Problemas que hay que resolver (auditoría del 30-11-2026):
1. Dos copias de three.js; tres bucles de animación sincronizados a mano; un global compartido (`mara-entry.js`).
2. El nivel no se puede reconstruir desde el repo (depende de `.research/` y `tmp/`).
3. Carga bloqueante de ~12 MB antes de ver nada.
4. Falta el final: mosaico → pantalla del portátil, cerrar el portátil, caminar hasta el contacto.
5. El comparador no es Tesela frente a WebP con datos honestos.
6. La liana es un dibujo 2D; el nivel es muy corto (45×16) y se pausa al hacer scroll; el espacio hace scroll.

## Principios

- **Un solo director.** `src/core/director.js` es la única pieza que decide qué escena está activa, quién manda en la
  cámara y quién recibe la entrada. Las escenas no se llaman entre sí.
- **Un solo three.js, un solo renderer, un solo bucle.** Todo el código importa `three` desde el paquete; esbuild empaqueta
  con `splitting` en `assets/app/` y comparte el chunk de three.
- **El contenido profesional no depende del canvas.** Todo el texto (quién soy, proyectos, experiencia, contacto, CV) es
  HTML semántico que se lee sin JS, sin WebGL y con movimiento reducido.
- **Carga progresiva.** El héroe se ve rápido (cartel estático + escena ligera); el nivel, la liana, Tesela y el taller se
  cargan cuando se acercan. Nada de pantalla de carga que bloquee la página.
- **Veracidad.** Ninguna cifra de Tesela que no salga de un archivo real medido con el código de Tesela. Ninguna
  experiencia profesional que no esté en `cv/content.js`.

## Estructura de carpetas y propietarios

| Ruta | Propietario | Qué es |
| --- | --- | --- |
| `src/core/**` | integración | director, máquina de estados, línea de tiempo del scroll, renderer, cámara, entrada, carga, calidad |
| `src/scenes/**` | integración (usa lo de los demás) | una escena por tramo: `hero`, `caida`, `nivel`, `liana`, `tesela-foto`, `visor`, `taller`, `cierre` |
| `src/mara/**` | personaje | modelo, rig y poses de Mara (traído de plataformgame), comportamientos y acciones nuevas |
| `src/game/**` | juego | motor recortado de Mara Vey (traído de plataformgame), nivel del portfolio, controles táctiles |
| `src/tesela/**`, `tesela.css`, `production/tesela/**`, `assets/tesela-compare/**` | Tesela | comparador honesto y su manifiesto |
| `production/blender/**`, `assets/models/**`, `ART_DIRECTION.md`, `ASSET_CREDITS.md`, `docs/STORYBOARD.md` | arte | escenarios, props, dirección artística |
| `index.html`, `portfolio.css`, `cinema.css`, `portfolio.js`, `production/build*.mjs`, `package.json` | integración | página, estilos, build |
| `production/qa/**`, `tests/**` | QA | pruebas de navegador, rendimiento, accesibilidad |

Nadie toca archivos de otro propietario: si necesita un cambio, lo pide al coordinador. Código traído de plataformgame:
copia recortada con su ruta de origen y la revisión en la cabecera de cada archivo (juego: `w1/playtest` @ `b48bd46`; rig de Mara: `9d73d6c`); no se modifica el repo del
juego.

## Contratos

### Escena (`src/scenes/*.js`)
```js
export default {
  id: 'hero',                 // id de la escena = id de la sección HTML (#inicio, #mara-vey, #tesela, #experiencia, #contacto)
  async load(ctx) {},         // carga assets (se llama antes de que haga falta; puede tardar)
  enter(ctx, { from, direction, jump }) {}, // jump=true si se llega por la navegación (sin reproducir lo anterior)
  update(ctx, dt, progress) {},              // progress 0..1 dentro de su tramo de scroll (o null si es un estado libre)
  exit(ctx, { to, direction }) {},
  dispose(ctx) {},
}
```
`ctx = { three, renderer, scene, camera, director, mara, input, quality, reducedMotion, assets }`.
Solo la escena activa (y la siguiente durante un fundido) recibe `update`. Las escenas inactivas no consumen GPU.

### Mara (`src/mara/index.js`)
```js
const mara = await createMara(ctx)       // un único Object3D reutilizado por todas las escenas
mara.object3d
mara.update(dt)                          // lo llama el director una vez por fotograma
mara.setLocomotion({ vx, vy, grounded, facing, onLiana, ... })  // modo juego/libre (mismo contrato que heroRig del juego)
mara.play(action, opts) -> Promise       // acciones con nombre: 'jumpDown','land','walkTo','lookAround','idle',
                                         // 'takeOutCamera','aimCamera','shoot','putAwayCamera','grabLiana','descendLiana',
                                         // 'letGoLand','sitDown','type','think','glance','closeLaptop','standUp'
mara.setLookTarget(vec3 | null)          // seguimiento de cabeza suave
mara.attach(prop, 'handR'|'handL'|'both')
mara.on('event', fn)                     // 'contact:footL', 'shutter', 'laptopClosed'...
```
Ninguna escena mueve huesos directamente. El juego también usa este rig.

### Juego (`src/game/index.js`)
```js
const game = await mountGame(ctx, { container, onEvent })  // usa el renderer y la Mara compartidos
game.start({ fromDrop: true })   // Mara cae y aterriza en el inicio real del nivel
game.pause(); game.resume(); game.restart(); game.skip(); game.dispose()
onEvent: 'ready' | 'started' | 'paused' | 'won' | 'skipped' | 'lost'
```
Mientras el juego está activo, el director le cede la entrada y bloquea el scroll por teclado (espacio y flechas) solo
sobre el canvas enfocado; siempre hay «Pausa», «Reiniciar», «Saltar el juego» y «Seguir el portfolio».

### Tesela (`src/tesela/comparator.js`)
`mountComparator(el, { manifestUrl })`: componente HTML autocontenido (funciona sin la aventura). Todos los números
salen de `assets/tesela-compare/manifest.json`, generado por `production/tesela/build-compare.mjs` con el códec real.

### Máquina de estados narrativa
`hero.intro → hero.explore → caida → nivel.listo → nivel.jugando ⇄ nivel.pausa → nivel.ganado | nivel.saltado →
liana → tesela.llegada → tesela.foto → visor → mosaico → comparador → pantalla → taller → taller.cerrar → cierre`.
El scroll mueve la aventura salvo en `nivel.jugando`, `nivel.pausa`. La navegación del menú salta a cualquier sección y
pone su estado de reposo (`jump=true`). Volver atrás nunca duplica escenas. `prefers-reduced-motion` o «Saltar la
aventura» muestran fotogramas fijos y el contenido.

## Calidad visual

Lo fija `ART_DIRECTION.md` (arte). Cada escena: maqueta flotante con silueta clara, una luz principal cálida y un relleno
frío, sombras de contacto, profundidad con niebla suave; misma escala de Mara (1,7 m) en todas.
