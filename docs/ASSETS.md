# Modelos de la aventura · nodos y contratos

Lo mantiene arte. Fuente: `production/blender/aventura/*.py` (ver `ART_DIRECTION.md` §12). Todos los GLB:

- glTF 2.0 binario, **+Y arriba, metros, frente hacia +Z** (la cámara de los generales está en +Z mirando a −Z).
- `EXT_meshopt_compression` + `KHR_mesh_quantization` (las dos *requeridas*): en three.js
  `loader.setMeshoptDecoder(MeshoptDecoder)` (`three/examples/jsm/libs/meshopt_decoder.module.js`). Sin Draco.
- Color en `COLOR_0` (lineal, AO horneado). Sin texturas. `baseColorFactor` blanco salvo agua/pantalla.
- Por la cuantización, las mallas llevan una traslación/escala en su nodo: **no** asumas que el nodo de una malla está en
  el origen; usa los nodos con nombre (anclajes, sockets) para colocar cosas.
- Material por nombre (`M_Stone`, `M_Foliage`, `M_Wood`, `M_Glaze`, `M_Metal`, `M_Cloth`, `M_Keys`, `M_Glow`,
  `M_Water`, `M_LampGlow`, `M_Screen`, `M_Lens`): ver `ART_DIRECTION.md` §5 para el shader recomendado.

## Dioramas

Origen de cada diorama = centro de la superficie transitable, a la altura del suelo (y = 0). Escala de Mara: 1,70 m.
Cada diorama está unido por material (pocas llamadas de dibujo) y trae nodos vacíos con nombre:

| Archivo | Mallas | Nodos (anclajes, posiciones en `dioramas.json`) |
| --- | --- | --- |
| `diorama-hero.glb` | `STONE`, `FOLIAGE`, `GLOW` | `MARA_stairs` (peldaño del templo, y = 0,525), `MARA_terrace`, `LOOK_pillarL`, `LOOK_pillarR`, `LOOK_temple`, `LEDGE_front` (borde delantero, punto de salto al vacío) |
| `diorama-tesela.glb` | `STONE`, `FOLIAGE`, `GLAZE` (arco esmaltado y enlosado), `WOOD` (raíz y nudo de la liana), `WATER` (plano del estanque, y = 0,17, material `M_WaterBaked`) | `MARA_photo` (donde se planta para la foto), `PHOTO_target`, `ARCH_center`, `POOL_center`, `LIANA_anchor` (y = 9,5), `LIANA_land` |
| `diorama-workspace.glb` | `STONE`, `FOLIAGE`, `WOOD`, `CLOTH`, `METAL`, `GLOW`, `LAMPGLOW` (farol) | `LAPTOP`, `STOOL`, `LAMP` (donde van `laptop.glb`, `stool.glb`, `lamp.glb`, guiñada 0), `DESK_center` (y = 0,74), `LANTERN`, `MARA_stand`, `WALK_exit` |
| `diorama-closing.glb` | `STONE`, `FOLIAGE`, `WOOD`, `METAL`, `GLOW`, `LAMPGLOW` | `MARA_arrive`, `MARA_under_arch`, `LANTERN`, `ARCH_center`; `dioramas.json` añade `fireflies` (10 puntos) |

`assets/models/dioramas.json` (una entrada por diorama): `file`, `tris` (antes de simplificar), `bytes`, `extent`,
`anchors` (three.js), `cameras.desktop16x9` / `mobile9x16` (+ `photo3x2` en Tesela y `screenCloseUp` en el taller):
`position`, `target`, `fovVerticalDeg`, `focalMm`; `light` (receta orientativa) y `background` (cielo, niebla).
Los carteles se renderizan exactamente con esas cámaras, así que el paso cartel → 3D vivo no salta.

**Tesela · de dónde cuelga la liana.** Sobre `LIANA_anchor` flota un islote pequeño (mismo lenguaje: gorro de hierba,
anillo de bloques, quilla, una palmera y helechos) a y ≈ 10,5–11,1, con una raíz gruesa que baja de su quilla hasta el
anclaje y un nudo de cuerda en y = 9,5. `liana.glb` se coloca con su `ANCHOR_top` en `LIANA_anchor` y `liana.json` sigue
siendo la curva desde ese punto (7,5 m, la punta queda a 2,0 m del suelo). Va dentro de `diorama-tesela.glb`.

**Tesela · agua en todos los niveles de calidad.** `WATER` usa `M_WaterBaked`: color base oscuro (`#06262c`) y un
`emissiveTexture` (JPEG 512 × 256) con el reflejo del arco y del cielo horneado desde `cameras.desktop16x9` (render del
espejo bajo el plano del agua, proyectado a las UV del estanque, con un Fresnel aproximado: más reflejo en la mitad del
fondo). `M_WaterBaked` no está en las recetas del núcleo: se usa tal cual lo carga `GLTFLoader` (no sustituirlo por
`M_Water`). En alta calidad se puede poner un `Reflector` encima; en baja basta con esto (ya no es un agujero negro).

**Brillos.** `LANTERN_GLOW` (farol del taller y del cierre) y `LAMP_BULB` llevan ahora `COLOR_0` cálido (`#ffe2b0`): con la
receta `M_LampGlow` (`vertexColors` + emisivo) ya no tienen base negra.

## Fondos (`*-backdrop.glb`): el cartel y la escena en vivo, iguales

Cada diorama tiene un fondo con las islas lejanas del cartel, en la misma posición (coordenadas del diorama):
`hero-backdrop.glb`, `tesela-backdrop.glb`, `workspace-backdrop.glb`, `closing-backdrop.glb` (8–11 KB cada uno, < 1 k
triángulos). Malla `BACKDROP`, material `M_Backdrop` **sin luz** (`KHR_materials_unlit`): los colores ya llevan la luz y
la niebla exponencial del cartel vistas desde `cameras.desktop16x9`, así que hay que pintarlo con **`material.fog = false`**
(si no, la niebla lineal del núcleo lo borra). `dioramas.json · <diorama>.backdrop` da el archivo y esta nota.

`closing-backdrop.glb` añade la luna del cartel: `MOON` (disco sin luz, `#eef2ff`) y `MOON_HALO` (anillo sin luz con alfa
por vértice, `alphaMode: BLEND`; poner `depthWrite = false` y `fog = false`), colocados a 48 m de la cámara de escritorio
en la línea que pasa por el centro del arco (y = 2,25): desde esa cámara la luna queda en el vano del arco, como en el
cartel; desde la de móvil queda un poco desplazada, igual que en su cartel.

**Halo del cielo (CSS).** `dioramas.json · background.glow` (héroe, Tesela, taller) describe el resplandor suave del cielo
de los carteles: `color`, `x` y `yFromTop` (fracción del viewport), `radiusOfHeight` (radio en alturas de viewport),
caída `(1 − d/r)^2.2` y mezcla `screen`. Con CSS:
`radial-gradient(circle at {x·100}% {yFromTop·100}%, color 0, transparent {radiusOfHeight·100}vh)` encima de `skyCss(bg)`
con `background-blend-mode: screen`.

**Luz.** El taller y el cierre añaden en `light` un relleno frontal (`front`, direccional frío) y, en el taller, un rebote
cálido (`warm`), que en los carteles daban las luces de área; sin ellos la escena en vivo queda mucho más oscura que el cartel.

## Visor de la cámara (`assets/posters/viewfinder/`)

- `viewfinder-frame.svg` (1600 × 1000): la trasera de la cámara de Mara vista desde su ojo (cuero, placa plateada,
  botón rojo, marco oscuro) con una **ventana transparente 3:2 en x 200…1400, y 140…940** (la proporción de
  `cameras.photo3x2`). Para la transición «dentro de la cámara»: se escala el SVG hasta que la ventana llena el viewport
  mientras la vista 3D se registra con la ventana.
- `viewfinder-hud.svg` (1200 × 800, el tamaño de la ventana): esquinas de enfoque, marca central ámbar, escala de
  exposición, batería y punto rojo de grabación. Sin texto (el «1/250 · f8» va en HTML).

En el taller el escritorio mide 0,74 m y el asiento del taburete 0,46 m (lo que espera `type` en `docs/MARA.md`).

## Props

### `camera.glb` — cámara de fotos compacta retro
Cuero marrón, placas plateadas, aro de objetivo cromado, parasol oscuro, ventana del flash, botón rojo (el rojo del
pañuelo), piedra jade y correa. Cuerpo 13,4 × 7,9 × 4,5 cm (×1,12, estilizado como el resto del equipo de Mara para que la
silueta se lea a ~40 px en el plano sobre el hombro). Origen = centro del
cuerpo; **objetivo hacia +Z**, +Y arriba; quien fotografía está en −Z.

| Nodo | Qué es |
| --- | --- |
| `SOCKET_Grip` | mano derecha en la empuñadura (extremo −X): palma hacia +X, lado del pulgar arriba y atrás |
| `SOCKET_Support` | mano izquierda bajo el objetivo: palma hacia arriba, pulgar hacia delante |
| `SOCKET_Eye` | centro de la pantalla trasera (lo que se lleva al ojo); ejes = los de la cámara (+Z adelante) |
| `SOCKET_Lens` | frente del objetivo (origen del flash), +Z adelante |
| `SCREEN` | plano trasero con UV 0..1 (u a la derecha, v arriba vista desde detrás), material `M_Screen`. **Para que se lea en el plano sobre el hombro debe ir encendida**: `map` = la foto o la vista en vivo (el `MeshBasicMaterial` oscuro de la receta actual la apaga) |
| `STRAP` | correa de cuero que cuelga de las anillas (malla aparte: se puede ocultar o balancear) |
| `STRAP_L`, `STRAP_R` | anillas de la correa |

### `laptop.glb` — portátil de 13″
Aluminio, teclas oscuras, pegatinas de Tesela y del sol de Mara Vey en la tapa. Base 30 × 21 × 0,9 cm. Origen = centro de
la cara inferior de la base; **quien lo usa está en +Z**.

| Nodo | Qué es |
| --- | --- |
| `Lid` | tapa; pivota sobre su X local en la bisagra. `rotation.x`: 0 = vertical, **−0,35 = abierta (exportada)**, +π/2 = cerrada |
| `SCREEN` (hijo de `Lid`) | plano en la cara +Z de la tapa, UV 0..1 (u a la derecha del usuario, v arriba), `M_Screen` |
| `SOCKET_Lid` (hijo de `Lid`) | centro del borde superior: palma sobre el borde, pulgar a la izquierda del usuario |
| `KEYS_L`, `KEYS_R` | centros de las zonas de tecleo (palma hacia abajo); `userData.keySize = {x: 0.02, z: 0.019}` (paso de tecla) |

### `stool.glb` — taburete de explorador
Tres patas, asiento redondo de madera, anillo de cuerda. `SOCKET_Seat` = centro del asiento, a 0,46 m.

### `lamp.glb` — flexo de latón
Pantalla verde, bombilla `LAMP_BULB` (`M_LampGlow`): poner una `PointLight` cálida (`#ffc07a`) en su posición.

### `liana.glb` + `liana.json` — la liana
Mara la recorre como curva (`grabLiana` / `descendLiana` reciben un `THREE.Curve`), así que la liana se entrega como
**descripción de curva** para barrer un tubo, más el vestido de hojas:

- `liana.json`: `points` (28 puntos, three.js, del anclaje hacia abajo, 7,5 m), `radii` (3,4–4 cm), `leaves`
  (`t` sobre la curva, `angle` de giro alrededor de la cuerda, `scale`), `grip_t` 0,42, colores.
  `new THREE.CatmullRomCurve3(points.map(p => new Vector3(...p)))` y `TubeGeometry` con los radios.
- `liana.glb`: `ROPE` (tubo ya barrido en reposo), `LEAVES` (hojas en reposo), `LEAF` (una hoja prototipo: tallo en su
  origen, lámina hacia +X; para instanciar sobre la curva deformada), `ANCHOR_top`, `GRIP`.


## Medidas (generadas por los scripts, 30-11-2026)

| Archivo | Triángulos (tras simplificar) | Peso | Nodos con nombre |
| --- | --- | --- | --- |
| `camera.glb` | 2 130 | 28 KB | `SCREEN`, `SOCKET_Eye`, `SOCKET_Grip`, `SOCKET_Lens`, `SOCKET_Support`, `STRAP`, `STRAP_L`, `STRAP_R`, `camera` |
| `closing-backdrop.glb` | 674 | 11 KB | `MOON`, `MOON_HALO`, `closing_backdrop` |
| `diorama-closing.glb` | 24 376 | 196 KB | `ARCH_center`, `LANTERN`, `MARA_arrive`, `MARA_under_arch`, `diorama_closing` |
| `diorama-hero.glb` | 48 308 | 409 KB | `LEDGE_front`, `LOOK_pillarL`, `LOOK_pillarR`, `LOOK_temple`, `MARA_stairs`, `MARA_terrace`, `diorama_hero` |
| `diorama-tesela.glb` | 58 581 | 729 KB | `ARCH_center`, `LIANA_anchor`, `LIANA_land`, `MARA_photo`, `PHOTO_target`, `POOL_center`, `WATER`, `diorama_tesela` |
| `diorama-workspace.glb` | 32 678 | 286 KB | `DESK_center`, `LAMP`, `LANTERN`, `LAPTOP`, `MARA_stand`, `STOOL`, `WALK_exit`, `diorama_workspace` |
| `hero-backdrop.glb` | 984 | 10 KB | `hero_backdrop` |
| `lamp.glb` | 660 | 9 KB | `lamp` |
| `laptop.glb` | 3 638 | 62 KB | `KEYS_L`, `KEYS_R`, `SCREEN`, `SOCKET_Lid`, `Lid`, `laptop` |
| `liana.glb` | 1 110 | 13 KB | `ANCHOR_top`, `GRIP`, `LEAF`, `liana` |
| `stool.glb` | 574 | 6 KB | `SOCKET_Seat`, `stool` |
| `tesela-backdrop.glb` | 714 | 8 KB | `tesela_backdrop` |
| `workspace-backdrop.glb` | 875 | 9 KB | `workspace_backdrop` |

Los dioramas se simplifican al exportar (meshoptimizer, error 0,08–0,12 % del radio; fondos 0,4 %); `dioramas.json · tris` es la cifra antes de simplificar. Sobre la red, gzip/brotli reduce otro 20–25 %.
