# Dirección de arte · Una aventura a través de mis proyectos

Documento de arte de la rama `aventura-mara`. Fija cómo se ve, cómo se mueve y cómo se lee la portada. Lo mantiene
arte (`production/blender/**`, `assets/models/**`, `assets/posters/**`). La arquitectura y los contratos de código están en
`docs/AVENTURA.md`; el guion plano a plano, en `docs/STORYBOARD.md`; los nodos de cada modelo, en `docs/ASSETS.md`.

## 1. Concepto

**Una aventura a través de mis proyectos.** Mara, la protagonista de Mara Vey, atraviesa el portfolio de David como si
fuera un nivel más del juego. Cada proyecto es una isla flotante del mismo mundo: piedra caliza con musgo, selva, luz
de tarde. Mara no decora: hace lo que hace David. Juega (Mara Vey), fotografía y convierte la foto en bloques (Tesela),
se sienta a trabajar (experiencia) y, al final, cierra el portátil y se acerca a hablar (contacto).

Tres ideas sostienen todo:

1. **Un solo mundo.** Todas las escenas comparten escala, materiales, luz y forma de isla. El visitante no cambia de
   web; avanza por un sitio.
2. **El día avanza.** La aventura empieza a media tarde y termina de noche. La luz cuenta el tiempo y separa las
   escenas sin necesidad de rótulos: tarde dorada → selva de día (el nivel real) → atardecer melocotón y lila (Tesela)
   → hora azul con lámparas (taller) → noche con luna (contacto).
3. **La imagen se vuelve bloques.** El motivo de Tesela no es un icono técnico: es el propio mundo convertido en
   teselas esmaltadas (melocotón → lila), con bloques grandes donde la imagen es tranquila y pequeños donde hay detalle,
   como su codificador adaptativo.

Lo que **no** hacemos: iconos de tecnología flotando, pantallas con código falso como protagonista, oficinas
corporativas, partículas sin motivo, texto dentro del 3D. El contenido profesional vive en HTML (ver `AVENTURA.md`).

La referencia de calidad es AI4Retrofit (composición, contención, ritmo tipográfico, transiciones ligadas al scroll).
Se estudió su nivel de cuidado; no se copia su aspecto. La identidad sale de Mara Vey y de Tesela.

## 2. Narrativa (resumen)

| # | Tramo | Escena | Qué pasa | Luz |
| --- | --- | --- | --- | --- |
| 1 | `hero` | El umbral | Mara en la escalera del templo; salta y explora la terraza | tarde dorada |
| 2 | `caida` | El vacío | Mara salta por el borde de la isla y cae entre nubes | tarde → selva |
| 3 | `nivel` | El umbral de la selva | aterriza en el inicio real del nivel y el visitante juega hasta el tótem | día de selva (el juego) |
| 4 | `liana` | Descenso | baja por una liana 3D hasta la isla de Tesela | atardecer |
| 5 | `tesela-foto` | El arco esmaltado | saca la cámara y fotografía el arco reflejado en el estanque | atardecer |
| 6 | `visor` | Visor → mosaico → comparador | entramos en el visor, la foto se vuelve teselas, comparador real | atardecer → papel |
| 7 | `taller` | El taller | las teselas se vuelven la pantalla del portátil; Mara trabaja | hora azul + lámparas |
| 8 | `cierre` | El arco de vuelta | cierra el portátil, camina hasta el arco y saluda | noche + farol |

Guion completo, con 16 fotogramas de previs: `docs/STORYBOARD.md` y `assets/posters/storyboard/`.

## 3. Paleta

### Compartida (interfaz y mundo)

| Uso | Hex | Notas |
| --- | --- | --- |
| Noche (fondo oscuro de la web) | `#101316` | igual que hoy; el héroe y el cierre se funden con él |
| Tinta | `#15191c` | texto sobre papel |
| Papel | `#f1ede4` | secciones claras (Tesela, experiencia) |
| Ámbar (acento UI, luz cálida) | `#e7a54f` | enlaces de acción, foco, farolillos |
| Melocotón Tesela | `#ec9673` | esmalte, extremo cálido |
| Lila Tesela | `#a081ef` | esmalte, extremo frío |
| Jade (glifos del juego) | `#3dffc8` | solo emisivo y en dosis mínimas |
| Musgo / hierba | `#279a48` · `#3fbf7f` · `#0f6e3e` | de `palette.js` del juego |
| Caliza | `#e0cfa6` · `#b89f79` · `#75614c` | de `palette.js` del juego |
| Ropa de Mara | chaqueta `#e6c68a`, camiseta `#2f6f66`, pantalón `#26325e`, pañuelo `#e41f2e` | el rojo del pañuelo es el único rojo saturado de la escena: guía la mirada |

Todos los colores del mundo salen de `production/blender/maravey_kit/palette.js` (copia de `src/art/palette.js` del
juego) y viven en colores de vértice; no hay texturas salvo pantallas.

### Por escena (fondo, niebla, luz)

| Escena | Cielo arriba → abajo | Niebla | Luz principal | Relleno | Contraluz |
| --- | --- | --- | --- | --- | --- |
| Héroe | `#0d1215` → `#1d2529`, halo `#5a3f26` | `#172025` | sol `#ffd3a1` desde arriba-izquierda-delante | cielo `#8fb6e8` | ámbar `#ffb877` desde detrás |
| Nivel | el del juego (no se toca) | `#7fc6a6` | `#ffe0a8` | `#9fdccb` | `#ffcf86` |
| Tesela | `#2a2547` → `#e59c78`, horizonte `#a8789a` | `#b98597` | sol bajo `#ffc58a` desde la izquierda | lila `#c9a8ff` | melocotón `#ffb08a` |
| Taller | `#0f1526` → `#33466b` | `#26304a` | prácticas: lámpara y farol `#ffc07a` | luna `#9db4ff` | — |
| Cierre | `#070b16` → `#1f2b48`, luna `#c8d4ff` | `#18213a` | luna detrás del arco `#b8c8ff` | `#5a6fa8` | farol `#ffb867` como luz humana |

Los valores exactos para three.js (direcciones, intensidades orientativas, cámaras) están en
`assets/models/dioramas.json`.

### Jerarquía de valores

En cada diorama: la superficie transitable es la zona más clara, Mara el punto de mayor contraste (pañuelo rojo), los
muros de bloques un tono medio y la quilla rocosa se oscurece y enfría con la profundidad hasta casi fundirse con el
fondo. Así la isla tiene silueta clara sobre fondo oscuro y aguanta reducida a 360 px.

## 4. Tipografía

Se mantienen **Host Grotesk** (titulares, la marca) y **Manrope** (texto e interfaz), ambas SIL OFL 1.1 y ya servidas en
`assets/fonts/`. DM Mono (OFL, ya en `assets/fonts/`) solo para cifras del comparador si integración la necesita
(tamaños de archivo, métricas), con números tabulares. No se añade ninguna fuente: las dos actuales tienen el tono
justo (grotesca cálida, no técnica) y el rendimiento ya está pagado.

- Titulares: Host Grotesk 500, interletraje −0,035 em, interlineado 0,92–1,0. Escala fluida `clamp()`; el nombre en el
  héroe a 88–140 px de escritorio y 56–64 px en móvil.
- Texto: Manrope 400/500, 16–18 px, interlineado 1,55, medida 52–68 caracteres.
- Etiquetas de tramo (p. ej. «02 · Tesela»): Manrope 600, 12–13 px, mayúsculas con +0,08 em.
- Nunca texto sobre la zona activa del 3D: los carteles se componen con un hueco reservado (ver §7).

## 5. Materiales

Vocabulario cerrado. El nombre del material viaja en el glTF; integración decide el shader por nombre
(`docs/ASSETS.md`).

| Material | Aspecto | three.js recomendado |
| --- | --- | --- |
| `M_Stone` | caliza del juego, color de vértice con AO horneado, mate | `MeshStandardMaterial` roughness .9, `vertexColors`; opcional el sombreado de piedra actual |
| `M_Foliage` | hierba, helechos, musgo; doble cara | roughness .68, `side: DoubleSide`, viento por altura del vértice si sobra presupuesto |
| `M_Wood` | tablones, poste, taburete | roughness .72 |
| `M_Glaze` | **esmalte de Tesela**: teselas melocotón→lila con juntas oscuras, brillo cerámico | `MeshPhysicalMaterial` roughness .3, clearcoat 1, clearcoatRoughness .1 |
| `M_Metal` | latón y aluminio de props | roughness .42, metalness .7 |
| `M_Cloth` | cuero, papel, cerámica de taza | roughness .95 |
| `M_Keys` | teclas y marco de la pantalla | roughness .6 |
| `M_Glow` | glifos jade del juego | emisivo `#3dffc8`, sin bloom fuerte |
| `M_Water` | estanque reflectante | base `#0d5a63`, roughness .06; reflejo real (Reflector) en alta calidad, mapa de entorno en baja |
| `M_WaterBaked` | el estanque de Tesela con su reflejo horneado (arco + cielo) en `emissiveTexture` | tal cual lo carga `GLTFLoader`, en todos los niveles; en alto se puede añadir un `Reflector` |
| `M_Backdrop`, `M_Moon`, `M_Halo` | fondos de islas lejanas y luna, sin luz, con la niebla del cartel ya horneada | `fog = false`; el halo con `depthWrite = false` |
| `M_LampGlow` | bombilla y farol | emisivo cálido; acompañarlo de una `PointLight` |
| `M_Screen` | pantalla del portátil y de la cámara (UV 0..1) | se sustituye por `CanvasTexture`/`VideoTexture` |
| `M_Lens` | cristal del objetivo | negro azulado, roughness .05 |

Reglas: sin texturas fotográficas; sin PBR metálico salvo latón y aluminio; bordes biselados gruesos (el lenguaje
«chunky» del juego); el musgo cae sobre los bordes; las teselas siempre tienen junta.

## 6. Luz (receta común de cada diorama)

1. **Principal cálida** (direccional) desde arriba a la izquierda y algo por delante, 35–50° de elevación. Proyecta la
   sombra de Mara hacia la derecha y atrás, donde no tapa el texto.
2. **Relleno frío** (hemisférica o área grande) desde la derecha; relación principal:relleno ≈ 3:1.
3. **Contraluz** suave desde detrás para separar la silueta del fondo oscuro.
4. **Sombras de contacto**: sombra real de la principal (mapa 1024–2048 ajustado a la isla) + AO horneado en los
   colores de vértice. Mara lleva además un disco de sombra suave bajo los pies.
5. **Niebla de profundidad** con el color del fondo (cerca 14–21 m, lejos 55–70 m): las islas lejanas son siluetas
   tenues, nunca negro puro.
6. **Mapeo tonal** AgX (o ACES si no hay AgX), exposición fija por escena; sin auto-exposición.

En el taller y el cierre, las luces prácticas (lámpara, farol) mandan: son pocas, cálidas y con caída física.

## 7. Cámara

- **Lenguaje:** maqueta vista con teleobjetivo suave. 50 mm equivalentes (FOV vertical ≈ 22,9° en 16:9) para los planos
  generales de isla, 28–35 mm para el visor y la foto, 50 mm cercano para el plano sobre el hombro. Sin gran angular
  en los planos de maqueta: deforma la escala y rompe la ilusión de miniatura.
- **Altura:** cámara a 15–22° sobre la horizontal en los generales (se ven el suelo de la isla y la cara frontal del
  muro). Horizonte siempre recto.
- **Escritorio 16:9:** el sujeto ocupa el 55–60 % derecho; el tercio izquierdo es aire para el titular HTML.
- **Móvil 9:16:** la isla en el 55–60 % inferior; arriba, cielo para el titular. Encuadre propio (no recorte del de
  escritorio): misma escena, cámara más lejana y objetivo de 50 mm ajustado en vertical (FOV vertical 39,6°).
- **Movimiento:** dolly y travelling lentos; nada de órbitas completas. Una sola idea de cámara por tramo de scroll.
  Los cambios de isla se hacen con un movimiento continuo (caída, liana, entrar en el visor, alejarse de la pantalla),
  nunca con corte duro salvo el fundido a papel del comparador.

Cámaras exactas (posición, objetivo, FOV vertical) por escena y relación de aspecto: `assets/models/dioramas.json`
(coordenadas three.js, metros, +Y arriba, frente hacia +Z).

## 8. Escala, orígenes y Mara

- **1 unidad = 1 metro. Mara mide 1,70 m** en todas las escenas (el `hero.glb` del juego mide 1,758: escala 0,967).
- Cada diorama tiene su origen en el centro de la superficie transitable, a la altura del suelo (y = 0). La quilla
  cuelga hasta y ≈ −3,0…−3,8 m. Ancho típico de isla: 6,6–8,6 m.
- El juego (nivel real) usa sus propias unidades (1 baldosa = 1 unidad, Mara 1,76): es la única excepción y el director
  la reescala al entrar y salir del nivel.
- **Comportamiento de Mara:** nunca está quieta del todo (respiración, cambio de peso, mirar alrededor cada 3–7 s);
  mira lo que importa (el arco antes de fotografiarlo, la pantalla al trabajar, al visitante al despedirse); carga el
  peso antes de saltar y aterriza primero con un pie. Sin gestos de mascota ni poses de victoria fuera del juego. El
  rojo del pañuelo es su firma: que no lo tape ningún objeto en los carteles.
- Las poses de los carteles son de previs (`world.py · POSES`); el rig de la web es el procedural del juego.

## 9. Transiciones

| De → a | Transición | Duración orientativa (scroll) |
| --- | --- | --- |
| Héroe → caída | Mara camina al borde (`LEDGE_front`), salta; la cámara la sigue hacia abajo; la isla sube y se aleja en la niebla | 1 pantalla |
| Caída → nivel | nubes, luz que pasa de dorada a selva; aterrizaje en el inicio real del nivel | 1 pantalla |
| Nivel → liana | al tocar el tótem (o «saltar el juego») la cámara se abre; aparece la liana | automático, 1,2 s |
| Liana → Tesela | descenso continuo; la isla de Tesela entra desde abajo (`LIANA_anchor` → `LIANA_land`) | 1,5 pantallas |
| Foto → visor | dolly hasta el `SOCKET_Eye` de la cámara; la pantalla de la cámara llena el encuadre | 1 pantalla |
| Visor → mosaico → comparador | la foto se parte en bloques; fundido a papel | 1,5 pantallas |
| Comparador → taller | las teselas vuelan a la `SCREEN` del portátil; la cámara retrocede desde `CAM_screen` al general | 1,5 pantallas |
| Taller → cierre | Mara cierra la tapa (`Lid` −0,35 rad → +π/2), se levanta y sale por `WALK_exit`; corte en movimiento a la isla del arco | 1,5 pantallas |

## 10. Movimiento

- **Curvas:** entradas `cubic-bezier(.22,.61,.36,1)` (easeOutCubic), salidas `cubic-bezier(.55,.06,.68,.19)`;
  cámara ligada al scroll con suavizado amortiguado crítico (`k ≈ 6–8 s⁻¹`), nunca lineal.
- **Duraciones UI:** 160 ms (hover/foco), 240 ms (paneles), 420–600 ms (entradas de sección). Nada supera 900 ms sin
  estar ligado al scroll.
- **Personaje:** las acciones de Mara duran lo que durarían de verdad (sacar la cámara 0,8 s, disparar 0,25 s, cerrar la
  tapa 0,7 s, levantarse 0,9 s); el scroll las desencadena, no las estira.
- **Movimiento reducido** (`prefers-reduced-motion` o «Pausar movimiento»): ninguna animación de cámara ni de personaje;
  se muestran los carteles fijos de cada escena (`assets/posters/*`), los fundidos se reducen a 120 ms de opacidad y el
  juego solo arranca si el visitante lo pide.

## 11. Responsive, rendimiento y accesibilidad

- **Carteles primero.** Cada escena tiene un cartel 16:9 y uno 9:16 (WebP ≤ 250 KB, versión mitad ≤ 110 KB). Es lo
  primero que se pinta y lo que ve quien no tiene WebGL, tiene movimiento reducido o un móvil débil. Se diseñan para que
  basten solos.
- **Presupuestos 3D** (GLB con `EXT_meshopt_compression` + `KHR_mesh_quantization`; three.js necesita
  `GLTFLoader.setMeshoptDecoder(MeshoptDecoder)`):

  | Recurso | Triángulos | Peso |
  | --- | --- | --- |
  | Diorama (cada uno) | ≤ 60 k tras simplificar (Tesela: ≤ 70 k) | ≤ 600 KB (Tesela, con sus ~1 500 teselas esmaltadas: ≤ 800 KB) |
  | Prop | ≤ 4 k | ≤ 80 KB |
  | Mara (`hero.glb`, del juego) | 14 k | 513 KB |
  | Total antes de ver el héroe vivo | — | ≤ 1,2 MB (cartel + diorama del héroe + Mara) |

  Los valores medidos de cada archivo están en `docs/ASSETS.md`.
- **Cartel = escena en vivo.** Lo que se ve en el cartel y no es la isla (islas lejanas, luna) se exporta como fondo
  (`*-backdrop.glb`) con la misma posición, y el resplandor del cielo va en `background.glow` para CSS. El relevo de
  cartel a 3D no debe cambiar nada salvo que Mara empieza a moverse.
- **Calidad adaptable:** en móvil o GPU modesta, sin agua reflectante (mapa de entorno), sombras 1024, sin islas lejanas,
  `devicePixelRatio` máx. 1,5.
- **Accesibilidad:** contraste AA del texto sobre los carteles (los huecos para titular son de valor uniforme); el 3D es
  decorativo (`aria-hidden`) y cada escena tiene su descripción en HTML; todo control tiene foco visible ámbar; nada
  parpadea más de 3 veces por segundo (el flash de la foto es un único fundido de 250 ms, atenuado en movimiento
  reducido).

## 12. Producción

Todo se reconstruye con Blender 5 como módulo de Python, sin el repo del juego:

```sh
/opt/bpy5/bin/python production/blender/aventura/build_props.py     -- --sheet
/opt/bpy5/bin/python production/blender/aventura/build_hero.py      -- --posters
/opt/bpy5/bin/python production/blender/aventura/build_tesela.py    -- --posters --photo
/opt/bpy5/bin/python production/blender/aventura/build_workspace.py -- --posters
/opt/bpy5/bin/python production/blender/aventura/build_closing.py   -- --posters
/opt/bpy5/bin/python production/blender/aventura/storyboard.py
```

`--draft` renderiza a media resolución en la carpeta temporal (`ARTE_SCRATCH`, por defecto `/tmp/arte-renders`). La
compresión usa `npx @gltf-transform/cli@4.5.1` (red necesaria la primera vez). Los modelos del juego están copiados en
`production/blender/game-models/` y el kit de modelado en `production/blender/maravey_kit/` (revisión `9d73d6c`).
Los scripts antiguos (`build_mara_plate.py`, `build_tesela_plate.py`, `build_cinema.py`, `build_scene.py`) y sus
`.blend` se conservan como referencia del diseño anterior; ya no generan nada de la aventura.

## 13. Planos prerrenderizados (prototipo P01–P02)

La dirección de `docs/DIRECCION.md` pasa la historia a planos de Cycles que el scroll recorre fotograma a fotograma.
El prototipo es `production/blender/film/shot1.py` (P01 «El umbral» y P02 «El vacío» en una sola toma, 269 fotogramas
a 24 fps): el mismo diorama del héroe con materiales de película (piedra procedural con grietas y rugosidad, hojas
translúcidas), Mara con las animaciones del agente de personaje (`assets/models/anim/shot1-*.glb`), material toon con
contorno de tinta y luz de recorte, chaqueta ocre `#c49752` solo en la web, nubes en tarjetas y borrado de hojas al
final. `encode_shot.sh` saca la secuencia WebP (ffmpeg/libwebp) y el MP4 todo-intra. La página de prueba es
`production/proto/shot1.html`. Sin volúmenes: cuestan de 1,4 a 3 veces el tiempo de render (medido).
