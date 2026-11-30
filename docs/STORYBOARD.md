# Storyboard · Una aventura a través de mis proyectos

Previs de la historia completa en 16 fotogramas. Son renders rápidos de Blender con los modelos reales (dioramas,
props y Mara del juego) y cajas grises donde aún no hay arte final (el nivel jugable lo pinta el motor del juego).
Sirven para acordar encuadre, luz y ritmo; no son el aspecto final de cada plano.

- Fotogramas: `assets/posters/storyboard/NN-*.webp` (960 × 540).
- Hoja de contactos: `assets/posters/storyboard/contact-sheet.webp`.
- Fuente: `production/blender/aventura/storyboard.py` (ver `ART_DIRECTION.md` §12).

Coordenadas y cámaras citadas: `assets/models/dioramas.json` (three.js, metros, +Y arriba, frente +Z). Estados: los de
la máquina narrativa de `docs/AVENTURA.md`.

| # | Fotograma | Estado / escena | Plano y cámara | Mara (acción del contrato) | Scroll / tiempo |
| --- | --- | --- | --- | --- | --- |
| 01 | **Mara en la escalera del templo** `01-escalera` | `hero.intro` · diorama del héroe | general 3/4 desde la derecha, 50 mm; isla en el 60 % derecho, titular a la izquierda (`cameras.desktop16x9`) | de pie en `MARA_stairs`, respira, mira alrededor (`idle`, `lookAround`) | reposo; es el cartel `hero-16x9` |
| 02 | **Salta y explora** `02-explorar` | `hero.explore` | cámara baja lateral, 45 mm, sigue el salto | `jumpDown` desde la escalera a `MARA_terrace`; luego `walkTo` por `LOOK_pillarL`, `LOOK_temple`, `LOOK_pillarR` | 0–0,6 pantallas |
| 03 | **Salto al vacío** `03-vacio` | `hero` → `caida` | contrapicado desde debajo de la isla: la quilla domina, Mara cae delante | `walkTo LEDGE_front` → salto → caída (pose de juego `air`) | 0,6–1,2 pantallas; la isla sube y se funde en niebla |
| 04 | **Aterriza al inicio del nivel** `04-aterrizaje` | `caida` → `nivel.listo` | plano lateral del juego (FOV 33°), luz de selva de día | `land` en el inicio real; el arco del juego enmarca | 1,2–2 pantallas; la luz pasa de dorada a selva |
| 05 | **Nivel jugable** `05-nivel` | `nivel.jugando` | cámara del juego; controles táctiles visibles en móvil | modo juego (`setLocomotion`) | sin scroll: manda el visitante; «Pausa», «Saltar el juego», «Seguir el portfolio» |
| 06 | **Meta: el tótem** `06-meta` | `nivel.ganado` / `nivel.saltado` | lateral, la cámara se abre 10 % | pose de victoria del juego | 1,2 s automáticos |
| 07 | **Baja por la liana** `07-liana` | `liana` | 22 mm desde fuera de la isla de Tesela, que entra desde abajo; la liana cuelga de la raíz de un islote flotante encima; atardecer | `grabLiana` + `descendLiana` sobre la curva de `liana.json` (de `LIANA_anchor` a `LIANA_land`) | 1,5 pantallas |
| 08 | **Llega a la isla de Tesela** `08-llegada` | `tesela.llegada` | general 3/4, 40 mm | `letGoLand` en `LIANA_land`, mira el arco (`glance PHOTO_target`) | 0,5 pantallas |
| 09 | **Fotografía el arco** `09-foto` | `tesela.foto` | sobre el hombro derecho, 35 mm | `walkTo MARA_photo`, `takeOutCamera`, `aimCamera PHOTO_target`, `shoot` (flash de 250 ms) | 1 pantalla; cartel `tesela-16x9` |
| 10 | **Entramos en el visor** `10-visor` | `visor` | dolly hasta `SOCKET_Eye`; la `SCREEN` de la cámara (la foto real, `cameras.photo3x2`) llena el encuadre | quieta apuntando | 1 pantalla |
| 11 | **La foto se vuelve teselas** `11-teselas` | `mosaico` | frontal; la foto se parte en bloques grandes y pequeños que se despegan | — | 1 pantalla |
| 12 | **Comparador Tesela / WebP** `12-comparador` | `comparador` | fundido a papel; componente HTML del comparador (agente Tesela) | — | se lee a su ritmo |
| 13 | **Las teselas vuelan a la pantalla** `13-pantalla` | `pantalla` | las teselas vuelan en arco hacia la `SCREEN` del portátil, ya en el taller | — | 1 pantalla |
| 14 | **Nos alejamos del portátil** `14-portatil` | `taller` | desde `cameras.screenCloseUp` retrocede sobre el hombro de Mara | sentada (`sitDown` ya hecho), `type` | 0,5 pantallas |
| 15 | **Mara trabajando** `15-trabajo` | `taller` | general 3/4, 45–50 mm; la experiencia profesional se lee en HTML al lado | `type`, de vez en cuando `think` y `glance` | 1 pantalla; cartel `workspace-16x9` |
| 16 | **Cierra y camina al arco** `16-contacto` | `taller.cerrar` → `cierre` | 40 mm desde detrás: Mara de espaldas bajo el arco, la luna en el vano | `closeLaptop` (Lid −0,35 → +π/2), `standUp`, `walkTo WALK_exit`; en la isla del cierre `walkTo MARA_under_arch` y gira hacia el visitante | 1,5 pantallas; cartel `closing-16x9` con Mara saludando |

## Ritmo

- **Respiraciones.** Tras cada acción grande (aterrizaje, foto, sentarse, cerrar) hay medio segundo sin cámara ni
  texto nuevo.
- **Una idea por pantalla.** El texto HTML de cada sección aparece cuando la acción de Mara ha terminado, no a la vez.
- **Volver atrás** reproduce el plano en reposo de la escena anterior; nunca repite la acción completa.
- **Movimiento reducido:** se ven los carteles de cada escena en su sitio (`hero`, `tesela`, `workspace`, `closing`) y
  el fotograma 12 es el comparador HTML de siempre.

## Pendiente para arte final

- El nivel (04–06) lo pinta el motor real; aquí son cajas grises con los modelos del juego.
- Las nubes de la caída (03) y la transición de luz dorada → selva se harán en tiempo real (niebla y color de fondo).
