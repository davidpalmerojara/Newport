# Arquitectura de la portada (fase 1)

Lo que hay debajo de la aventura de Mara en `index.html`. Los contratos y el reparto de carpetas están en
[AVENTURA.md](AVENTURA.md); aquí se explica cómo está construido el núcleo y cómo se trabaja con él.

## Resumen

- **Una página HTML indexable.** Todo el contenido profesional es HTML (`index.html`) y se lee sin JS, sin WebGL y con
  movimiento reducido. El JS solo añade la aventura encima.
- **Un paquete.** `production/bundle.mjs` compila `src/core/main.js` con esbuild (ESM + `splitting`) en `assets/app/`.
  La entrada pesa ~12 KB; three.js, cada escena y los adaptadores son trozos aparte que se cargan cuando hacen falta.
  Todas las escenas comparten el mismo trozo de three.js.
- **Un director, un bucle.** `src/core/director.js` decide la escena activa, quién tiene la cámara y quién la entrada.
  Hay un solo `requestAnimationFrame` y duerme cuando ninguna escena pide fotogramas.
- **Un renderer.** `src/core/renderer.js` crea el único `WebGLRenderer` de la página (al primer uso). Las escenas dibujan
  con él y copian el resultado a las superficies visibles (ver «Superficies»). Excepción temporal: el nivel precompilado.
- **Sin pantalla de carga.** El cartel (`assets/plates/mara-stairs-*.webp`) se ve en el primer pintado; la escena 3D se
  pide tras `load` + `requestIdleCallback` y se funde sobre el cartel. Las escenas siguientes se precargan cuando su
  tramo está a menos de 1,5 pantallas y el visitante ya se ha movido.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `src/core/main.js` | Entrada. Crea `ctx`, el director y la línea de tiempo; navegación interna, historial, enlaces profundos, botón «Ver sin animación», gancho QA `window.__adventure`. |
| `src/core/director.js` | Bucle único, ciclo de vida de escenas (`load/enter/update/exit/dispose` + `pause/resume` opcionales), suavizado del scroll, `jumpTo(section)`, pestaña oculta, redimensionado. |
| `src/core/beats.js` | Los tramos (beats) de la página: qué escena ocupa cada trozo de scroll, medido del HTML, y el estado de reposo de cada sección. |
| `src/core/timeline.js` | Motor genérico: posición de scroll → tramo + progreso 0..1. |
| `src/core/state.js` | Máquina de estados narrativa (lista de AVENTURA.md). Refleja el estado en `<html data-adventure>` y lanza `adventure:state`. |
| `src/core/input.js` | Propiedad del teclado (ver «Entrada»). |
| `src/core/quality.js` | Niveles `high/medium/low/off` por sondeo (GPU, memoria, núcleos, Save-Data, puntero) y bajada automática si los fotogramas van lentos. `?quality=` lo fuerza. |
| `src/core/stage.js` | Superficies visibles: el lienzo 2D «display» y el lienzo fijo «overlay». |
| `src/core/loader.js`, `util.js`, `motion.js`, `renderer.js` | Utilidades, preferencia de movimiento, renderer compartido. |
| `src/scenes/*.js` | Una escena por tramo: `hero`, `caida`, `nivel`, `liana`, `tesela-foto`, `visor`, `mosaico`, `comparador`, `taller`, `cierre`. |
| `src/scenes/shared/` | Código compartido por varias escenas (las escenas no se llaman entre sí): `mara.js` (la Mara única), `live.js` (adaptador del diorama), `game.js` (adaptador del nivel), `comparator.js` (monta el comparador de Tesela), `hero-frame.js`, `projection.js`. |
| `production/bundle.mjs`, `bundle-config.mjs` | Compilación de `assets/app/` y opciones compartidas con `check.mjs`. |
| `production/build.mjs` | `dist/`: páginas públicas + solo los assets que usan. |

`portfolio.js` sigue siendo el script común de todas las páginas (idioma y `?lang=en`, menú, copiar correo, contador).
Ya no carga escenas, no muestra la pantalla de carga y no contiene la demo antigua del `.tsl`.

## Mara y el comparador

- **Una Mara.** `src/scenes/shared/mara.js` crea una sola instancia con `createMara(ctx)` (`src/mara`, ver
  [MARA.md](MARA.md)) reutilizando el GLB que el diorama ya descargó (`look: 'standard'`, escala 1,24 como el actor
  anterior). Queda en `ctx.mara`; el director llama a `ctx.mara.update(dt)` una vez por fotograma solo si la escena
  activa declara `usesMara: true`. `takeMara(id)` indica qué escena la tiene en su escenario: si viene de otra, la escena
  la coloca (re-parent, `teleport`, `resetPosture`) y encadena sus acciones.
  - `hero`: espera en la escalera, `jumpDown`, y luego `idle` / `walkTo` / `lookAround` entre puntos de interés.
  - `taller`: `sitDown` y `type` ⇄ `think` / `glance` en la mesa del taller.
  - `caida`, `liana`, `tesela-foto`/`visor`: aún usan el actor con fotogramas clave de `production/mara-shot.js`
    (dentro de `live-scene.js`). Son tramos ligados al scroll y reversibles, y las acciones de `src/mara` son de
    tiempo; su migración es parte de la fase 2 (ver «Pendiente»). La caída arranca desde la posición y orientación de
    la Mara compartida.
- **Comparador.** `#comparador` contiene el bloque estático (sin JS) copiado de `tesela.html`; `main.js` monta
  `mountComparator` (lazy) al acercarse, con o sin aventura, y la escena `comparador` llama a `activate()` al entrar
  (`setMode('equalSize')` si se llega por el menú). `npm run check` comprueba que las cifras del bloque estático
  coinciden con `tesela.html`.

## Tramos y estados

`beats.js` mide las secciones y reparte el scroll así (orden fijo, sin huecos):

| Tramo | Escena | Sección (reposo) | Estado(s) |
| --- | --- | --- | --- |
| `hero` | hero | `#inicio` (arriba) | `hero.intro` → `hero.explore` |
| `caida` | caida | — | `caida` |
| `nivel` | nivel | `#mara-vey` (escenario arriba) | `nivel.listo`, `nivel.jugando` ⇄ `nivel.pausa`, `nivel.ganado`, `nivel.saltado` |
| `liana` | liana | — | `liana` |
| `tesela-foto` | tesela-foto | `#proyeccion` | `tesela.llegada` → `tesela.foto` |
| `visor` | visor | — | `visor` |
| `mosaico` | mosaico | — | `mosaico` |
| `comparador` | comparador (HTML: `src/tesela/comparator.js`; mantiene el último fotograma del mosaico) | `#tesela` | `comparador` |
| `pantalla` | pantalla (efecto artístico: imagen → teselas → pantalla del portátil → diorama del taller) | `#pantalla` | `pantalla` |
| `taller` | taller (diorama del taller, Mara teclea) | `#experiencia` | `taller` |
| `cierre` | cierre (scrub: cierra el portátil, se levanta, sale; diorama de cierre bajo el arco) | `#contacto` (final del paseo) | `taller.cerrar` → `cierre` |

El CSS solo añade espacio de scroll mientras la aventura está activa (`html.adventure`): la banda `.nivel-track`
(55 svh con el nivel fijado, para jugar sin que un poco de scroll lo interrumpa) y el capítulo alto `.cinema`. Con la
aventura apagada (`html.motion-paused`) la página vuelve a su altura natural.

**El scroll es nativo.** Rueda, trackpad, táctil y teclado mueven la página; el director solo lee `scrollY`. Lo suaviza
(τ = 60 ms) para que los saltos de la rueda no den tirones y todo es reversible. Un salto de más de 1,5 pantallas (barra
de desplazamiento, `Inicio`/`Fin`) se aplica de golpe.

**Navegación.** Los enlaces `#…` de la página (menú, botones, «Volver arriba») no hacen scroll suave por toda la
historia: el director salta al estado de reposo de la sección (`enter` con `jump=true`), guarda la entrada en el
historial y mueve el foco al encabezado. Atrás/adelante (`popstate`) hace lo mismo. Los anclajes antiguos (`#top`,
`#projects`, `#experience`, `#contact`, `#stack`, `#about`, `#p-tesela`, `#umbral-mara`…) siguen existiendo y se
resuelven a su sección. Con un `#hash` al cargar, la página abre directamente en ese estado.

## Superficies

- **display**: un solo `<canvas>` 2D que el director mueve al hueco de la escena activa (`.hero-art`, `.cinema-visual`,
  `.experience-art`). Mientras está dentro, el hueco tiene `data-rendering` y el CSS oculta su imagen fija. Al salir, el
  hueco vuelve a mostrar su render estático.
- **overlay**: un `<canvas>` fijo bajo la cabecera para lo que cruza secciones (la caída al nivel, la liana).

Las escenas dibujan con el renderer compartido y copian `renderer.domElement` a estas superficies. Así hay un contexto
WebGL para el diorama y se pueden componer momentos que atraviesan secciones sin que el lienzo «nade» con el scroll.

## Entrada

`input.js` solo actúa cuando alguien reclama la entrada (`input.claim(owner)`; hoy, el nivel al empezar):

- Si el foco está dentro del escenario del juego, Espacio, flechas y WASD van al juego y no desplazan la página; Esc
  pausa y devuelve el foco a «Continuar la prueba».
- Con el foco en la página, Espacio sigue desplazando. Una flecha horizontal toma el control solo si el escenario llena
  la pantalla.
- Al terminar la caída (o al llegar con el menú) el nivel arranca y el lienzo recibe el foco, así que Espacio salta.
  Siempre están visibles «Pausa», «Saltar el juego» y «Seguir el portfolio» (y «Reiniciar» cuando el motor lo ofrezca).
- Perder el foco, cambiar de ventana u ocultar la pestaña pausan el juego.

## Movimiento reducido y fallos

- `prefers-reduced-motion` arranca con la aventura apagada. El botón de la cabecera («Ver sin animación» /
  «Ver con animación», en móvil dentro del héroe) cambia entre la aventura y los fotogramas fijos, y la elección se
  guarda (`localStorage dp-motion`). El nivel se puede jugar en ambos modos con «Tomar el control».
- Sin WebGL, o si se pierde el contexto, la página pasa a fotogramas fijos sin tocar la preferencia guardada
  (`<html data-app="webgl-unavailable">`).
- Sin JS: el HTML se lee entero; los anclajes funcionan de forma nativa.

## Cómo añadir una escena

1. Crea `src/scenes/mi-escena.js` con el contrato de AVENTURA.md:

   ```js
   export default {
     id: 'mi-escena',
     async load(ctx) {},                 // assets; se llama al acercarse o al entrar
     enter(ctx, { from, direction, jump }) { ctx.director.claimCamera('mi-escena'); },
     update(ctx, dt, progress) { /* dibuja */ return false; }, // true = necesito otro fotograma
     exit(ctx, { to, direction }) {},
     dispose(ctx) {},
     get state() { return null; },        // opcional: refina el estado narrativo
     pause(ctx) {}, resume(ctx) {},       // opcionales: pestaña oculta
   };
   ```

2. Regístrala en `SCENES` de `src/core/main.js` (import dinámico, así va en su propio trozo).
3. Añade su tramo a `TRACKS` en `src/core/beats.js`: `start(L)`/`end(L)` en píxeles de documento a partir del layout
   medido (`L.H` cabecera, `L.V` altura de ventana, posiciones de secciones), `section` y `rest(L)` si es destino de
   navegación, y su `state`.
4. Si necesita algo nuevo de la página, añade la medida a `measureLayout()`.
5. Para pintar en un hueco: `const bounds = ctx.stage.prepare(nodo)` y dibuja en `ctx.stage.ctx`. Para algo que cruza
   secciones: `ctx.stage.overlay.show()/prepare()/hide()`.
6. `npm run bundle` y prueba.

Reglas: una escena no importa otra escena; lo compartido va en `src/scenes/shared/`. Nada de `requestAnimationFrame`
propio ni de `WebGLRenderer` propio: pide `ctx.getRenderer()`. Las escenas inactivas no reciben `update`.

## Adaptadores temporales (hasta que lleguen los demás agentes)

- `shared/live.js` envuelve `production/live-scene.js` (ruinas, cámara de fotos, taller y el actor con fotogramas
  clave que aún usan caída, liana y foto). Ya usa el renderer compartido y acepta la Mara compartida
  (`adopt`, `draw({ actor: 'external' })`). Se sustituye por las escenas de arte.
- `shared/game.js` envuelve el nivel precompilado `assets/mara-demo/play.js`, que **aún trae su propia copia de three.js,
  su contexto WebGL y su bucle**. Por eso, en cuanto se carga el nivel, la consola avisa de «Multiple instances of
  Three.js». La interfaz del adaptador ya sigue `mountGame` (start/pause/resume/restart/skip/dispose + onEvent); al llegar
  `src/game/index.js` basta con cambiar el import en `shared/game.js`.
- `resetPosture()` en `shared/mara.js` toca internos de `src/mara` para salir de la postura sentada al instante
  (pedido: que `teleport()` o un `reset()` lo hagan).

## Compilar, servir y probar

```sh
npm ci
npm run bundle     # src/ → assets/app/ (y actualiza index.html)
npm run dev        # bundle + servidor sin caché en http://localhost:5500
npm run check      # enlaces, anclajes, JSON-LD y que assets/app/ esté al día con src/ (falla si no)
npm run lint       # html-validate
npm test           # decodificador de Tesela
npm run build      # bundle + dist/ (solo páginas públicas y los assets que usan; nunca src/ ni production/)
```

`assets/app/` se versiona (la web es estática y se puede servir tal cual). Tras fusionar ramas, vuelve a ejecutar
`npm run bundle`: los nombres llevan hash de contenido y `check` avisa si el paquete no corresponde a `src/`.

Depuración: `?quality=high|medium|low|off`, `window.__adventure` (`state`, `scene`, `tier`, `gpu`, `ranges()`), y
`<html data-adventure="…" data-quality="…" data-app="…">`.

## Fase 2 (hecho)

- **Paquete determinista**: `preserveSymlinks` en `production/bundle-config.mjs`; la salida es idéntica desde cualquier
  ruta de checkout (comprobado con una copia con `node_modules` real).
- **Dioramas de arte** (`src/scenes/shared/dioramas.js`): GLB con meshopt, material por nombre (ART_DIRECTION §5),
  luces de `dioramas.json`, anclajes, cámaras (`desktop16x9`, `mobile9x16`, `screenCloseUp`, `photo3x2`), props.
  Render transparente sobre el degradado del cielo de cada diorama (`--sky`), igual que los carteles de `assets/posters/`.
- **`pantalla`**: la imagen del lado Tesela del comparador (WebP idéntico píxel a píxel a su decodificación) se parte en
  teselas (2D), se reagrupan en el rectángulo que ocupa la `SCREEN` del portátil vista desde `screenCloseUp`, se
  encienden, y la cámara se aleja hasta el plano general del taller. La textura de la pantalla es el mismo lienzo de
  teselas. Rotulado en la página como efecto artístico.
- **`taller`**: el diorama del taller con portátil, taburete y flexo en sus anclajes; Mara (`sitDown{instant}`) teclea.
- **`cierre`**: `mara.scrub` de `sitDown{instant} → closeLaptop (tapa sincronizada) → standUp → walkTo WALK_exit` en el
  taller y `walkTo MARA_under_arch` en el diorama de cierre; la cámara la sigue. El contacto («¿Hablamos?», correo,
  LinkedIn, GitHub, CV) es HTML fijo al lado, usable en todo momento. Sin animación se ve el cartel `closing-16x9`.

- **Foto (`tesela-foto` / `visor` / `mosaico`)** en la plataforma de Tesela del arte (`shared/photo.js`): Mara
  aterriza de la liana en `MARA_photo`; `mara.scrub(takeOutCamera → aimCamera(PHOTO_target) → shoot)` con `camera.glb`
  (destello en el evento `shutter`); el visor viaja hasta su ojo (cámara `photo3x2`, la misma de
  `assets/posters/tesela-photo.webp`) y termina encuadrado donde aparece la foto 2D; el mosaico usa esa misma foto
  (la imagen por defecto del comparador). Si los modelos de arte fallan, las escenas vuelven a la proyección anterior
  (`shared/fallback.js`).

## Pendiente

- `hero` y `caida` en `diorama-hero.glb` (`MARA_stairs`, `LEDGE_front`) con `mara.scrub('fall')`; hoy siguen en el
  diorama anterior (`live-scene.js`).
- `liana` 3D: tubo de `liana.json` + `grabLiana/descendLiana/letGoLand` por scrub, cuando el juego entregue
  `take()/departureFrame()` en el renderer compartido; hoy la cuerda es 2D y aterriza ya en la plataforma nueva.
- Pulido: cartel `tesela-16x9` bajo el visual de la foto; en el visor la cámara de fotos queda sola un instante al
  ocultar a Mara.
- Sustituir `shared/game.js` por `mountGame` (un solo three.js, un solo contexto WebGL, un solo bucle).
- Escenario fijo único (`position: sticky` a pantalla completa) si la dirección de arte lo pide; el director ya separa
  superficies y escenas para permitirlo.
