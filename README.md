# David Palmero Jara

Portfolio estático, en español e inglés. La portada reúne Mara Vey, Tesela, la experiencia en SYLTEC y los enlaces de contacto y CV.

## Vista local

```powershell
python .claude/serve.py 5500
```

Abre [localhost:5500](http://localhost:5500/). Se necesita Python 3.10 o posterior. El servidor admite las rutas con y sin `.html`.

Para jugar dentro de la ficha en localhost, genera una copia local de Mara Vey en `tmp/mara-play/`. El dominio público incrusta el juego publicado, cuyo servidor permite marcos desde `davidpalmero.dev` y sus subdominios. `tmp/` queda fuera de `dist/`.

```powershell
New-Item -ItemType Directory -Force tmp | Out-Null
git clone https://github.com/davidpalmerojara/plataformgame.git tmp/mara-play-source
Push-Location tmp/mara-play-source
npm ci
npm run build -- --outDir ../mara-play
Pop-Location
```

El umbral de la selva, en la portada, usa el motor de esa misma revisión de Mara Vey. Para regenerarlo, usa una copia de consulta del juego en `.research/plataformgame` y las dependencias instaladas con el comando anterior. `node production/build-mara-demo.mjs` genera el paquete estático en `assets/mara-demo/`. El trazado está en `production/mara-demo-level.js`.

## Archivos

- `index.html`, `mara-vey.html`, `tesela.html` y `credits.html` contienen las páginas nuevas. Los textos de interfaz están en el HTML, con atributos `data-es` y `data-en`. La elección del idioma se comparte con las páginas anteriores.
- `portfolio.css` y `portfolio.js` contienen el diseño general, navegación, juego integrado y comparador. `cinema.css` define la portada y la escena del arco. Las páginas históricas usan `styles.css`, `script.js` y `legal.js`.
- `output/pdf/` contiene los dos CV públicos. El texto fuente está en `cv/content.js`.
- `production/blender/mara-vey-plates.blend` contiene la escena con los modelos del juego. `production/blender/tesela-image-plate.blend` contiene el relieve. `assets/plates/` contiene los renders que compone `plates.js`.
- `_headers` y `_redirects` mantienen encabezados y rutas públicas para un futuro despliegue en Netlify.

## Comprobaciones

```powershell
npm ci
npm run check
npm run lint
npm test
npm run build
```

`build` prepara `dist/` con los archivos públicos, sin fuentes de Blender, copias de consulta ni herramientas de desarrollo. La web no necesita Node en producción. `npm test` decodifica la muestra con el mismo WASM que usa el navegador y comprueba que rechaza un archivo truncado. El proyecto usa JavaScript nativo, así que `npm run check` comprueba su sintaxis y los enlaces locales.

Para repetir la revisión en Chrome instalado, sirve la web en el puerto 5501. `node production/browser-review.mjs` verifica el portfolio y guarda capturas en `tmp/review/`. `node production/review-cinema.mjs` verifica la transformación en escritorio y móvil emulado y guarda sus fotogramas en `tmp/review-plates/`. `node production/review-mara-demo.mjs` prueba la caída, los controles y la salida del Umbral.

## Render y muestra de Tesela

Abre los dos `.blend` en Blender 5.0. Para regenerar la escena de Mara, ejecuta `production/blender/build_mara_plate.py` con Blender y una copia de solo lectura de `plataformgame` en `.research/`. El script exporta la escena y el personaje para la web. El fotograma 46 muestra la pose inicial en el peldaño. El fotograma 90 aplica el lila y el melocotón y encuadra el ángulo final. Después ejecuta `python production/prepare_plate.py` y, desde Blender, `production/blender/build_tesela_plate.py`.

Desde la raíz del portfolio, `python production/export_plates.py` (Pillow, FontTools y Brotli) crea las imágenes web y la entrada para `node production/encode_demo.mjs`. El navegador carga el decodificador al pulsar «Ver en Tesela».

`node production/bundle-cinema.mjs --live` actualiza el paquete web de Three.js. El salto y las poses están en `production/mara-shot.js`. El recorrido por la terraza está en `production/mara-walk.js`.

Consulta [dirección artística](ART_DIRECTION.md) y [créditos](ASSET_CREDITS.md).
