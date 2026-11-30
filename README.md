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

- `index.html`: la portada (HTML indexable; textos con `data-es` / `data-en`). `mara-vey.html`, `tesela.html`,
  `credits.html` y `privacy.html` son las demás páginas; `paxl.html` y `picklet.html` son páginas antiguas con URL pública.
- `src/core/`: el director de la aventura (bucle único, tramos de scroll, estados, entrada, calidad, carga).
- `src/scenes/`: una escena por tramo (`hero`, `caida`, `nivel`, `liana`, `tesela-foto`, `visor`, `mosaico`,
  `comparador`, `pantalla`, `taller`, `cierre`) y `shared/` (dioramas, Mara, juego, escritorio, foto, teselas).
- `src/mara/` (personaje), `src/game/` (nivel jugable), `src/tesela/` (comparador): módulos de los otros agentes.
- `assets/app/`: el paquete compilado (`npm run bundle`). `assets/models/` y `assets/posters/`: dioramas, props y
  carteles de arte; `assets/game/`, `assets/mara/`, `assets/tesela-compare/`: datos de cada módulo.
- `portfolio.css`, `cinema.css`, `portfolio.js`: estilos y script comunes (idioma, menú). Las páginas antiguas usan
  `styles.css`, `script.js` y `legal.js`.
- `output/pdf/`: los dos CV públicos; su texto fuente está en `cv/content.js`.
- `production/`: herramientas (compilación, comprobaciones, Blender, Tesela). No se publica.
- `docs/`: arquitectura y contratos (`ARQUITECTURA.md`, `AVENTURA.md`, `ASSETS.md`, `MARA.md`, `TESELA.md`, `STORYBOARD.md`).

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

`npm run bundle` actualiza el paquete web (Three.js incluido, una sola copia). Mara (rig, acciones y beats con scrub) está en `src/mara/` ([docs/MARA.md](docs/MARA.md)); los dioramas, en `assets/models/`.

Consulta [dirección artística](ART_DIRECTION.md) y [créditos](ASSET_CREDITS.md).
