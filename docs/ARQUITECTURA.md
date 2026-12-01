# Arquitectura de la portada

Lo que hay debajo de `index.html`. La dirección (planos, texto, presupuestos) está en [DIRECCION.md](DIRECCION.md);
aquí se explica cómo está construido y cómo se trabaja con ello.

## Resumen

- **Una página HTML indexable.** Todo el contenido profesional es HTML y se lee sin JS, sin WebGL y con movimiento
  reducido. El JS solo añade la película encima.
- **La historia es una película prerrenderizada.** Tres tomas de Blender (`assets/posters/shot1..3/`) son secuencias de
  fotogramas WebP que se recorren con el scroll en un `<canvas>` 2D (`src/film`). No hay WebGL ni three.js en la
  historia. Solo hay dos piezas vivas: el comparador de Tesela (HTML + WASM) y el nivel corto, que es opcional.
- **Un paquete.** `production/bundle.mjs` compila `src/core/main.js` con esbuild (ESM + `splitting`) en `assets/app/`.
  La entrada pesa unos 11 KB. La película, el comparador y el nivel son trozos aparte. three.js y el motor solo se
  descargan al pulsar «Jugar el nivel».
- **Un director, un bucle.** `src/core/director.js` decide qué escena está activa (una toma de película o el
  comparador) y lleva un solo `requestAnimationFrame`, que duerme cuando nadie pide fotogramas.
- **Sin pantalla de carga.** El fotograma 0 de P01 es el cartel (LCP) y está en el HTML. Los fotogramas se piden
  después del primer pintado y solo cuando su toma está cerca.

## Película (`src/film`)

| Archivo | Qué hace |
| --- | --- |
| `shots.js` | Las tomas y sus planos: rangos de fotogramas, vh de scroll y textos que se funden (`copy`). Son los valores con los que se maqueta la página; al llegar `shotN.json` se sustituyen por los suyos (`applyManifest`: claves `pNN` / `pNN_parte`, `scroll_vh`, `sets`; `pNN_loop` es un bucle; `shot1.json` usa `loop` y `action_end`). |
| `player.js` | Reproductor de una toma: elección del conjunto de fotogramas, carga, decodificación y dibujo. |
| `scene.js` | Cada toma es una escena del director. Funde los textos de cada plano (`[data-film-copy]`). |

**Conjunto de fotogramas** (`pickSet`, uno por visita):
- En retrato, `720m`.
- En apaisado, `1280` por defecto. `1440` solo si el lienzo mide más de 1400 px físicos de ancho y la conexión es
  `4g` sin Save-Data.
- Si una toma no tiene el conjunto pedido, usa el más cercano que tenga.
- `production/film/derive-set.py` genera `frames-1280` a partir de `frames-1440` (q45) y lo añade al `shotN.json`.
  Hay que volver a ejecutarlo con cada render nuevo a 1440. Las tomas 2 y 3 lo tienen derivado; la toma 1 trae el
  suyo de arte.

**Carga** (presupuestos en DIRECCION §6.3):
- Nada antes de que la sección de la toma esté a 1,5 pantallas.
- **Primera pasada a paso 2** (paso 3 en la toma 3, `stride` en `shots.js`): 1 de cada 2 fotogramas en una ventana
  alrededor de la posición (32 por delante y 8 por detrás), y después 1 de cada 8 (12 en la toma 3) hasta 96 por
  delante. Si el scroll va a más de unos 30 fotogramas/s, el paso se dobla.
- **Fotogramas intermedios:** solo alrededor del fotograma actual, con el scroll lento o parado y una conexión rápida.
  Nunca dentro de un bucle.
- **Peticiones:** como mucho 6 a la vez en toda la página (`fetch` con `priority`). Se aborta lo que sale de la
  ventana.
- **Memoria:** los fotogramas se guardan comprimidos (`Blob`) y se decodifican con `createImageBitmap`. Se mantienen
  pocos decodificados (LRU de 8 en escritorio y 4 en móvil).
- **Mientras falta el fotograma exacto** se dibuja el más cercano. Debajo siempre está el cartel, así que el escenario
  nunca queda vacío.

**Reproducción:**
- El fotograma sigue al scroll con amortiguación crítica (k ≈ 12 s⁻¹). Al volver atrás se ven los fotogramas en
  orden inverso, exactos.
- Los bucles (el reposo de P01, P10 y P12) se reproducen por tiempo a 24 fps, solo si la toma se ve y la pestaña está
  activa.

**Relevos:**
- **P02 → P03:**
  - La sección del nivel se desliza por debajo del escenario fijo del héroe, que es opaco, y queda fijada en su sitio
    los últimos `--film-handoff` vh de P02.
  - En los últimos 6vh el escenario se funde sobre el nivel mientras las hojas llenan el cuadro (regla `stage`).
  - Solo el escenario recibe el puntero (`pointer-events`).
- **P07 → P08:**
  - El último fotograma de P07 es `mara-foto` a *cover*: la foto ocupa el ancho del cuadro, centrada.
  - La escena `comparador` coloca el `.tc-stage` exactamente sobre esa foto y lo encoge (FLIP) hasta su tarjeta
    (`html[data-handover]`).
  - El texto del comparador aparece solo cuando la imagen ha llegado.
- **P08 → P09:** el fotograma 0 de P09 es la foto en la pantalla del portátil. Hoy la toma entra desde abajo; el FLIP
  inverso de DIRECCION §3.3 queda pendiente.

**Toma 3 (P09–P12):**
- 571 fotogramas (`1440`, `1280` derivado y `720m`); P11 dura 130vh e incluye el tablón (`p11_plank`, una marca dentro
  del plano, no un plano: `applyManifest` ignora las claves cuyo rango cae dentro de otro plano).
- Con un render nuevo: `derive-set.py`, el `shot3.json` de arte y, si cambian los vh, `--film-scroll` en `cinema.css`
  (hoy 385 = 370 de planos + 15 de reposo final).
- `#experiencia` y `#contacto` son paneles de papel dentro del escenario. Se funden con la película, pero siguen en el
  orden de tabulación: al enfocarlos, la página salta a su reposo.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `src/core/main.js` | Entrada. Crea el director y la línea de tiempo; navegación interna, historial, enlaces profundos, «Ver sin animación», enfoque de los paneles y el gancho de QA `window.__adventure`. |
| `src/core/director.js` | Bucle único, ciclo de vida de escenas (`load/enter/update/exit/dispose`), suavizado del scroll, `jumpTo(section, element)`, pestaña oculta y redimensionado. |
| `src/core/beats.js` | Los tramos: qué escena ocupa cada trozo de scroll, medido del HTML y de los vh de cada plano, y el reposo de cada sección. |
| `src/core/timeline.js`, `state.js` | Posición de scroll → tramo + progreso; máquina de estados narrativa (`<html data-adventure>`, evento `adventure:state`). |
| `src/core/motion.js`, `util.js`, `loader.js` | Preferencia de movimiento (incluye Save-Data / 2g / 3g) y utilidades. |
| `src/film/` | La película (arriba). |
| `src/scenes/comparador.js` | P08: activa el comparador y hace el FLIP desde el último fotograma de P07. |
| `src/scenes/nivel.js` | P03: monta el nivel corto con «Jugar el nivel» (`src/game/mount.js`). |
| `src/scenes/shared/comparator.js` | Monta `src/tesela/comparator.js` sobre su bloque estático. |
| `production/build.mjs` | `dist/`: las páginas públicas, solo los assets que usan y los conjuntos de fotogramas que lista cada `shotN.json` (la animática `anim`/`animm` solo si una toma no tiene otra cosa). |

## Tramos y estados

| Tramo | Escena | Sección (reposo) | Estado(s) |
| --- | --- | --- | --- |
| `hero` | `shot1`, P01 | `#inicio` | `hero.intro` (bucle) → `hero.explore` |
| `caida` | `shot1`, P02 | — | `caida` |
| `nivel` | — (fotograma fijo y tarjeta; el nivel vivo solo con «Jugar») | `#mara-vey` | `nivel.listo`, `nivel.jugando` ⇄ `nivel.pausa`, `nivel.ganado`, `nivel.saltado` |
| `ficha` | — (HTML) | — | `nivel.ficha` |
| `liana` | `shot2`, P05 | `#proyeccion` | `liana` |
| `tesela-foto` | `shot2`, P06 | — | `tesela.llegada` → `tesela.foto` |
| `visor` | `shot2`, P07 (empuje) | — | `visor` |
| `mosaico` | `shot2`, P07 (teselas y reposo) | — | `mosaico` |
| `comparador` | comparador (HTML vivo) | `#tesela` | `comparador` |
| `pantalla` | `shot3`, P09 | — (`#pantalla` → `#experiencia`) | `pantalla` |
| `taller` | `shot3`, P10 (bucle) | `#experiencia` | `taller` |
| `cierre` | `shot3`, P11–P12 | `#contacto` (tras el saludo) | `taller.cerrar` → `cierre` |

- **Altura de la página:** el CSS solo añade espacio de scroll con `html.adventure`. Cada toma fija su escenario bajo
  la cabecera durante sus vh (`--film-scroll`, el mismo total que su `shotN.json`), y el nivel tiene su banda
  `.nivel-track`. Sin la película, la página vuelve a su altura natural.
- **El scroll es nativo:** el director solo lee `scrollY`.
- **Enlaces internos:** los `#…` saltan al reposo de su sección, guardan la entrada en el historial y mueven el foco al
  encabezado. Los anclajes antiguos (`#top`, `#projects`, `#experience`, `#contact`, `#stack`, `#about`,
  `#p-tesela`, `#umbral-mara`, `#pantalla`…) se resuelven a su sección.

## El nivel (P03)

El nivel es una oferta, no un peaje. `#mara-vey` muestra su fotograma fijo y una tarjeta con «Jugar el nivel (15–20 s)»
y «Seguir la historia ↓».
- Solo «Jugar» monta la variante corta con `mountLevel(host, { variant: 'short', onFinish, onSkip })`
  (`src/game/mount.js`). En ese momento se descargan three.js, el motor, Mara y el nivel (unos 379 KB gz de código).
- **HUD:** el nivel trae el suyo (Pausa · Reiniciar · Salir del juego · juego completo), con sus paneles y sus
  botones táctiles.
- **Nunca bloquea el scroll:**
  - las teclas son del juego solo con el foco dentro;
  - la rueda y el arrastre siguen moviendo la página;
  - se pausa solo por debajo del 35 % de visibilidad, con la pestaña oculta y al perder el foco de la ventana.
- **Al salir o ganar:** «Salir del juego» y «Seguir la historia ↓» del panel de victoria desmontan el nivel
  (`destroy()`). La página sigue en la ficha de Mara Vey (`#p-mara-vey`), con el foco en su título.
- **Sin WebGL:** «Jugar» muestra el enlace al juego completo.

## Movimiento reducido y fallos

- **Arranque sin película:** con `prefers-reduced-motion`, Save-Data o una conexión 2g/3g la película empieza apagada.
- **Botón «Ver sin animación»:** cambia entre la película y las imágenes fijas (`aria-pressed`) y la elección se
  guarda en `localStorage dp-motion`. Sin película no se pide ningún fotograma: cada plano es una imagen fija
  (`.film-stills`) con su texto.
- **Sin WebGL:** la película sigue (es 2D); solo el nivel cae al enlace del juego completo.
- **Sin JS:** el HTML se lee entero y los anclajes funcionan de forma nativa.

## Cómo añadir una toma

1. Arte publica `assets/posters/shotN/` (`shotN.json` y los conjuntos de fotogramas).
2. Añade la toma a `SHOTS` en `src/film/shots.js` (sección, planos por defecto y textos) y a `SCENES` en `main.js`.
3. Marcado en `index.html`: un bloque `.film` con `data-film`, su `.film-stage` (cartel, paneles) y `.film-stills`.
   En `cinema.css`, el total `--film-scroll`.
4. Tramos en `src/core/beats.js` (`planStart`, `planEnd`, `shotEnd`, con el origen de la toma en `ORIGIN`).
5. `npm run bundle`, `npm run check:narrative` y QA.

## Compilar, servir y probar

```sh
npm ci
npm run bundle     # src/ → assets/app/ (y actualiza index.html)
npm run dev        # bundle + servidor sin caché en http://localhost:5500
npm run check      # enlaces, anclajes, JSON-LD y que assets/app/ esté al día con src/
npm run lint       # html-validate
npm test           # decodificador de Tesela
npm run build      # bundle + dist/
node production/qa/run.mjs static build seo a11y comparator game narrative
node production/check-narrative.mjs --dist   # el estado y los fotogramas solo avanzan al bajar y retroceden al subir
```

`assets/app/` se versiona. Tras fusionar ramas, vuelve a ejecutar `npm run bundle`.

**Depuración:**
- `window.__adventure`: `state`, `scene`, `ranges()` y `films()` (conjunto, fotograma y plano de cada toma).
- `<html data-adventure="…" data-app="…">`.
