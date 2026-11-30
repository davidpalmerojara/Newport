# Créditos de recursos

La aventura no usa arte, modelos, texturas, fotos ni sonidos de bancos externos ni de pago. Todo el mundo 3D sale del
juego de David (Mara Vey) o se ha modelado para el portfolio con los mismos scripts. Esta tabla recoge cada recurso, su
origen, su licencia y qué se ha cambiado. `credits.html` (de integración) debe reflejarla.

## Recursos de la aventura

| Recurso | Autoría y origen | Licencia / autorización | Modificaciones | Uso | Atribución |
| --- | --- | --- | --- | --- | --- |
| Mara (`hero.glb`, rig de 34 huesos) | Mara Vey, repositorio `davidpalmerojara/plataformgame`, revisión `9d73d6c`, `public/assets/models/hero.glb` (generado por `tools/blender/build_hero.py`). Proyecto creado y dirigido por David Palmero Jara; modelos y código producidos con agentes de Claude Code. | Propiedad de David; reutilización autorizada para su portfolio. | Ninguna en el archivo. En Blender se reescala a 1,70 m (×0,967) y se posa solo para carteles y storyboard. | Personaje de todas las escenas; carteles y previs. | «Mara Vey · David Palmero» en créditos. |
| Arquitectura y flora del juego: `ruin_arch`, `temple_stepped`, `ruin_pillar_a/b`, `stone_block`, `relic_block`, `crate`, `fern`, `monstera`, `heliconia`, `bush_jungle`, `palm_tree`, `jungle_tree_giant`, `rock_mossy_a/b`, `vine_hang` | Mismo repositorio y revisión, `public/assets/models/*.glb` (generados por `tools/blender/kit_*.py`). Copia en `production/blender/game-models/`. | Igual que Mara. | Recolocadas, reescaladas y unidas por material en los dioramas; simplificación meshopt (error 0,06–0,12 %) al exportar. Colores de vértice sin cambios. | `assets/models/diorama-*.glb`, carteles, storyboard. | Igual que Mara. |
| Kit de modelado y paleta | `tools/blender/kit_core.py` y `src/art/palette.js` del mismo repositorio y revisión. Copia en `production/blender/maravey_kit/`. | Igual que Mara. | `kit_core.py`: solo la ruta de la paleta. | Pintado por reglas, AO horneado y primitivas de todos los modelos nuevos. | — |
| Islas flotantes, arco esmaltado de Tesela, estanque, enlosado en árbol cuaternario, taller (tarima, mesa, pérgola, farol, alfombra), isla del cierre, cámara de fotos, portátil, taburete, lámpara, liana, objetos de mesa | Modelados para el portfolio con `production/blender/aventura/*.py` (Blender 5 + kit del juego). Dirección de David Palmero Jara; scripts producidos con agentes de Claude Code. | Recursos propios del portfolio. | — | `assets/models/*.glb`, `assets/models/liana.json`, carteles y storyboard. | — |
| Plano 1 pre-renderizado (`assets/posters/shot1/`) | Render Cycles de `production/blender/film/shot1.py`: el diorama del héroe con materiales procedurales (ruido, voronoi, AO, translucidez), nubes procedurales, la animación de Mara del agente de personaje (`assets/models/anim/shot1-*.glb`, rig del juego). Sin texturas externas. | Recursos propios del portfolio. | Secuencia WebP y MP4 H.264 con ffmpeg (libx264, LGPL/GPL, herramienta de build). | Plano de scroll de la portada (prototipo `production/proto/shot1.html`). | — |
| Carteles y storyboard (`assets/posters/**`) | Renders Cycles de las escenas anteriores. | Recursos propios del portfolio. | WebP con ImageMagick. | Modo sin WebGL, movimiento reducido y previs. | — |
| Esmalte melocotón y lila | Colores de Tesela (`#ec9673`, `#a081ef`), proyecto de David. | Propios. | — | Arco, enlosado, pegatinas, posavasos. | — |

## Herramientas (no se distribuyen con la web salvo donde se indica)

| Herramienta | Licencia | Uso |
| --- | --- | --- |
| Blender 5.3 como módulo de Python (`bpy`) | GPL-2.0-or-later; los archivos generados no quedan sujetos a la GPL. | Modelado, AO, render de carteles y previs. |
| glTF-Transform CLI 4.5.1 (Don McCurdy) | MIT. | Compresión `EXT_meshopt_compression` + cuantización de los GLB (solo en build). |
| meshoptimizer (Arseny Kapoulkine) | MIT. | Simplificación al exportar; su decodificador (`three/examples/jsm/libs/meshopt_decoder.module.js`) se distribuye dentro de three.js. |
| ImageMagick | Licencia ImageMagick (tipo Apache 2.0). | Conversión a WebP y hoja de contactos. |

## Recursos heredados del portfolio

| Recurso | Procedencia y autoría | Licencia o autorización | Uso y cambios |
| --- | --- | --- | --- |
| Capturas de Mara Vey | [Mara Vey](https://mara.davidpalmero.dev/), los originales del portfolio. Dirección y pruebas de David, arte y audio producidos con Claude Code. | Autorizadas para el portfolio. | `assets/projects/mara-vey/`. |
| El umbral de la selva (nivel) | Motor y mallas de `plataformgame` @ `9d73d6c`. Nivel nuevo para el portfolio. | Reutilización autorizada por David. | `assets/mara-demo/` (lo mantiene el agente de juego). |
| Escenas anteriores (`production/blender/mara-vey-plates.blend`, `tesela-image-plate.blend`, `world-to-image.blend`, `arch-to-tesela.blend`) | Producidas en Blender con agentes (Claude Code, Codex) para el diseño anterior. | Recursos del portfolio. | Se conservan como referencia; la aventura ya no las usa. |
| Three.js y GLTFLoader | [Three.js](https://github.com/mrdoob/three.js). | [MIT](assets/licenses/Three-MIT.txt). | Render en tiempo real. |
| Tesela y su decodificador | [Repositorio de Tesela](https://github.com/davidpalmerojara/FVD), revisión `fbdba5c`. David Palmero Jara y agentes de Claude Code. | [MIT](assets/licenses/Tesela-MIT.txt). | Comparador (`assets/tesela/`, agente de Tesela). |
| Manrope | [Manrope Project Authors](https://github.com/googlefonts/manrope). | [SIL Open Font License 1.1](assets/licenses/Manrope-OFL.txt). | Texto e interfaz. |
| Host Grotesk | [Element Type](https://github.com/Element-Type/HostGrotesk). | [SIL Open Font License 1.1](assets/licenses/Host-Grotesk-OFL.txt). | Titulares. |
| DM Mono | Colophon Foundry / Google Fonts. | SIL Open Font License 1.1. | Ya incluida en `assets/fonts/`; solo para cifras si se usa. |

[AI4Retrofit](https://ai4retrofit.netlify.app/) se consultó como referencia de calidad (composición, ritmo y cuidado);
no se ha copiado ningún recurso ni su aspecto.
