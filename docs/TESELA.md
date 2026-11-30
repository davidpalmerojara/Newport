# Tesela frente a WebP: comparador honesto

Propietario: agente Tesela (rama `am-tesela`). Contrato en `docs/AVENTURA.md`: todos los números salen de
`assets/tesela-compare/manifest.json`, generado con el códec real.

## Qué hay

| Ruta | Qué es |
| --- | --- |
| `production/tesela/sources.json` | Lista de fuentes sin pérdida (orden = orden en el comparador; la primera presente es la de por defecto). |
| `production/tesela/sources/` | Fuentes PNG que no están en `assets/` (`mara-foto.png`, `kodim23.png`). |
| `production/tesela/build-compare.mjs` | Codifica, busca las WebP, mide y escribe el manifiesto y los archivos (~1,5 min por imagen de 0,8 MP). |
| `production/tesela/webp_tool.py` | libwebp a través de Pillow: lee la fuente (rechaza lo que no sea PNG o WebP sin pérdida), barre las calidades, decodifica. |
| `production/tesela/static-fallback.mjs` | Escribe en `tesela.html` el bloque sin JavaScript (entre `<!-- tesela-compare:static -->`) con la imagen por defecto. |
| `production/tesela/build-component.mjs` | Empaqueta `src/tesela/*` y copia `tesela.css` y los `.wasm` a `assets/tesela-compare/`. `--check` falla si están desfasados. |
| `production/tesela/test-comparator.mjs` | Prueba de navegador (Playwright + Chrome + axe-core) con capturas. |
| `production/tesela/compare-test.html` | Página de prueba del componente (carga los fuentes de `src/`). |
| `src/tesela/comparator.js` | `mountComparator(el, { manifestUrl })`, sin dependencias. |
| `src/tesela/tesela-worker.js` | Worker clásico que ejecuta `tesela-dec.wasm` (decodificar) o `tesela.wasm` (codificar y medir). |
| `src/tesela/auto.js` | Monta cada `[data-tesela-compare="<manifiesto>"]` (lo usa `tesela.html`). |
| `tesela.css` | Estilos `.tc-*` del componente y de su sección en `tesela.html`. |
| `assets/tesela-compare/` | Lo que se publica: manifiesto, `.tsl`, `.webp`, barridos, runtime (`tesela-compare.js`, `tesela-worker.js`, `tesela.css`, `tesela-dec.wasm`, `tesela.wasm`). |

## Proceso

1. **Fuente sin pérdida.** PNG o WebP sin pérdida (VP8L). Un WebP con pérdida, un JPEG o una imagen con transparencia
   se rechazan. La fuente se convierte a RGBA (alfa 255) y su SHA-256 queda en el manifiesto.
2. **Tesela.** `Core.encode(rgba, w, h, calidad, esfuerzo 4, tune balanced)` con `production/tesela/tesela.wasm`, que debe
   ser idéntico a `tesela/web/tesela.wasm` en el commit registrado (el script lo comprueba con `git show`). Se guardan
   la versión del formato (byte 3), la croma, la tesela, el tiempo de codificación del build y el SHA-256 de la
   decodificación. Se exige que `tesela-dec.wasm` (el del navegador) decodifique exactamente los mismos píxeles.
3. **WebP.** libwebp (Pillow) con `quality = q`, `method = 6` y todo lo demás por defecto, **en todas las calidades de 0
   a 100**. Cada archivo se decodifica con libwebp y se mide. Nada se interpola. La calidad de WebP no es monótona ni en
   bytes ni en SSIMULACRA2 (en el relieve, q58 puntúa 68,7 y q59 59,7), así que se elige entre archivos medidos:
   - **Mismo tamaño**: la WebP de mayor calidad cuyo archivo no pesa más que el `.tsl`. El manifiesto guarda también
     la siguiente más pesada (`nextLarger`) y el comparador la cita, porque el salto puede ser grande.
   - **Misma calidad**: el archivo WebP más pequeño con SSIMULACRA2 mayor o igual que el de Tesela.
4. **Métricas.** `Core.metrics` (`tsl_metrics` de Tesela: SSIMULACRA2, PSNR RGB, PSNR-Y, SSIM-Y) contra la fuente sin
   pérdida, con dimensiones idénticas comprobadas. El barrido completo queda en `<id>/webp-sweep.json`.
5. **Manifiesto.** Bytes, SHA-256, parámetros, versiones (commit de Tesela, versión del crate, libwebp y Pillow),
   reglas, cifras del README citadas (comprobadas contra `README.md` y `README.es.md` del commit) y fecha.
6. **Respaldo.** `<id>/tesela-q82.decoded.webp`: WebP sin pérdida, píxel a píxel igual a la decodificación de Tesela.
   Solo se muestra si WebAssembly falla, y el componente lo dice. `<id>/original.webp` es la fuente sin pérdida, solo
   para descargar: nunca se compara su tamaño con el `.tsl`.

## Reglas de honestidad

- Ningún tamaño interpolado: cada cifra es un archivo que está en el repositorio y se puede descargar desde el comparador.
- Las métricas son las del código de Tesela, contra la fuente sin pérdida. El navegador decodifica la WebP con su propio
  decodificador; las métricas se midieron con la decodificación de libwebp.
- Siempre se dice que es una imagen (o pocas) y se citan los BD-rate del README de Tesela con enlace.
- El lado de Tesela nunca muestra la WebP: mientras no está decodificado hay un marcador «Decodificando…».
- El tiempo «decodificado en tu navegador» es `tsl_decode` medido en el worker. La primera vez el código WebAssembly
  aún no está optimizado del todo; «Decodificar otra vez» muestra el tiempo en caliente junto al primero.
- «Codifica tu imagen» compara con la WebP del navegador (`canvas.toBlob`), no con libwebp método 6, y lo dice.
- `npm test` vuelve a decodificar y medir todo; cualquier diferencia con el manifiesto falla.

## La foto de Mara (imagen por defecto)

`production/tesela/sources/mara-foto.png` (1500×1000, sRGB, sin pérdida) es el render de la cámara de Mara:

```sh
ARTE_SCRATCH=<carpeta temporal> /opt/bpy5/bin/python production/blender/aventura/build_tesela.py -- --photo
# deja <carpeta>/tesela-photo.png y regenera assets/posters/tesela-photo.webp (la foto de la historia)
```

El PNG se copia a `production/tesela/sources/mara-foto.png` (solo píxeles y el perfil sRGB; sin metadatos de Blender)
y se ejecuta `node production/tesela/build-compare.mjs mara-foto` (las demás imágenes se conservan del manifiesto).
El script de Blender también reescribe `assets/models/diorama-tesela.glb` y `dioramas.json`: no se tocan (`git checkout`).

**La foto de la historia y la del comparador son la misma imagen.** Cycles no da exactamente el mismo ruido en cada
render, así que `assets/posters/tesela-photo.webp` debe salir del mismo PNG que la fuente del comparador. `npm test` lo
comprueba: mismas dimensiones y la WebP de la historia contra la fuente sin pérdida con PSNR ≥ 34 dB y SSIMULACRA2 ≥ 70
(hoy 36,73 dB y 71,11; el cartel de un render anterior daba 52 en SSIMULACRA2 y falla). Si arte vuelve a renderizar,
hay que repetir los dos pasos con el mismo PNG.

El bloque sin JavaScript de `tesela.html` y el de `#comparador` en `index.html` (con `loading="lazy"`) los escribe
`static-fallback.mjs` desde la primera imagen del manifiesto.

## Componente

```js
import { mountComparator } from './src/tesela/comparator.js';
import './tesela.css'; // o <link rel="stylesheet" href="assets/tesela-compare/tesela.css">
const cmp = await mountComparator(el, {
  manifestUrl: 'assets/tesela-compare/manifest.json',
  // opcionales: image: 'relieve', mode: 'equalSize' | 'equalQuality', view: 'split' | 'toggle',
  // lazy: true (decodifica al acercarse, IntersectionObserver), workerUrl, onEvent(type, detail)
});
cmp.activate();          // empezar a decodificar ya
cmp.setMode('equalQuality'); cmp.setImage('kodim23'); cmp.setSplit(30); cmp.setZoom(4);
cmp.state;               // { image, mode, view, split, zoom, showing, tesela: 'waiting'|'loading'|'live'|'fallback'|'error' }
cmp.destroy();
```

Eventos DOM (burbujean): `tesela-compare:ready|mode|image|view|split|zoom|flip|redecode`.
El worker y los `.wasm` se resuelven respecto al manifiesto, así que el JS puede empaquetarse en cualquier sitio.
Sigue `<html lang>` (lo cambia `portfolio.js`) con un `MutationObserver`.

Entrada: divisoria con `role="slider"` (flechas ±2, Mayús ±10, Re Pág/Av Pág ±10, Inicio/Fin); arrastre con ratón o
dedo; clic o toque en la imagen coloca la divisoria. Zoom 1×–8× con botones, Ctrl/⌘ + rueda, pellizco o `+`/`-`/`0` con
la imagen enfocada; a partir de 2 píxeles de pantalla por píxel se pinta con `image-rendering: pixelated`. Ampliada, se
arrastra para mover, y la rueda sin Ctrl también amplía (sin ampliar, la rueda desplaza la página). Vista «Alternar»: un
toque cambia entre Tesela y WebP (útil en vertical); su botón está en la píldora de zoom de la imagen. Movimiento reducido: sin barrido inicial ni transiciones.

Disposición: criterio («Mismo tamaño»/«Misma calidad») e imagen en una fila (en móvil la imagen es un `<select>` con
nombres cortos, `short` en `sources.json`); la imagen no pasa de ~60svh en móvil (74vh en escritorio); debajo, el titular,
una tabla Tesela/WebP con peso, SSIMULACRA2 y PSNR, y un `<details>` «Detalles y método» cerrado con parámetros, SSIM-Y,
dimensiones, tiempo de decodificación, la regla, la explicación de cada métrica, cifras por conjunto del README y
descargas. El aviso «una sola imagen» con el rango de BD-rate y el enlace al README siempre está visible.

## Pruebas

- `npm test` (`production/verify-codec.mjs`): SHA-256 de los `.wasm`; para cada imagen, píxeles de la fuente,
  bytes y SHA-256 del `.tsl` y de las WebP, decodificación con `tesela-dec.wasm`, métricas re-medidas (tolerancia 1e-9),
  reglas de elección contra el barrido, respaldo idéntico a la decodificación, rechazo de `.tsl` truncados (0, 20, 23
  bytes, la mitad, todos menos uno), bloque estático de `tesela.html` y runtime al día. Necesita `python3` con Pillow.
- `node production/tesela/test-comparator.mjs` (capturas en `$TESELA_SHOTS`, por defecto `tmp/tesela-shots/`).
