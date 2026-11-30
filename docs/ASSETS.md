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
| `diorama-tesela.glb` | `STONE`, `FOLIAGE`, `GLAZE` (arco esmaltado y enlosado), `WATER` (plano del estanque, y = 0,17) | `MARA_photo` (donde se planta para la foto), `PHOTO_target`, `ARCH_center`, `POOL_center`, `LIANA_anchor` (y = 9,5), `LIANA_land` |
| `diorama-workspace.glb` | `STONE`, `FOLIAGE`, `WOOD`, `CLOTH`, `METAL`, `GLOW`, `LAMPGLOW` (farol) | `LAPTOP`, `STOOL`, `LAMP` (donde van `laptop.glb`, `stool.glb`, `lamp.glb`, guiñada 0), `DESK_center` (y = 0,74), `LANTERN`, `MARA_stand`, `WALK_exit` |
| `diorama-closing.glb` | `STONE`, `FOLIAGE`, `WOOD`, `METAL`, `GLOW`, `LAMPGLOW` | `MARA_arrive`, `MARA_under_arch`, `LANTERN`, `ARCH_center`; `dioramas.json` añade `fireflies` (10 puntos) |

`assets/models/dioramas.json` (una entrada por diorama): `file`, `tris` (antes de simplificar), `bytes`, `extent`,
`anchors` (three.js), `cameras.desktop16x9` / `mobile9x16` (+ `photo3x2` en Tesela y `screenCloseUp` en el taller):
`position`, `target`, `fovVerticalDeg`, `focalMm`; `light` (receta orientativa) y `background` (cielo, niebla).
Los carteles se renderizan exactamente con esas cámaras, así que el paso cartel → 3D vivo no salta.

En el taller el escritorio mide 0,74 m y el asiento del taburete 0,46 m (lo que espera `type` en `docs/MARA.md`).

## Props

### `camera.glb` — cámara de fotos compacta retro
Cuero marrón, placas de latón, botón rojo (el rojo del pañuelo), piedra jade. Cuerpo 12 × 7 × 4 cm. Origen = centro del
cuerpo; **objetivo hacia +Z**, +Y arriba; quien fotografía está en −Z.

| Nodo | Qué es |
| --- | --- |
| `SOCKET_Grip` | mano derecha en la empuñadura (extremo −X): palma hacia +X, lado del pulgar arriba y atrás |
| `SOCKET_Support` | mano izquierda bajo el objetivo: palma hacia arriba, pulgar hacia delante |
| `SOCKET_Eye` | centro de la pantalla trasera (lo que se lleva al ojo); ejes = los de la cámara (+Z adelante) |
| `SOCKET_Lens` | frente del objetivo (origen del flash), +Z adelante |
| `SCREEN` | plano trasero con UV 0..1 (u a la derecha, v arriba vista desde detrás), material `M_Screen`: poner aquí la foto para la transición al visor |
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
| `camera.glb` | 1 750 | 23 KB | `SOCKET_Eye`, `SOCKET_Grip`, `SOCKET_Lens`, `SOCKET_Support`, `STRAP_L`, `STRAP_R`, `camera` |
| `diorama-closing.glb` | 24 423 | 196 KB | `ARCH_center`, `LANTERN`, `MARA_arrive`, `MARA_under_arch`, `diorama_closing` |
| `diorama-hero.glb` | 48 383 | 410 KB | `LEDGE_front`, `LOOK_pillarL`, `LOOK_pillarR`, `LOOK_temple`, `MARA_stairs`, `MARA_terrace`, `diorama_hero` |
| `diorama-tesela.glb` | 65 584 | 760 KB | `ARCH_center`, `LIANA_anchor`, `LIANA_land`, `MARA_photo`, `PHOTO_target`, `POOL_center`, `diorama_tesela` |
| `diorama-workspace.glb` | 32 617 | 286 KB | `DESK_center`, `LAMP`, `LANTERN`, `LAPTOP`, `MARA_stand`, `STOOL`, `WALK_exit`, `diorama_workspace` |
| `lamp.glb` | 660 | 8 KB | `lamp` |
| `laptop.glb` | 3 638 | 62 KB | `KEYS_L`, `KEYS_R`, `SOCKET_Lid`, `Lid`, `laptop` |
| `liana.glb` | 1 110 | 13 KB | `ANCHOR_top`, `GRIP`, `liana` |
| `stool.glb` | 574 | 6 KB | `SOCKET_Seat`, `stool` |

Los dioramas se simplifican al exportar (meshoptimizer, error 0,08–0,12 % del radio); `dioramas.json · tris` es la cifra antes de simplificar. Sobre la red, gzip/brotli reduce otro 20–25 %.
