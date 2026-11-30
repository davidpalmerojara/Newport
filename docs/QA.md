# QA de la portada (aventura de Mara)

Propietario: QA (`production/qa/**`, `tests/**`). Lo que se prueba, cómo se ejecuta y los últimos resultados.
Los fallos se ordenan por gravedad y llevan propietario (core / game / mara / art / tesela) para que el coordinador los
reparta. QA no arregla código de producto (salvo textos/ARIA triviales de `index.html`, listados abajo).

## Cómo se ejecuta

```sh
ln -s <checkout con node_modules>/node_modules node_modules   # o npm ci
npm run qa:static        # segundos: node --test tests/*.test.mjs (sin navegador)
npm run qa:quick         # ~5 min: static + build + seo + a11y + comparator
npm run qa               # todo (≈ 1–1,5 h en una máquina sin GPU)
npm run qa -- game narrative   # solo algunas suites
node production/qa/narrative.mjs --only scroll,deeplinks   # partes de una suite (cada suite admite --only)
```

- Las suites de navegador sirven **`dist/`** (lo que se publica; `build` lo genera) con un servidor propio que comprime
  como Netlify (gzip: tamaños de transferencia realistas), aplica la **CSP y cabeceras de `_headers`** (sin
  `upgrade-insecure-requests`, que rompería http://127.0.0.1) y las rutas limpias de `_redirects`.
- Chromium de Playwright con SwiftShader (`--use-angle=swiftshader`): no hay GPU. El 3D va a 2–17 fps, así que las
  pruebas **esperan estados** (`<html data-adventure>`, `stage.__level`), no tiempos, y las capturas se hacen con el
  juego en pausa (una captura con el nivel corriendo tarda ~50 s). El coste por fotograma y los fps reales **no se
  pueden medir aquí**: hay que medirlos en dispositivos reales (DevTools → Performance, pista GPU).
- Resultados JSON: `tmp/qa/<suite>.json` (`QA_OUT`), resumen `tmp/qa/summary.json`. Capturas: `QA_SHOTS` (por defecto
  la carpeta de trabajo de la sesión; ver `production/qa/lib.mjs`). Un `--only` guarda en `<suite>.<partes>.json`.
- Ganchos que usan las pruebas (solo lectura): `window.__adventure` (`state`, `scene`, `tier`, `ranges()`),
  `document.querySelector('[data-demo-stage]').__level` (API del nivel y `_debug`: jugador, `place()`, `renderer`).

## Qué cubre

| Suite | Archivo | Qué comprueba |
| --- | --- | --- |
| static | `tests/static.test.mjs` | CSS en línea prohibido por la CSP en el código de `src/`; secciones del timeline y del menú existen; hreflang = sitemap; entrada + modulepreloads ≤ 20 KB gz; CV ES/EN son PDF; datos profesionales en el HTML; sin Paxl/Picklet |
| build | `production/qa/build-health.mjs` | `bundle` no cambia nada; `check`, `lint`, `test`, `build` pasan; `dist/` sin fuentes; tamaño por carpeta; todos los enlaces/rutas de assets de `dist/` resuelven dentro de `dist/`; assets publicados que nadie referencia; PDFs del CV |
| seo | `production/qa/seo.mjs` | title, description, canonical, robots, hreflang, OG/Twitter (imagen existe y mide lo declarado), JSON-LD `Person`; sitemap (URLs existen, fechas válidas, sin páginas antiguas) y robots; hechos profesionales como HTML **sin JS** (nombre, rol, SYLTEC desde 2025, 42 Madrid, CFGS DAW, CV, LinkedIn, GitHub, correo), en ES y EN (`?lang=en`); sin experiencia en IA ni métricas inventadas; Paxl/Picklet fuera de la portada; metadatos de tesela/mara-vey/credits/privacy |
| a11y | `production/qa/a11y.mjs` | axe-core (WCAG 2.2 AA + best practice) en la portada con aventura (arriba y en `#contacto`), movimiento reducido, EN, móvil y **sin JS**, y en tesela/credits/privacy/mara-vey; un h1, niveles de encabezado, landmarks, `alt`, secciones etiquetadas; cambio de idioma (aria-label y alt también); recorrido solo con teclado (orden, foco visible, nada tapado ni oculto, sin trampas, el foco no cae a `<body>`), enlace de salto; **contraste medido en píxeles** del texto sobre 3D/carteles (se oculta el texto, se captura su caja de líneas y se compara cada píxel con el color del texto; p5 frente a 4,5:1 / 3:1) |
| comparator | `production/qa/comparator.mjs` | cada cifra (KB, bytes, SSIMULACRA2, PSNR, calidad) de las 3 imágenes × 2 criterios = `manifest.json`; el WebP mostrado es el del manifiesto; el `.tsl` se decodifica en el navegador (lado Tesela = canvas decodificado, no la WebP); bloque sin JS = manifiesto; aviso «una sola imagen»; divisoria por teclado (Inicio/Fin/flechas/Mayús), nombre y `aria-valuetext`, zoom con `+`; móvil (sin desbordamiento, `<select>`, ≤ 60svh, objetivo táctil) |
| game | `production/qa/game.mjs` | arranque por `#mara-vey`, foco en el lienzo, controles visibles; flechas/Espacio mueven a Mara y **no desplazan la página**; Esc pausa y lleva el foco a «Continuar la prueba»; en pausa el teclado vuelve a desplazar; continuar; `blur` y foco fuera del escenario pausan; Reiniciar y R; volver al nivel tras pasar a la liana; Saltar el juego → liana; «Seguir el portfolio» sin jugar; victoria → panel con enlace a https://mara.davidpalmero.dev/ y foco en él; móvil: botones táctiles visibles, ≥ 44 px, mueven y saltan (toques CDP) |
| narrative | `production/qa/narrative.mjs` | recorrido con scroll (pasos de rueda) **bajando y subiendo** en escritorio 1440×900 y móvil 390×844 táctil: estado de cada tramo; la historia nunca retrocede al bajar; tramos contiguos (sin huecos); un solo contexto WebGL; sin errores/404/violaciones de CSP. Enlaces profundos (5 secciones + 12 anclajes antiguos) en reposo y estables; menú, atrás/adelante, «Volver arriba», foco al encabezado; redimensionar a mitad de tramo; pestaña oculta (pausa, 0 fotogramas); movimiento reducido (sin three.js/GLB/WebGL, todas las imágenes cargan); «Ver sin animación» (estado, aria-pressed, persistencia, misma sección); sin JS; **sin WebGL** (`--disable-webgl --disable-3d-apis`); fugas tras 4 vueltas (lienzos, contextos, texturas/buffers/programas/VAO vivos, `renderer.info`, heap con `gc()`) |
| perf | `production/qa/perf.mjs` | por carga: FCP, LCP (y su elemento), CLS (máx. ventana de sesión), tareas largas / TBT aproximado, bytes antes de FCP (y JS), bytes hasta que el héroe está vivo, bytes tras recorrer toda la historia (mínimo en cada tramo), transferencia por tipo, archivos repetidos; JS por trozo (gzip). Escritorio sin limitar y móvil con **CPU 4× + «Fast 3G»** (562,5 ms, 180 KB/s) por CDP. Presupuestos: FCP ≤ 1,8 s (Fast 3G móvil), CLS ≤ 0,05, JS antes de FCP ≤ 50 KB gz, transferencia total ≤ 12 MB |
| visual | `production/qa/visual.mjs` | capturas de cada tramo al 15/50/85 % (escritorio y móvil) + avisos automáticos: fotograma casi uniforme/negro, lienzo overlay encima de texto. Índice en `visual-index.json` junto a las capturas. La revisión es humana (lista de abajo) |

## Últimos resultados (30-11-2026, `am-qa` sobre `e14c7da`)

Cada fila es la última ejecución de esa parte (se ejecutaron por partes en paralelo con el desarrollo; `npm run qa`
completo tarda ≈ 1–1,5 h aquí). ✔ pasa · ✘ falla · ⚠ aviso.

| Área | ✔ | ✘ | ⚠ | Qué falla / avisa |
| --- | --- | --- | --- | --- |
| static (`node --test tests/*.test.mjs`) | 6 | 1 | 0 | CSS en línea de `src/game/ui.js` contra la CSP (M2) |
| build (bundle no-op, check, lint, test, build, dist) | 9 | 0 | 2 | 2 rutas referenciadas no encontradas por `build.mjs` (externas/opcionales; el enlace a enlace de `dist/` pasa: 278 destinos); 35 archivos, 3,6 MB sin usar en `dist/` (m12) |
| seo / contenido (ES, EN, sin JS) | 56 | 0 | 0 | — |
| a11y: axe (aventura arriba y en contacto, reducido, EN, móvil, sin JS; tesela, credits, privacy, mara-vey) | 10 | 0 | 0 | 0 infracciones serias/críticas; solo «revisar contraste» de texto sobre imágenes (lo mide la suite en píxeles) |
| a11y: estructura, idioma | 8 | 1 | 0 | `alt` en español con EN (m7) |
| a11y: teclado (reducido y aventura), enlace de salto | 23 | 1 | 0 | con aventura: foco perdido/fuera de pantalla al llegar al nivel y en saltos largos (M3, n7) |
| a11y: contraste en píxeles (escritorio y móvil) | 27 | 0 | 5 | móvil, héroe: «En SYLTEC desde 2025…» 2,5:1 y los dos botones 3,4:1 / 3,2:1 sobre la isla (M4); escritorio, `pantalla`: título 1,1:1 y nota 4,2:1 sobre la imagen (M6) |
| comparador | 32 | 0 | 0 | — |
| juego (escritorio, «Seguir el portfolio», victoria, móvil táctil) | 35 | 1 | 1 | CSP del HUD (M2); «Pausa» visible en pausa (m13) |
| narrativa: scroll abajo/arriba escritorio | 5 | 5 | 1 | tramos no contiguos y la historia vuelve a `hero` en y=8704 al bajar y al subir (M1), retrocede al empezar (n2); CSP (M2); tramo `hero` de 25 px (n1). (La sonda del hueco medido al cargar pasó: el hueco real se desplaza 530 px cuando monta el comparador; la prueba ya vuelve a medir.) |
| narrativa: scroll abajo/arriba móvil | 5 | 3 | 1 | la historia retrocede a `hero` entre `pantalla` y `taller` (M1) y al empezar (n2); CSP (M2); tramo `hero` de 23 px (n1) |
| narrativa: enlaces profundos (17), menú, atrás/adelante, «Volver arriba» | 7 | 0 | 0 | — |
| narrativa: redimensionar | 2 | 1 | 1 | cambia de tramo al cambiar el tamaño (m6); el anclaje no se suelta (m5) |
| narrativa: pestaña oculta | 4 | 0 | 0 | — |
| narrativa: movimiento reducido (escritorio y móvil) | 12 | 0 | 0 | — (la imagen «fallida» del primer pase era un `<source>` oculto; corregido en la prueba) |
| narrativa: «Ver sin animación» | 4 | 2 | 0 | posición al apagar/encender (m4) |
| narrativa: sin JS | 2 | 0 | 1 | botones ES/EN sin efecto (n3) |
| narrativa: sin WebGL | 5 | 1 | 1 | aventura vacía + `TypeError` al pulsar «Ver con animación» (M7) |
| narrativa: fugas (4 vueltas) | 4 | 0 | 1 | +6 VAO por vuelta (n6) |
| rendimiento (escritorio y móvil) | 7 | 0 | 0 | todos los presupuestos se cumplen |
| visual (capturas por tramo) | 32 capturas escritorio (`vis-desktop-*`) + 11 móvil (`narr-mobile-down-*`; la pasada móvil de `visual.mjs` se cortó por tiempo) | — | 5 | avisos automáticos: el lienzo overlay sobre texto en la caída y la liana (m1); revisión humana → M4–M6, m1–m3, n4–n5 |

### Cifras

Rendimiento (servido desde `dist/` con gzip; SwiftShader, sin GPU):

| Medida | Escritorio 1440×900 | Móvil 390×844, CPU 4× + Fast 3G | Presupuesto |
| --- | --- | --- | --- |
| FCP | 320 ms | **1564 ms** | ≤ 1800 ms (móvil) ✔ |
| LCP (elemento) | 384 ms (`hero-16x9.webp`) | 2124 ms (`hero-9x16-540.webp`) | — |
| Héroe 3D vivo (`.hero-art[data-rendering]`) | 1,2 s | 12,8 s (el cartel se ve desde el primer pintado) | — |
| CLS (máx. ventana de sesión) | 0,008 | 0,000 | ≤ 0,05 ✔ |
| Bytes antes del FCP (de ellos JS) | 415 KB (12 KB) — ver m11 | 44 KB (2 KB) | JS ≤ 50 KB gz ✔ |
| Bytes hasta el héroe vivo | 1,25 MB | 1,12 MB | — |
| Transferencia tras recorrer toda la historia | 4,45 MB en 95 peticiones | 4,36 MB en 96 peticiones | ≤ 12 MB ✔ |
| Tareas largas | 26; la mayor 10,1 s (primer render y compilación de shaders por software) | 92; la mayor 3,8 s | — |

Transferencia por tipo (escritorio): GLB 2,5 MB · WebP 1,2 MB · JS 454 KB · WASM 192 KB · `.tsl` 65 KB · fuentes 38 KB ·
CSS 14 KB. Las mayores: `tesela-q82.decoded.webp` 698 KB (m10), `diorama-tesela.glb` 514 KB, `diorama-hero.glb`
329 KB, `hero.glb` 241 KB, `diorama-workspace.glb` 217 KB, `tesela-dec.wasm` 192 KB, three.js 189 KB gz, el juego
157 KB gz. Ningún archivo se pide dos veces.

JS (gzip, nivel 9): total 449 KB en 33 trozos. Entrada `main` 5,7 KB + 3 `modulepreload` (~2 KB); three.js 188,5 KB;
juego 156,9 KB; `chunk-M665Y3RN` (Mara) 38,0 KB; `chunk-WIXXVZQO` 14,5 KB; comparador 12,0 KB; cada escena 0,2–2,4 KB.

Otros números: `dist/` 34,2 MB (17,7 MB de las páginas antiguas de Paxl/Picklet; ~3,7 MB sin usar, m12); decodificación
del `.tsl` de la foto de Mara en el navegador 1,2 s en frío (esta máquina, CPU); 1 contexto WebGL y 3 lienzos (display,
overlay, nivel) tras 4 vueltas completas, heap 39 → 39 MB tras `gc()`; 45 paradas de Tab de arriba abajo.

## Fallos encontrados (por gravedad)

Capturas: en `QA_SHOTS` (en esta sesión, `/tmp/claude-0/-home-user/8946d022-efb6-5bc6-b911-4e854715e542/scratchpad/qa-shots/`).
Ninguno es **bloqueante** para la navegación ni para el contenido: todo el texto profesional, el CV y el contacto
funcionan en todos los modos (aventura, movimiento reducido, sin JS, sin WebGL).

### Mayores

| # | Propietario | Fallo | Dónde / reproducción | Captura |
| --- | --- | --- | --- | --- |
| M1 | core | **Hueco en la línea de tiempo entre `pantalla` y `taller`: a mitad de página la historia vuelve a la escena `hero`.** `data-adventure` pasa a `hero.explore`/`hero.intro`, `__adventure.scene === 'hero'`, el lienzo se va al hueco del héroe (fuera de pantalla), el héroe se lleva a Mara y repite la intro; al seguir bajando el taller tiene que volver a sentarla. | 1440×900: tras montar el comparador, `pantalla` acaba en 8556 y `taller` empieza en 8781 → `scrollTo(0, 8650)`. Móvil 390: 7122–7332. Causa: `src/core/timeline.js:33` (`locate()` devuelve `tracks[0]` si `y` cae entre dos tramos) + `src/core/beats.js:52` (`tallerStart = max(pantallaEnd, experienceTop − .75V)` deja hueco). Arreglo: que `measure()` alargue el final del tramo anterior hasta el inicio del siguiente o que `locate()` devuelva el tramo anterior. | `vis-desktop-27-taller-0.5.png` y `x-desktop-27-taller-0.5.png` (estado `hero.explore` en y=8704: se ve el cartel de `pantalla` en vez del taller en vivo) |
| M2 | game | **La interfaz del nivel incumple la CSP de producción** (`_headers`: `style-src 'self'`): `src/game/ui.js:96` inyecta `<style id="mg-css">` y `:113/:118/:126/:137` usan `style=""`. En Netlify el HUD sale sin estilos: «0/106monedas» pegado a la esquina superior izquierda del escenario durante la caída y el nivel, y los textos ocultos para lectores («monedas», «(se abre en otra pestaña)») se ven. | Cualquier carga servida con `_headers` (la suite lo hace); consola: «Applying inline style violates … style-src 'self'». Arreglo: CSS en un archivo (p. ej. `assets/game/ui.css` enlazado o en `cinema.css`) y una clase `.mg-vh` en vez de `style=""`. `tests/static.test.mjs` lo vigila. | `x-desktop-03-caida-0.5.png`, `narr-mobile-down-02-caida.png` |
| M3 | core | **Con la aventura, el foco de teclado se pierde al llegar al nivel**: Tab desde «LinkedIn» del héroe → «Tomar el control» queda fuera de pantalla y, en cuanto el desplazamiento precarga el nivel, `stage.dataset.state = 'loading'` (`src/scenes/shared/game.js:42`) oculta el botón (`cinema.css:292`, `display:none`) y el foco cae a `<body>`. | Escritorio con aventura: foco en `.hero-bottom a[href*=linkedin]`, Tab, esperar 2 s → `document.activeElement === body`. Arreglo: no ocultar `[data-demo-start]` mientras carga (deshabilitarlo con `aria-disabled` y texto «Cargando…»), o devolver el foco al escenario. | — (prueba `a11y.mjs` «keyboard, adventure») |
| M4 | art / core | **Móvil, héroe: la isla (3D en vivo y el cartel 9×16) queda debajo de los botones** «Explorar proyectos» / «Descargar CV»; Mara aparece pegada a «Descargar CV». Contraste medido en píxeles (p5): botones 3,4:1 y 3,2:1, «En SYLTEC desde 2025. Aplicaciones reales…» 2,5:1 (mínimo 4,5:1). | 390×844, arriba del todo, con y sin animación. Encuadre `mobile9x16` del diorama del héroe y `hero-9x16*.webp`, o bajar la isla / dar fondo a `.hero-actions` en `≤760px`. | `narr-mobile-down-01-hero.png`, `narr-reduced-mobile-full.png` (arriba) |
| M5 | core | **Móvil, nivel en pausa: la barra de controles tapa el panel de inicio** («El umbral de la selva», el texto y «Continuar la prueba»): con `(pointer: coarse)` `.mara-demo-keys` sube a `top: .5rem` (`cinema.css:332`) y el panel `.mara-demo-intro` sigue visible en pausa (`cinema.css:288-296`). | 390×844 táctil, `#mara-vey`, Esc o «Pausa». | `game-mobile.png`, `narr-mobile-down-03-nivel.png` |
| M6 | core | **Escritorio, `pantalla`: el título «De la imagen a la pantalla» y la nota «Efecto artístico…» van encima de la imagen/teselas** (`.pantalla-note` absoluta abajo a la izquierda sobre `.pantalla-visual`, `cinema.css:730`): contraste p5 1,09:1 en el título (55 % de los píxeles < 4,5:1); al 50 % la segunda línea de la nota queda cortada por el borde de la ventana. | 1440×900, mitad del tramo `pantalla` (y≈6800). En móvil se ve bien. | `x-desktop-24-pantalla-0.5.png`, `x-desktop-25-pantalla-0.85.png` |
| M7 | core | **Sin WebGL, «Ver con animación» enciende una aventura vacía**: el hueco del héroe queda en blanco (cartel oculto, nada dibujado) y la consola repite `TypeError: Cannot read properties of undefined (reading '0')` en `quality.surface` (`src/core/quality.js:49`: el nivel `off` no tiene `density`), llamado por `stage.prepare` al pintar el héroe. Además, sin WebGL se descargan three.js, `diorama-hero.glb` y `hero.glb` (~760 KB) que no se usarán. | `chromium --disable-webgl --disable-3d-apis`, cargar, pulsar «Ver con animación». Arreglo: `setAdventure(true)` no debe arrancar con `data-app="webgl-unavailable"` (o el botón se oculta / explica), y cargar el diorama después de comprobar el renderer. | `narr-nowebgl-level.png` |

### Menores

| # | Propietario | Fallo | Dónde / reproducción | Captura |
| --- | --- | --- | --- | --- |
| m1 | core | Al empezar la liana, el lienzo overlay (fotograma del nivel + velo) tapa el título «Mara Vey», el párrafo y «Jugar a Mara Vey»: se leen lavados. | 1440×900, 15 % del tramo `liana` (y≈1570). | `x-desktop-08-liana-0.15.png` |
| m2 | core / art | Final de la liana: el render no llega al borde derecho (corte vertical en x≈1386 sobre la isla) y la cuerda cuelga del cielo sin punto de anclaje. | 85 % de `liana` (y≈2300). | `x-desktop-10-liana-0.85.png` |
| m3 | core / mara | Caída al 50 %: Mara no se ve en escritorio (relevo del diorama del héroe al nivel) y en móvil apenas se distingue bajo el velo oscuro. | y≈425 (escritorio). | `x-desktop-03-caida-0.5.png` |
| m4 | core | «Ver sin animación» en `#experiencia` deja la sección 536 px más abajo (no arriba); «Ver con animación» con el contacto en pantalla salta a `#experiencia` (`taller`), porque `currentSection()` (`src/core/main.js:84`) mira el 40 % de la ventana y la última sección no llega arriba. | Menú → Experiencia → botón; o ir al final → botón. | `narr-toggle-off-experiencia.png` |
| m5 | core | El anclaje de un enlace profundo solo se suelta con rueda/táctil/puntero/tecla (`src/core/director.js:30`): tras `#proyeccion`, un desplazamiento con la barra, «buscar en la página» o un lector de pantalla y luego cualquier `resize` (barra de URL del móvil, girar) devuelve la página a la sección enlazada. | `narrative.mjs --only resize` (aviso). | — |
| m6 | core | Al redimensionar se conserva `scrollY`, no la posición de la historia: en `visor` (y=3766), a 1024×700 pasa a `comparador` y a 390 a `mosaico`. | `narrative.mjs --only resize`. | `narr-resize-1024.png`, `narr-resize-390.png` |
| m7 | core | Inglés: `alt` en español en `index.html:234` (umbral) e `index.html:311` (foto fija de Tesela) — `portfolio.js:53-71` solo cambia el héroe, el taller y la segunda foto; `document.title` sigue en español con `?lang=en`. | `?lang=en`. | — |
| m8 | core | El botón de movimiento cambia a la vez el texto y `aria-pressed`: un lector anuncia «Ver con animación, presionado» con la animación apagada. Usar texto fijo + `aria-pressed`, o texto cambiante sin `aria-pressed` (`src/core/motion.js:24-26`, `index.html:139`, `:212`). | Árbol de accesibilidad con movimiento reducido. | — |
| m9 | tesela / core | Al montarse el comparador (`el.replaceChildren`, `src/tesela/comparator.js:333`) desaparecen los enlaces del bloque estático: si el foco estaba en ellos («Ver la decodificación de Tesela») cae a `<body>`. | Tab por la página con aventura antes de que el comparador monte. | — |
| m10 | core (rendimiento) | `pantalla` descarga `tesela-q82.decoded.webp` sin pérdida (698 KB, la mayor transferencia de la visita) para el efecto de teselas (`src/scenes/pantalla.js:27-33`). Reutilizar el lienzo ya decodificado por el comparador o una copia con pérdida. | Recorrido completo (perf). | — |
| m11 | core (rendimiento) | Escritorio: ~310 KB de imágenes `loading="lazy"` (umbral 125 KB, `tesela-photo` 72 KB, `webp-q67` 65 KB, `tesela-16x9-960` 26 KB, `workspace` 21 KB) se piden **antes del FCP**: hasta que el JS pone `html.adventure` la página es corta y quedan dentro de la distancia de carga diferida. En móvil Fast 3G no pasa (44 KB antes del FCP). `fetchpriority="low"` o reservar la altura de la aventura antes. | perf escritorio. | — |
| m12 | core | Hay ~3,7 MB en `dist/` que nada usa: placas antiguas (`assets/plates/mara-*`, `tesela-plate-*`, `mara-ruins.glb`, `mara-character.glb`, de `live-scene.js`, ya retirado), `assets/posters/storyboard/*` y variantes de carteles sin referencia. `production/build.mjs:20-27` (`runtimeDirs` publica `assets/posters` entero; `runtimeFiles` las placas). | `build-health.mjs`. | — |
| m13 | core / game | El botón «Pausa» sigue visible (y no hace nada) con el juego ya en pausa. | `#mara-vey`, Esc. | `game-paused.png` |

### Detalles (nit)

| # | Propietario | Detalle |
| --- | --- | --- |
| n1 | core | El tramo `hero` mide 25 px (23 en móvil): el primer toque de rueda ya empieza la caída. |
| n2 | core | La máquina de estados empieza `hero.explore → hero.intro → hero.explore` (`src/core/beats.js:63`: el estado de reserva del tramo es `hero.explore` antes de que la escena entre). |
| n3 | core | Sin JS se ven los botones ES / EN, que no hacen nada. |
| n4 | art | La isla de Tesela (foto/visor) y el diorama de cierre se cortan en el borde derecho de su panel (`x-desktop-11-tesela-foto-0.15.png`, `x-desktop-31-cierre-0.85.png`). |
| n5 | mara / art | En `tesela.foto` Mara se ve de espaldas y pequeña: la acción de sacar la foto apenas se lee a 1440 px (`x-desktop-12-tesela-foto-0.5.png`). |
| n6 | core | Tras 4 vueltas completas, +6 VAO por vuelta (texturas, buffers, programas, `renderer.info` y heap estables). Vigilar. |
| n7 | core | Con `scroll-behavior: smooth` (`portfolio.css:25`), cada Tab que salta de tramo anima el desplazamiento por la historia; en SwiftShader el foco queda fuera de pantalla un buen rato (comprobar en un equipo real). |

### Comprobado y correcto (resumen)

SEO y contenido (todo en HTML sin JS, ES y EN, JSON-LD válido, sitemap/robots, sin IA ni métricas, sin Paxl/Picklet),
axe sin infracciones graves en ningún modo ni página, orden de Tab y enlace de salto, encabezados y landmarks, cifras
del comparador = manifiesto (3 imágenes × 2 criterios) y decodificación real en el navegador, el juego (teclado sin
desplazar la página, Esc, continuar, perder el foco, reiniciar, R, saltar, «Seguir el portfolio», victoria con enlace al
juego completo y foco en él, controles táctiles), enlaces profundos y anclajes antiguos, menú y atrás/adelante,
pestaña oculta, movimiento reducido (sin three.js ni GLB), sin JS, un solo contexto WebGL y sin lienzos duplicados tras
muchas vueltas, presupuestos de rendimiento.

## Cambios triviales hechos por QA en `index.html`

- `index.html:205` — «Valladolid, España» del pie del héroe no tenía `data-es`/`data-en` y se quedaba en español con
  EN. Añadidos `data-es="Valladolid, España" data-en="Valladolid, Spain"` (el mismo mecanismo que el resto de textos de
  `portfolio.js`).

## Límites conocidos de la suite

- Sin GPU: ni fps ni coste por fotograma; las tareas largas incluyen el rasterizado por software (TBT pesimista en 3D).
- La pestaña oculta se simula (`document.hidden` + `visibilitychange`); Chromium sin ventana no la oculta de verdad.
- La victoria se prueba colocando a Mara cerca del tótem (`_debug.place`) y manteniendo →: el recorrido completo del
  nivel lo prueba `production/review-mara-demo.mjs` (juego).
- El contraste por píxeles mide el fotograma capturado: el 3D se mueve, así que un aviso se confirma mirando la captura.
