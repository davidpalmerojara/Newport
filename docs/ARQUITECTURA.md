# Arquitectura de la portada

Lo que hay debajo de la aventura de Mara en `index.html`. Los contratos y el reparto de carpetas están en
[AVENTURA.md](AVENTURA.md); aquí se explica cómo está construido el núcleo y cómo se trabaja con él.

## Resumen

- **Una página HTML indexable.** Todo el contenido profesional es HTML (`index.html`) y se lee sin JS, sin WebGL y con
  movimiento reducido. El JS solo añade la película y los momentos vivos encima.
- **La historia es una película prerrenderizada** (`docs/DIRECCION.md`). Los planos son secuencias de fotogramas WebP
  (`assets/posters/shotN/`) que se recorren con el scroll en un `<canvas>` 2D (`src/film`). Sin WebGL y sin three.js.
  Solo el juego (opcional) y el comparador de Tesela son vivos; el taller y el cierre siguen en 3D hasta que lleguen
  P09–P12, detrás de la misma interfaz de escena.
- **Un paquete.** `production/bundle.mjs` compila `src/core/main.js` con esbuild (ESM + `splitting`) en `assets/app/`.
  La entrada pesa ~16 KB; la película, cada escena viva, three.js y el juego son trozos aparte que se cargan cuando
  hacen falta. three.js no se pide hasta que el visitante pulsa «Jugar el nivel» o se acerca al taller.
- **Un director, un bucle.** `src/core/director.js` decide la escena activa (un plano de película o una escena viva),
  quién tiene la cámara y quién la entrada. Hay un solo `requestAnimationFrame` y duerme cuando nadie pide fotogramas.
- **Sin pantalla de carga.** El fotograma 0 de P01 es el cartel (LCP) y está en el HTML; los fotogramas se piden después
  del primer pintado.

## Película (`src/film`)

- `shots.js`: los planos de cada toma (rangos de fotogramas y vh de scroll por plano). Son los valores por defecto con
  los que se maqueta la página; al llegar `shotN.json` se sustituyen por los suyos (`applyManifest`: claves `pNN` /
  `pNN_parte`, `scroll_vh`, `sets`; `shot1.json` usa `loop` y `action_end`). Una toma nueva (P09–P12) es una entrada
  más aquí, su sección en `index.html` y sus tramos en `beats.js`.
- `player.js`: elige un conjunto por visita (retrato → `720m`; si no, `1440` o `1280` según ancho × DPR, `downlink` y
  `deviceMemory`), pide primero los fotogramas cercanos a la posición y un esqueleto de 1 de cada 8, suelta los lejanos,
  dibuja el más cercano que haya llegado mientras falta el exacto (nunca un hueco: debajo está el cartel) y sigue al
  scroll con amortiguación crítica (k ≈ 12 s⁻¹). P01 empieza con un bucle de reposo (ida y vuelta) en sus primeros 10vh,
  solo si se ve y la pestaña está activa.
- `scene.js`: cada toma es una escena del director (`load/enter/update/exit`); sus planos son tramos consecutivos de
  `beats.js`. También funde el texto de cada plano (`[data-film-copy]`, ventanas en `shots.js`).
- **Movimiento reducido, Save-Data (o 2g/3g), «Ver sin animación» y sin JS:** no se pide ningún fotograma de película;
  cada plano es una imagen fija (`.film-stills`, `loading="lazy"`) con su texto.
- **Relevo P07 → P08:** el último fotograma de P07 es `mara-foto` a *cover* (en escritorio y en el conjunto `720m`, la
  foto ocupa el ancho del cuadro, centrada). La escena `comparador` coloca el `.tc-stage` del comparador exactamente
  sobre la foto de ese fotograma y lo encoge (FLIP) hasta su tarjeta mientras entra el papel (`html[data-handover]`).
  El texto del comparador y la columna de Tesela solo aparecen cuando la imagen ha llegado: nunca hay texto sobre ella.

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
  - Todas las escenas usan la Mara compartida en los dioramas de arte (`hero`, `caida`, `liana`, `tesela-foto`/`visor`,
    `pantalla`, `taller`, `cierre`); los tramos ligados al scroll usan `mara.scrub` (reversible).
- **Comparador.** `#comparador` contiene el bloque estático (sin JS) copiado de `tesela.html`; `main.js` monta
  `mountComparator` (lazy) al acercarse, con o sin aventura, y la escena `comparador` llama a `activate()` al entrar
  (`setMode('equalSize')` si se llega por el menú). `npm run check` comprueba que las cifras del bloque estático
  coinciden con `tesela.html`.

## Tramos y estados

`beats.js` mide las secciones y reparte el scroll así (orden fijo, sin huecos):

| Tramo | Escena | Sección (reposo) | Estado(s) |
| --- | --- | --- | --- |
| `hero` | película `shot1`, P01 | `#inicio` (arriba) | `hero.intro` (bucle) → `hero.explore` |
| `caida` | película `shot1`, P02 | — | `caida` |
| `nivel` | — (fotograma fijo y tarjeta; el juego vivo solo con «Jugar») | `#mara-vey` | `nivel.listo`, `nivel.jugando` ⇄ `nivel.pausa`, `nivel.ganado`, `nivel.saltado` |
| `ficha` | — (HTML) | — | `nivel.ficha` |
| `liana` | película `shot2`, P05 | `#proyeccion` | `liana` |
| `tesela-foto` | película `shot2`, P06 | — | `tesela.llegada` → `tesela.foto` |
| `visor` | película `shot2`, P07 (empuje) | — | `visor` |
| `mosaico` | película `shot2`, P07 (teselas y reposo) | — | `mosaico` |
| `comparador` | comparador (HTML vivo; relevo FLIP desde el último fotograma) | `#tesela` | `comparador` |
| `pantalla` | pantalla (3D vivo hasta P09) | `#pantalla` | `pantalla` |
| `taller` | taller (3D vivo hasta P10) | `#experiencia` | `taller` |
| `cierre` | cierre (3D vivo hasta P11–P12) | `#contacto` | `taller.cerrar` → `cierre` |

El CSS solo añade espacio de scroll mientras la aventura está activa (`html.adventure`): cada toma fija su escenario
bajo la cabecera durante sus vh (`--film-scroll`, el mismo total que `shotN.json`) y la banda `.nivel-track`. Con la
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

## El nivel (P03)

El nivel es una oferta, no un peaje. `#mara-vey` muestra su fotograma fijo y una tarjeta con «Jugar el nivel (15–20 s)»
y «Seguir la historia ↓». Solo «Jugar» importa `src/scenes/nivel.js`, que monta la variante corta con
`mountLevel(host, { variant: 'short', onFinish, onSkip })` (`src/game/mount.js`): three.js, el motor, Mara y el nivel se
descargan entonces (unos 379 KB gz de código), nunca antes.

- El nivel trae su propio HUD (Pausa · Reiniciar · Salir del juego · juego completo), sus paneles y sus botones táctiles.
  Las teclas son del juego solo con el foco dentro; la rueda y el arrastre siguen moviendo la página; se pausa solo por
  debajo del 35 % de visibilidad, con la pestaña oculta y al perder el foco de la ventana.
- «Salir del juego» y «Seguir la historia ↓» del panel de victoria desmontan el nivel (`destroy()`) y la historia sigue
  en P05 (`director.jumpTo('proyeccion')`). El panel de victoria enlaza el juego completo
  (`https://mara.davidpalmero.dev/`).
- Sin WebGL, «Jugar» muestra el enlace al juego completo (`data-state="unavailable"`).
- **Relevo P02 → P03:** la sección del nivel se desliza por debajo del escenario fijo del héroe (opaco) y queda fijada en
  su sitio los últimos `--film-handoff` vh de P02; en los últimos 6vh el escenario se funde sobre el nivel mientras las
  hojas llenan el cuadro (regla `stage` de `shots.js`).

## Movimiento reducido y fallos

- `prefers-reduced-motion` y Save-Data (o 2g/3g) arrancan con la aventura apagada. El botón «Ver sin animación»
  (estado en `aria-pressed`) cambia entre la película y los fotogramas fijos, y la elección se guarda
  (`localStorage dp-motion`). El nivel se puede jugar en ambos modos con «Jugar el nivel».
- Sin WebGL, o si se pierde el contexto, la película sigue (es 2D); las escenas 3D que quedan conservan su imagen fija
  y el nivel ofrece el juego completo (`<html data-webgl="off">`). three.js no se descarga.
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
