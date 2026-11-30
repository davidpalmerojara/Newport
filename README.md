# David Palmero Jara

Portfolio estático, en español e inglés. La portada reúne Mara Vey, Tesela, la experiencia en SYLTEC y los enlaces de contacto y CV.

## Vista local

```sh
npm ci
npm run dev        # compila src/ en assets/app/ y sirve en http://localhost:5500 (sin caché)
```

Se necesita Node 20+ (solo para herramientas) y Python 3.10+ para el servidor local, que admite las rutas con y sin
`.html`. La portada es HTML estático: el JS de la aventura (`src/`) se compila con esbuild en `assets/app/` (nombres con
hash, salida idéntica desde cualquier ruta). `assets/app/` se versiona; tras una fusión, `npm run bundle`.

Para jugar dentro de la ficha de Mara Vey en localhost, genera una copia local del juego en `tmp/mara-play/` (ver el
repositorio `plataformgame`); el dominio público incrusta el juego publicado.

## Archivos

- `index.html`, `mara-vey.html`, `tesela.html` y `credits.html` contienen las páginas nuevas. Los textos de interfaz están en el HTML, con atributos `data-es` y `data-en`. La elección del idioma se comparte con las páginas anteriores.
- `portfolio.css` y `portfolio.js` contienen el diseño general, navegación, juego integrado y comparador. `cinema.css` define la portada y la escena del arco. Las páginas históricas usan `styles.css`, `script.js` y `legal.js`.
- `output/pdf/` contiene los dos CV públicos. El texto fuente está en `cv/content.js`.
- `production/blender/mara-vey-plates.blend` contiene la escena con los modelos del juego. `production/blender/tesela-image-plate.blend` contiene el relieve. `assets/plates/` contiene los renders que compone `plates.js`.
- `_headers` y `_redirects` mantienen encabezados y rutas públicas para un futuro despliegue en Netlify.

## Comprobaciones

```sh
npm run bundle     # src/ → assets/app/ y actualiza index.html
npm run check      # enlaces, anclajes, JSON-LD, bloque estático del comparador y que assets/app esté al día
npm run lint       # html-validate
npm test           # decodificador y manifiesto del comparador de Tesela (necesita python3 + Pillow)
npm run build      # bundle + dist/: páginas públicas y solo los assets que usan (sin src/, production/, cv/)
```

La arquitectura (director, tramos, escenas, adaptadores) está en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md); los
contratos entre agentes en [docs/AVENTURA.md](docs/AVENTURA.md); los modelos en [docs/ASSETS.md](docs/ASSETS.md); Mara en
[docs/MARA.md](docs/MARA.md); el comparador en [docs/TESELA.md](docs/TESELA.md).

## Render y muestra de Tesela

Abre los dos `.blend` en Blender 5.0. Para regenerar la escena de Mara, ejecuta `production/blender/build_mara_plate.py` con Blender y una copia de solo lectura de `plataformgame` en `.research/`. El script exporta la escena y el personaje para la web. El fotograma 46 muestra la pose inicial en el peldaño. El fotograma 90 aplica el lila y el melocotón y encuadra el ángulo final. Después ejecuta `python production/prepare_plate.py` y, desde Blender, `production/blender/build_tesela_plate.py`.

Desde la raíz del portfolio, `python production/export_plates.py` (Pillow, FontTools y Brotli) crea las imágenes web y la entrada para `node production/encode_demo.mjs`. El navegador carga el decodificador al pulsar «Ver en Tesela».

`npm run bundle` actualiza el paquete web (Three.js incluido, una sola copia). El salto y las poses están en `production/mara-shot.js`. El recorrido por la terraza está en `production/mara-walk.js`.

Consulta [dirección artística](ART_DIRECTION.md) y [créditos](ASSET_CREDITS.md).
