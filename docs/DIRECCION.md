# Dirección · davidpalmero.dev como película de scroll

Documento de dirección creativa (rama `am-direccion`, desde `aventura-mara`, 30-11-2026). Sustituye en lo creativo a
`docs/STORYBOARD.md` y a las secciones 2, 7, 9 y 10 de `ART_DIRECTION.md`. La paleta de materiales, la escala y el
vocabulario del mundo de `ART_DIRECTION.md` siguen vigentes salvo donde este documento diga otra cosa. La arquitectura de
`docs/AVENTURA.md` se simplifica según el §6 y el §7.

**Listón:** una página de referencia, del nivel de las páginas de producto de Apple. Pocos planos y todos perfectos;
menos interacción libre y más composición. Si un plano no llega a ese nivel, se corta o se convierte en un fotograma
fijo bien compuesto. Un plano mediocre en movimiento resta más que una buena imagen quieta.

**Fuentes de verdad (no negociable):**
- Hechos profesionales: `cv/content.js`.
- Cifras de Tesela: `assets/tesela-compare/manifest.json`, y solo las que salen de ahí.
- Papel de David en Mara Vey y en Tesela: las frases de `mara-vey.html` y `tesela.html`, tal cual.
- Lo que este documento no ha podido confirmar va marcado **[VERIFICAR]** y no se publica hasta resolverlo.

---

## 1. Diagnóstico: por qué está en un 5/10

**Material revisado:**
- **V:** el vídeo `aventura-pulida.mp4` (1280×720, 99 s; carpeta de trabajo de la sesión). Las referencias `V m:ss` son
  sus tiempos.
- **C:** las capturas de la revisión anterior (`critique/*.png`) y su `CRITIQUE.md`.
- **Q:** los fallos de `docs/QA.md`.
- **SB:** los fotogramas del storyboard y los cuatro carteles de `assets/posters/`.

Algunas capturas C son anteriores al último pulido (el héroe ya tiene CV sólido, GitHub y la tarjeta «Este nivel se
juega»), pero el vídeo es del estado actual.

**La causa raíz:** se está usando 3D en tiempo real para algo que es una película. Cada plano lo coreografía, en el
navegador, una de once escenas con un director, un solo renderer copiado a tres superficies y un rig procedural. Lo que
se ve depende de la GPU del visitante, y en el nivel `low` (el de cualquier portátil modesto) el mundo pierde agua, luz y
fondos. El resultado no es determinista: no se puede dirigir cada fotograma. Los cuatro problemas de abajo salen de ahí,
y por eso se pasa a planos prerrenderizados.

### 1.1 Se ve pobre y sin pulir (5/10)

1. **Dos mundos visuales que no se hablan.**
   - El héroe es un diorama de juguete, limpio y mate, flotando sobre un negro plano (V 0:00).
   - Veinte segundos después aparece el nivel del juego: pictórico, saturado y con haces de luz (V 0:30).
   - Lo mejor que se ve en la página es el juego, no la historia. El visitante nota el cambio de calidad y lo lee como
     dos productos distintos.
2. **Mara no aguanta el primer plano.**
   - En el plano sobre el hombro del visor (V 1:18; C `e-y08100`), la cara del modelo del juego (14 k triángulos) se ve
     plana, la mano con la cámara mide unos 15 px y el contorno es grueso.
   - El pañuelo se ve como una cinta plana.
   - Un modelo de juego visto a distancia de cine delata el recurso.
3. **El héroe no está compuesto.**
   - Casi la mitad del 16:9 es `#101316` plano (V 0:00).
   - La isla se corta por abajo.
   - En la carga se asoma por debajo la franja del nivel con «El umbral de la selva» (V 0:00–0:03, borde inferior), así
     que el primer fotograma de la web tiene una costura.
4. **Cuatro marcos sin regla:**
   - a sangre (héroe y nivel, V 0:30);
   - caja oscura con titular al lado (cinema, V 1:15–1:21);
   - tarjeta redondeada sobre papel (comparador, V 1:24);
   - caja dentro de la sección de contacto (V 1:33).

   Ningún cambio de marco está motivado.
5. **Efectos de demo técnica.**
   - El mosaico es una rejilla uniforme dentro de una caja (V 1:21).
   - En la versión anterior, unas teselas cuadradas volaban sobre papel (C `e-y07400`).
   - Se lee como un efecto de Codepen, no como el mundo convertido en teselas esmaltadas.
6. **Roturas del render en vivo:**
   - estanque negro y liana sin ancla en `low` (C `d-y02440`, `d-y03200`);
   - salto visible del cartel a la escena en vivo a 1–2 s (C `1440-00-load` frente a `1440-01-hero-6s`);
   - medias opacidades durante los relevos (V 0:15: el fantasma de la isla sobre el nivel; V 1:18: el rectángulo del
     visor sobre el 3D).
7. **La interfaz se ve de borrador.**
   - Los chips de proyecto del héroe son texto de unos 12 px en cajas de borde fino (V 0:03).
   - La barra del juego está hecha de enlaces subrayados de 13 px (V 0:45).
   - «Copiar correo» va como texto gris suelto (V 1:33).

### 1.2 No se siente una aventura (5/10)

En 99 s de recorrido hay **ocho costuras**: momentos en que el visitante deja de estar en un sitio y vuelve a estar en
una página web.

| # | Momento | Prueba | Qué pasa |
| --- | --- | --- | --- |
| 1 | Héroe → caída | V 0:06–0:18 (C `sheet-f`) | La isla del héroe sube como bloque de página y el nivel entra por abajo como otro bloque. Durante 10 s la pantalla está partida en dos rectángulos con una línea horizontal. El contador «0/106» del juego aparece antes de que Mara aterrice. |
| 2 | El nivel | V 0:24–1:03 | El 40 % del vídeo es el nivel. La historia se detiene: no avanza hasta jugar o saltar. La tarjeta «Este nivel se juega» no aparece hasta V 0:42. |
| 3 | Nivel → liana | V 1:06 → 1:09 | Es un corte duro: de la selva de mediodía con el tótem pasamos a un cielo lila vacío con una cuerda. En un solo fotograma cambian el mundo, la escala, la cámara y la luz. |
| 4 | Ficha de Mara Vey | V 1:06 | El proyecto principal aparece como sección de web debajo del juego, con un titular cortado por el pliegue. No forma parte del plano. |
| 5 | Mosaico → Tesela | V 1:21 → 1:24 | La caja sube y entra una sección de papel; el titular «Tesela» queda cortado arriba. |
| 6 | Pantalla y taller | V 1:27–1:30 | En esta pasada no se lee el portátil. V 1:30 es una página de papel («Dónde empecé»), una franja oscura con «¿Hablamos?» cortado y una tercera isla asomando. |
| 7 | Taller → arco | V 1:33 → 1:36 | Dentro de la caja de contacto cambia la isla del taller por la del arco. El paseo de Mara no existe como plano. |
| 8 | Texto | V 1:15–1:21 | Los pies narran lo que ya se ve («Mara llega al arco esmaltado, saca la cámara y dispara»). El texto no une la historia con David. |

La idea (caer en un nivel real, la foto que se vuelve bloques, el saludo bajo la luna) es buena; el montaje no existe.
No hay ni un solo raccord de movimiento ni un plano que continúe al anterior.

### 1.3 Es lento o hace cosas raras (5/10)

- **Línea de tiempo frágil** (Q):
  - a mitad de página la historia vuelve al héroe (M1);
  - el tramo del héroe dura 25 px (n1);
  - al redimensionar se cambia de tramo (m6);
  - el anclaje de los enlaces profundos no se suelta (m5);
  - sin WebGL, «Ver con animación» enciende una aventura vacía con `TypeError` (M7).
- **Coste:**
  - En escritorio, la tarea larga mayor es de 10,1 s (compilación de shaders y primer render); en móvil con CPU 4× y
    Fast 3G, el héroe no está vivo hasta los 12,8 s (Q, «Cifras»).
  - Aunque esta máquina no tiene GPU y exagera, en un móvil medio la compilación de shaders y la carga de cuatro GLB se
    notan.
- **Aspecto variable:** la misma página se ve distinta según el nivel de calidad (estanque negro en `low`).
- **Relevos con doble imagen:** fundidos al 50 % entre escenas que no casan (V 0:15, V 1:18).
- **Scroll que no se entiende:**
  - unas 14 pantallas en total; el contacto empieza hacia la pantalla 10 (C, «Rangos medidos»);
  - el tramo más largo (`pantalla`, 280svh) estaba dedicado a algo que la propia página llamaba «efecto artístico».

### 1.4 El contenido no convence (5/10)

1. **El héroe da datos pero no un motivo.**
   - El nombre y el puesto se leen, y la línea «En SYLTEC desde 2025 · 42 Madrid · CFGS DAW» es correcta.
   - Falta una frase que diga qué hace David y por qué estos dos proyectos importan.
   - Los proyectos son chips de 12 px (V 0:03).
2. **El papel de David en sus proyectos está escondido.**
   - Va en un párrafo gris de 14 px debajo de todo.
   - Un recruiter que no lo lee se queda con la duda («¿lo programó él?»); uno que lo lee tarde puede sentirse engañado
     por el héroe.
   - La honestidad que ya tienen `mara-vey.html` y `tesela.html` tiene que estar arriba y dicha con seguridad.
3. **«React + TypeScript» sin prueba en la página.**
   - El texto de SYLTEC del CV habla de «frontend, sitios en Drupal y WordPress, apps con Flutter y backends con Django»;
     no dice que React se use allí.
   - La portada pone «React & TypeScript» como titular dentro del bloque de SYLTEC. **[VERIFICAR con David: ¿React/TS en
     SYLTEC o en proyectos propios?]** Hasta entonces, no se presenta como tecnología de SYLTEC.
4. **Experiencia descuidada.**
   - El h2 de unos 64 px pesa más que «SYLTEC».
   - La imagen fija del taller repite la escena en vivo (C `e-y09400`).
   - «Prácticas de febrero a junio de 2025…» aparece dos veces (viñeta y desplegable).
5. **Tesela:**
   - La portada dice «codificar es de 10 a 20 veces más lento». Esa cifra no está en el manifiesto, así que no puede ir.
   - La imagen por defecto es un render 3D de la propia web (favorece a un códec por bloques) y no se dice con claridad.
   - El pie explica el códec con frases que no aparecen en `tesela.html` ni en el manifiesto (predicción por bloques
     vecinos).
6. **El contacto no dice qué se busca.** «¿Hablamos?» sin una línea de disponibilidad o de tipo de puesto. **[VERIFICAR
   con David]**
7. **Demasiado largo para su público.** Un recruiter llega al contacto tras unas 10 pantallas sin saber cuánto falta.

---

## 2. Concepto

### 2.1 En una frase

**Una tarde de expedición con Mara por el trabajo de David:**
- salta dentro de un juego que él dirigió;
- fotografía una imagen que su formato comprime;
- se sienta donde él trabaja cada día;
- y, al anochecer, te abre la puerta para hablar.

### 2.2 Principios de dirección

1. **Una sola toma imaginaria.** El recorrido se monta como si la cámara no se cortara nunca. Cada cambio de lugar se
   esconde dentro de un movimiento:
   - una caída a través de las copas;
   - un paneo al cielo;
   - un empuje dentro de un visor;
   - una imagen que es la misma en dos sitios;
   - un travelling que cruza un puente.

   No hay fundidos ni cajas que suban.
2. **La imagen es el hilo.** La foto que Mara toma en el plano 6 es exactamente `mara-foto` del comparador, y es también
   la que hay en la pantalla del portátil en el plano 9. El visitante sigue un solo objeto a través de tres capítulos.
3. **Texto que habla de David, no de Mara.** Mara actúa y el HTML explica. Nunca se describe con palabras lo que la
   imagen ya enseña.
4. **El juego es un regalo, no un peaje.** Se ofrece, no se impone. Seguir bajando nunca exige jugar.
5. **La luz cuenta el tiempo:** tarde dorada → mediodía de selva (el juego) → atardecer melocotón y lila → papel (los
   datos) → hora azul → noche de luna con un farol.

### 2.3 Arco emocional

| Tramo | Emoción | Lo que siente el visitante |
| --- | --- | --- |
| Umbral (P01) | curiosidad | «esto está muy cuidado; ¿quién es este?» |
| Caída (P02–P03) | vértigo, sorpresa | «se ha tirado… y esto se puede jugar» |
| Copas y liana (P04–P05) | respiro, contemplación | «el juego es suyo y está publicado» |
| Foto → bloques → datos (P06–P08) | precisión, asombro | «lo mide en serio y con honestidad» |
| Taller (P09–P10) | oficio, confianza | «además trabaja en producción desde 2025» |
| Cierre (P11–P12) | intimidad, invitación | «quiero escribirle» |

### 2.4 Lo que un recruiter sabe…

- **…a los 10 s (sin hacer scroll):**
  - David Palmero es desarrollador web full stack;
  - trabaja en SYLTEC desde 2025 en aplicaciones web y móviles en producción;
  - se formó en 42 Madrid y en el CFGS DAW;
  - el CV está a un clic, en un botón principal;
  - tiene dos proyectos propios: un juego jugable y un formato de imagen;
  - la web demuestra cuidado por el detalle desde el primer fotograma.
- **…a los 60 s (hacia P07):**
  - Mara Vey es un juego web publicado, y un tramo se puede jugar aquí;
  - David marcó la dirección, eligió entre propuestas y probó el juego; los agentes de Claude Code escribieron el
    código;
  - Tesela es un formato de imagen en Rust y WebAssembly, con un comparador honesto contra WebP;
  - fuera del trabajo hace proyectos propios dirigiendo agentes de IA.
- **…al final del scroll:**
  - el detalle de SYLTEC: prácticas, contrato formativo e indefinido; portales turísticos e institucionales; Drupal,
    WordPress, Flutter y Django; del análisis al despliegue y el mantenimiento;
  - su stack;
  - su formación e idiomas;
  - cómo contactarle (correo, CV, LinkedIn y GitHub), todo en HTML real.

---

## 3. Lista de planos

### 3.1 Convenciones

**Objetivos y sensor.** Las focales son de sensor de 36 mm (cámara de Blender con `sensor_fit = HORIZONTAL`, 36 mm).

**Dos encuadres por plano.**
- Escritorio: 16:9, máster de 1600×900.
- Móvil: 9:16, máster de 720×1280.
- El móvil tiene **cámara propia**, no un recorte: es la misma acción, con la cámara más lejos o más alta.

**Escala de tiempo.** Los planos se animan a 24 fps de «tiempo de película». El scroll mapea ese tiempo a posición.
- Escritorio: entre 5 y 10 px de scroll por fotograma.
- Móvil: la mitad de fotogramas (uno de cada dos).

**Medidas de scroll.** `vh` = altura de la ventana. El plano queda **anclado** (`position: sticky`) durante su tramo.

**Origen de cada plano:**
- **PR:** prerrenderizado en Blender Cycles (CPU).
- **MJ:** capturado del motor real del juego, fotograma a fotograma, sin tiempo real.
- **VIVO:** en el navegador.

**Zona de texto.** Cada plano reserva un hueco de valor uniforme para el HTML: cielo o sombra, nunca la acción. El texto
**nunca** lleva velo de CSS: el hueco lo crea el render.

**Raccord.** El último fotograma de un plano y el primero del siguiente comparten cámara, luz y posición de Mara, o
esconden el cambio dentro de un borrado físico (hojas o cielo). Esto se comprueba fotograma a fotograma en QA (§7).

### 3.2 Resumen

| Plano | Nombre | Capítulo | Origen | Scroll | Fotogramas esc. / móvil |
| --- | --- | --- | --- | --- | --- |
| P01 | El umbral | Inicio | PR (+ bucle) | 75vh | 48 + 84 / 24 + 42 |
| P02 | El vacío | 01 · Mara Vey | PR | 70vh | 72 / 36 |
| P03 | El umbral de la selva | 01 · Mara Vey | MJ + VIVO opcional | 70vh | 12 (borrado alfa) + 36 / 12 + 18 |
| P04 | Hacia las copas | 01 · Mara Vey | MJ | 75vh | 48 / 24 |
| P05 | La liana | 02 · Tesela | PR | 90vh | 108 / 54 |
| P06 | La foto | 02 · Tesela | PR | 95vh | 120 / 60 |
| P07 | Del arco a los bloques | 02 · Tesela | PR | 85vh | 96 / 48 |
| P08 | Tesela frente a WebP | 02 · Tesela | VIVO (HTML) | flujo, unos 90vh | — |
| P09 | La pantalla | 03 · Experiencia | PR | 80vh | 96 / 48 |
| P10 | El taller | 03 · Experiencia | PR (bucle) | flujo, unos 100vh | 48 / 24 |
| P11 | Cerrar y cruzar | 04 · Contacto | PR | 80vh | 120 / 60 |
| P12 | ¿Hablamos? | 04 · Contacto | PR (+ bucle) | 60vh + reposo | 60 + 48 / 30 + 24 |

**Totales:**
- Unos 970vh, es decir, unas 9,7 pantallas. El contacto empieza hacia la pantalla 9,1. Hoy son unas 14 y el contacto
  está en la 10. Lo que más cambia no es la longitud sino la densidad: hoy hay tramos de 280–340svh casi quietos; aquí
  cada pantalla tiene una acción. Además, el CV está en la cabecera en todo momento y el riel lleva a cualquier
  capítulo.
- Cycles: 912 fotogramas de escritorio y 462 de móvil.
- Motor del juego: 96 de escritorio y 54 de móvil.
- Película total: unos 38 s de Cycles más 4 s del motor.

**Ritmo.** El recorrido completo a un ritmo de lectura normal dura entre 60 y 90 s, sin contar el juego.

### 3.3 Planos

#### P01 · El umbral (héroe → salto)

- **Propósito:** presentar a David (HTML) y a Mara (imagen) en el mismo fotograma, y prometer movimiento.
- **Encuadre y objetivo:** plano general 3/4 desde la derecha, **50 mm**, cámara a 18° en picado, horizonte recto.
  - Escritorio: la isla ocupa el 58 % derecho; el tercio izquierdo es cielo oscuro con el halo ámbar detrás del arco.
  - Móvil: 40 mm, isla en el 48 % inferior y cielo arriba para el texto.
  - Islas lejanas del `hero-backdrop` en profundidad (niebla por el pase de bruma).
  - Mara, con luz de recorte, debe medir al menos 9 % de la altura del cuadro (hoy queda en sombra dentro del arco: se
    adelanta al tercer peldaño, fuera de la sombra del arco).
- **Movimiento de cámara:**
  - En reposo, fija.
  - Con el scroll, dolly-in del 6 % y un ligero paneo a la derecha que acompaña a Mara.
  - En el salto, la cámara empieza a bajar en pedestal y a inclinarse (tilt-down 12°). Ese movimiento continúa sin corte
    en P02.
- **Mara:**
  - Bucle de reposo de 2 s: respira, cambia el peso y mira hacia el borde.
  - Acción de 3,5 s:
    - 0,0–0,4: gira la cabeza hacia el borde delantero.
    - 0,4–1,6: baja cuatro peldaños, pie izquierdo primero, con la mano rozando el muro.
    - 1,6–2,2: dos zancadas hasta `LEDGE_front`.
    - 2,2–2,6: anticipación (se agacha y lleva los brazos atrás).
    - 2,6–3,5: salto; los brazos suben, el pañuelo queda atrás y sale de cuadro por abajo a la derecha.
- **Luz:** tarde dorada, hacia las 17:30.
  - Sol bajo `#ffd3a1` desde arriba a la izquierda y por delante (40° de elevación).
  - Contraluz ámbar `#ffb877`.
  - Relleno de cielo `#8fb6e8` a un tercio.
  - Cielo `#0d1215` → `#1d2529` con halo `#5a3f26`.
- **Transición de entrada:** el primer fotograma **es** el cartel LCP (mismo archivo), así que no hay relevo.
- **Transición de salida:** P01 y P02 son la misma toma de Blender partida en dos paquetes; el corte es invisible.
- **Texto (HTML):** el bloque del héroe completo (ver §4.2).
  - Escritorio: columna izquierda de 40 %, alineada a la base óptica de la isla.
  - Móvil: arriba (puesto, nombre y prueba), con los botones en una franja fija inferior de 76 px y fondo opaco del
    color del cielo. Nunca sobre la isla.
  - El bloque sale (opacidad y 16 px hacia arriba) entre el 15 y el 35 % de la acción. La cabecera, con el CV, se queda.
- **Scroll:** 10vh de reposo y 65vh de acción.
- **Origen y fotogramas:** PR. Bucle de 48 y acción de 84 (móvil: 24 y 42).

#### P02 · El vacío (la caída)

- **Propósito:** el vértigo. Es el momento que el visitante contará.
- **Encuadre y objetivo:** **28 mm**. La cámara pasa por debajo de la isla y queda en contrapicado: la quilla de roca
  domina la mitad superior y Mara cae delante, centrada al 40 % de la altura.
  - Móvil: igual, con Mara al 45 %.
- **Movimiento de cámara:** la cámara cae con Mara (caída acompañada) y rota 20° sobre su eje vertical.
  - Atraviesa tres capas de nubes (tarjetas con alfa y bruma por pase de profundidad, sin volumen: §6.4).
  - En los 8 últimos fotogramas entra en las copas de la selva: las hojas cruzan el cuadro hasta llenarlo.
- **Mara:**
  - 0,0–0,5: ápice del salto; gira hacia abajo y hacia delante.
  - 0,5–2,2: postura `air` del juego (brazos arriba, piernas flexionadas); el pañuelo flamea.
  - 2,2–3,0: recoge las piernas para aterrizar y desaparece entre las hojas.
- **Luz:** del dorado a la selva. La temperatura del sol pasa de `#ffd3a1` a `#ffe0a8`; la niebla, de `#172025` a
  `#7fc6a6`. Al cruzar las nubes, un destello suave de sol (Glare, *Fog Glow*).
- **Transición de entrada:** continuación de P01.
- **Transición de salida:** borrado de hojas. Las hojas que llenan el último fotograma salen de cuadro en P03 como una
  capa alfa sobre el fotograma del juego. Es el único sitio donde se unen el render de Cycles y el del motor, y queda
  escondido detrás de un objeto físico.
- **Texto:** ninguno. En el riel de capítulos se enciende «01 · Mara Vey».
- **Scroll:** 70vh.
- **Origen y fotogramas:** PR, 72 (móvil 36).

#### P03 · El umbral de la selva (el nivel, opcional)

- **Propósito:** demostrar que el juego es real y ofrecerlo **sin bloquear**.
- **Encuadre y objetivo:** la cámara del juego tal cual (FOV vertical 33°), en el inicio del nivel, bajo el arco.
  - Móvil: la cámara vertical que ya tiene el juego, con Mara de al menos 70 px de alto.
- **Movimiento:**
  - Borrado de hojas: 12 fotogramas PR con alfa sobre el fotograma del motor.
  - Aterrizaje capturado del motor: `game.start({ fromDrop: true })`, 36 fotogramas MJ.
  - Después, reposo sobre el fotograma inicial del nivel.
- **Mara:** aterriza en el inicio real del nivel, primero con un pie, se incorpora y mira a la derecha (la flecha tallada
  de «por aquí»).
- **Luz:** la del juego, sin tocar.
- **La tarjeta** aparece cuando Mara se incorpora.
  - Escritorio: centrada a la izquierda, sobre la sombra del arco.
  - Móvil: abajo, sobre el suelo del nivel, con fondo opaco.
  - Tiene dos botones del mismo tamaño: **«Jugar»** y **«Seguir bajando ↓»**.
- **Si se pulsa «Jugar»:**
  - Se monta el juego VIVO en un lienzo con el mismo encuadre, encima del fotograma fijo; el relevo no se ve porque el
    fotograma fijo **es** una captura de ese mismo estado.
  - El foco pasa al lienzo.
  - Las flechas y el Espacio son del juego **solo mientras el lienzo tiene el foco**.
- **El juego nunca bloquea el scroll:**
  - La rueda, el arrastre táctil fuera de los botones y la barra de desplazamiento siguen moviendo la página.
  - Si el lienzo sale de la vista, el juego se pausa solo y la historia sigue.
- **Barra del juego:** «Pausa» · «Reiniciar» · «Salir del juego», como botones de verdad de al menos 44 px. La meta está
  siempre visible: «Llega al tótem del sol · 126 m».
- **Al ganar:**
  - Panel «Has llegado al tótem».
  - Enlace principal «Juega el primer mundo completo ↗» a `https://mara.davidpalmero.dev/`.
  - Enlace secundario «Seguir el portfolio ↓».
- **Al salir:** el juego se desmonta y la página sigue en P04.
- **Transición de salida:** el juego en vivo, al ganar o al salir, inclina la cámara hacia el cielo (1,2 s) y la página
  salta al final de P04. Sin jugar, el scroll lleva directamente a P04, que empieza en este mismo fotograma.
- **Texto:** la tarjeta (§4.3).
- **Scroll:** 70vh anclados (55vh de lectura y 15vh de margen).
- **Origen y fotogramas:**
  - PR: 12 de borrado alfa.
  - MJ: 36 de aterrizaje y 1 fotograma fijo (móvil 12 y 18).
  - VIVO: el juego, que solo se carga al pulsar «Jugar» o, en conexiones rápidas, cuando el visitante está a una pantalla
    de distancia, sin inicializarse.

#### P04 · Hacia las copas (el proyecto Mara Vey)

- **Propósito:** dar a Mara Vey su ficha **dentro del plano**, sobre un cielo limpio, y esconder el paso de la selva al
  atardecer.
- **Encuadre y objetivo:** la cámara del juego.
- **Movimiento de cámara:** se inclina 70° hacia arriba (tilt-up), atraviesa la copa de los árboles y termina en cielo
  abierto: el degradado del juego con dos ramas en el borde superior.
- **Mara:** se queda en reposo y sale de cuadro por abajo al inclinarse la cámara.
- **Luz:** mediodía de selva.
- **Transición de entrada:** desde el fotograma de reposo de P03.
- **Transición de salida:** raccord de cielo. El primer fotograma de P05 es el mismo cielo (igualado en composición), y
  en P05 la luz vira hacia el atardecer mientras la cámara vuelve a bajar. Es el clásico paneo al cielo que esconde un
  cambio de lugar.
- **Texto:** la ficha de Mara Vey (§4.4) entra al 60 % del movimiento, sobre el cielo.
  - Escritorio: columna izquierda.
  - Móvil: mitad superior.
  - Texto en tinta `#15191c`, porque el cielo del juego es claro: es el único capítulo de texto oscuro sobre imagen.
  - Hay un reposo de 30vh para leerla.
- **Scroll:** 45vh de movimiento y 30vh de lectura.
- **Origen y fotogramas:** MJ, 48 (móvil 24), capturados con paso fijo (§7, juego).

#### P05 · La liana (llegada a Tesela)

- **Propósito:** el viaje. Une los dos proyectos con un movimiento continuo y bonito.
- **Encuadre y objetivo:** **28 mm**.
  - Empieza mirando al cielo: la cara inferior de un islote flotante con raíces, del que cuelga la liana. El ancla se ve,
    y eso arregla el «palo en el cielo».
  - Móvil: la liana sigue el eje vertical del cuadro, que es su encuadre natural.
- **Movimiento de cámara:** inclinación hacia abajo (tilt-down) que sigue a Mara. Un pedestal descendente hace que la
  isla de Tesela suba desde abajo hasta quedar en el 45 % inferior.
- **Mara:**
  - 0,0–0,8: ya colgada; cruza la pierna en la cuerda.
  - 0,8–3,6: baja en tres tramos, con una pausa de mano sobre mano entre ellos; el pañuelo ondea.
  - 3,6–4,5: se suelta a un metro del suelo y aterriza primero con un pie (`letGoLand`); levanta la vista hacia el arco
    esmaltado.
- **Luz:** atardecer, hacia las 19:00.
  - Sol bajo `#ffc58a` desde la izquierda; relleno lila `#c9a8ff`; contraluz melocotón `#ffb08a`.
  - Cielo `#2a2547` → `#e59c78`, horizonte `#a8789a`.
  - Agua del estanque con reflejo real (Cycles lo da sin coste extra de producción).
- **Transición de entrada:** raccord de cielo desde P04.
- **Transición de salida:** continuo con P06 (misma toma de Blender).
- **Texto:** en el riel se enciende «02 · Tesela». Sin más texto: es un plano para mirar.
- **Scroll:** 90vh.
- **Origen y fotogramas:** PR, 108 (móvil 54).

#### P06 · La foto

- **Propósito:** el gesto que conecta la aventura con Tesela. Tiene que leerse claramente a 1440 px y a 390 px.
- **Encuadre y objetivo:** la cámara baja en grúa y gira en arco 50° a la derecha, desde el general 3/4 de P05 hasta un
  **sobre el hombro derecho a 35 mm**.
  - La cámara fotográfica de Mara (versión de alta del prop) ocupa al menos el 6 % del ancho del cuadro.
  - La cara de Mara no se ve: la vemos de espaldas o de perfil perdido (ver la regla de primer plano en §5.5).
  - Móvil: el mismo arco con la cámara más alta; Mara en el tercio inferior y el arco en el tercio medio.
- **Mara:**
  - 0,0–1,6: tres pasos hasta `MARA_photo`, al borde del estanque.
  - 1,6–2,4: saca la cámara de la bolsa de la cadera.
  - 2,4–3,2: la sube al ojo.
  - 3,2–3,8: respira y se asienta.
  - 3,8–4,0: dispara; el dedo baja y la cámara da un pequeño golpe.
  - 4,0–5,0: la baja hasta el pecho y mira la pantalla trasera, que ya muestra la foto.
- **Flash:** dos fotogramas a +0,5 EV de relleno frío. No es un destello blanco y no supera una variación por segundo
  (WCAG 2.3.1).
- **Luz:** el mismo atardecer, cinco minutos después (sol más bajo y más cálido).
- **Transición de entrada:** continuo desde P05.
- **Transición de salida:** continuo hacia P07 (el empuje empieza desde este encuadre).
- **Texto:** ninguno durante la acción. Al disparar, el riel marca el capítulo.
- **Scroll:** 95vh.
- **Origen y fotogramas:** PR, 120 (móvil 60).

#### P07 · Del arco a los bloques

- **Propósito:** convertir la foto en el tema de Tesela y dejarla, píxel a píxel, donde empieza el comparador.
- **Encuadre y objetivo:** empuje (dolly-in) sobre el hombro hasta la pantalla de la cámara.
  - Pasa por el marco del visor (`viewfinder-frame.svg`, reconstruido en 3D como serigrafía en el cuerpo de la cámara)
    y sigue hasta que la foto llena el cuadro.
  - Termina en un plano frontal ortogonal de la foto a sangre, con el encaje *cover* de 3:2 a 16:9.
  - Móvil: la foto llena el ancho y arriba y abajo queda el esmalte (teselas sin imagen).
- **Movimiento de cámara y efecto:**
  - 0,0–1,5: empuje.
  - 1,5–2,0: la foto, quieta y a sangre.
  - 2,0–3,5: la foto se parte en teselas de cerámica 3D con la imagen proyectada, bloques grandes en las zonas tranquilas
    y pequeños en el detalle; se levantan entre 2 y 12 cm, giran hasta 15° y la luz del atardecer barre sus biseles
    esmaltados.
  - 3,5–4,0: vuelven a su sitio y las juntas se cierran.
  - **El último fotograma es la foto plana, idéntica a `assets/tesela-compare/mara-foto`** (misma fuente, mismo
    encuadre).
- **El reparto de bloques:** si Tesela puede exportar el particionado real del codificador para esta imagen, se usa
  (tarea de Tesela, §7). Si no, es una ilustración y lo dice el texto.
- **Mara:** fuera de cuadro desde el 1,0 s.
- **Luz:** atardecer sobre las teselas: clave desde la izquierda y reflejo lila en el esmalte.
- **Transición de entrada:** continuo desde P06.
- **Transición de salida:** raccord exacto con P08. El comparador arranca con su imagen ocupando la ventana (*cover*) y
  encoge con FLIP hasta su tarjeta mientras el fondo de papel entra desde los bordes. Se mueve el componente vivo, no el
  vídeo.
- **Texto:** h2 «Tesela» y una línea.
  - Escritorio: columna izquierda, sobre la zona de cielo del cuadro durante el empuje.
  - Móvil: arriba.
  - El aviso «Ilustración…» va en 13 px junto a las teselas, solo si procede.
- **Scroll:** 85vh.
- **Origen y fotogramas:** PR, 96 (móvil 48).

#### P08 · Tesela frente a WebP (el comparador)

- **Propósito:** la prueba. Es el único momento de la página que se lee a su ritmo.
- **Encuadre:** el componente HTML de `src/tesela/comparator.js` sobre papel `#f1ede4`.
  - Escritorio: columna izquierda con el texto y el componente en el 60 % derecho.
  - Móvil: apilado, con la imagen a 60svh como máximo.
- **Movimiento:**
  - Entrada: FLIP de la imagen desde *cover* a la tarjeta (30vh ligados al scroll).
  - Salida: FLIP inverso de la tarjeta a *cover* (20vh) para dar paso a P09.
- **Texto:** §4.5. Las cifras las genera el componente desde el manifiesto; nunca se escriben a mano.
- **Scroll:** flujo normal del documento, sin anclar (unos 90vh).
- **Origen:** VIVO.

#### P09 · La pantalla (la foto es la pantalla del portátil)

- **Propósito:** pasar de los proyectos propios al trabajo profesional con el raccord más limpio de la página: la misma
  imagen.
- **Encuadre y objetivo:**
  - Empieza con la foto a sangre, que es la pantalla del portátil: emisiva, con una rejilla de píxeles sutil al 3 % y
    el reflejo de la lámpara.
  - Retrocede (dolly-out) hasta un **sobre el hombro a 50 mm**: se ven las manos tecleando, el marco de la pantalla y la
    taza (fuera del eje de la pantalla).
  - Sigue en arco hasta un **general 3/4 a 45 mm** del taller.
  - Móvil: el mismo retroceso con la cámara más alta; la isla termina en el 50 % inferior.
- **Mara:**
  - Teclea durante todo el plano (ciclo de 1 s).
  - 2,6–3,2: mira el cuaderno de la mesa y vuelve al teclado.
- **Luz:** hora azul, hacia las 20:30.
  - Cielo `#0f1526` → `#33466b`.
  - Lámpara de mesa y farol `#ffc07a` como luces prácticas.
  - Relleno de luna `#9db4ff`.
  - La pantalla ilumina la cara de Mara desde delante (no se ve, pero sí la luz en el pelo y el hombro).
- **Transición de entrada:** raccord con la salida de P08 (la imagen a *cover*).
- **Transición de salida:** el último fotograma es el primero del bucle de P10.
- **Texto:** ninguno hasta el final, cuando entra el h2 de Experiencia.
- **Scroll:** 80vh.
- **Origen y fotogramas:** PR, 96 (móvil 48).

#### P10 · El taller (Experiencia)

- **Propósito:** que la información profesional se lea con calma junto a una imagen viva y no repetida.
- **Encuadre:** el general 3/4 de P09, a 45 mm, fijo.
  - Escritorio: isla en el 55 % derecho, anclada (sticky) mientras el HTML de experiencia avanza a la izquierda.
  - Móvil: banda superior de 42svh, anclada, con el texto debajo sobre fondo `#0f1526`.
- **Mara:** bucle de 2 s: teclea, la luz de la lámpara respira un 3 % y hay dos luciérnagas.
- **Texto:** §4.6.
- **Scroll:** flujo, unos 100vh.
- **Origen y fotogramas:** PR, bucle de 48 (móvil 24). Se desactiva con movimiento reducido.

#### P11 · Cerrar y cruzar

- **Propósito:** el final del día y el paso hacia el visitante.
- **Encuadre y objetivo:** **45 mm**, travelling lateral a la derecha a distancia constante de Mara.
  - Entre las dos islas se ve el vacío, con profundidad y niebla.
  - Al final, el arco de la isla del cierre entra por la derecha con la luna saliendo detrás.
  - Móvil: travelling vertical en diagonal; la cámara sube y sigue a Mara por el tablón.
- **Mara:**
  - 0,0–0,7: cierra la tapa. La luz de la pantalla se apaga en su cara: es el «fin de la jornada».
  - 0,7–1,6: se levanta y aparta el taburete.
  - 1,6–4,2: camina hasta el borde y cruza un tablón entre islas; mira una vez abajo, al vacío, a los 2,8 s.
  - 4,2–5,0: llega bajo el arco.
- **Luz:** noche. Luna `#b8c8ff` detrás del arco, farol `#ffb867`, cielo `#070b16` → `#1f2b48`.
- **Transición de entrada:** continuo desde el bucle de P10: el bucle termina en el fotograma 0 de P11.
- **Transición de salida:** continuo con P12 (misma toma).
- **Texto:** ninguno. El riel enciende «04 · Contacto».
- **Scroll:** 80vh.
- **Origen y fotogramas:** PR, 120 (móvil 60).

#### P12 · ¿Hablamos?

- **Propósito:** la invitación. Es el último fotograma y el que se queda en la memoria.
- **Encuadre y objetivo:** **40 mm**, frontal a 3/4. Mara bajo el arco con la luna en el vano y el farol a su izquierda.
  - Es un plano medio-general: la cara es pequeña y la expresión la cuenta el cuerpo.
  - Móvil: arco y Mara en el 50 % inferior; el texto arriba, sobre el cielo.
- **Movimiento de cámara:** la cámara se asienta con un dolly-in del 4 % que termina en reposo.
- **Mara:**
  - 0,0–0,8: se gira hacia la cámara.
  - 0,8–1,8: saluda una vez, con la mano alta y la muñeca suelta.
  - 1,8–2,5: baja la mano y se queda mirando al visitante.
  - Bucle de 2 s: respiración, pañuelo, luciérnagas y el parpadeo del farol al 4 %.
- **Luz:** la de P11, con el farol un 15 % más intenso al saludar (la luz humana).
- **Texto:** el bloque de contacto (§4.7).
  - Escritorio: columna izquierda.
  - Móvil: arriba.
  - El subrayado del correo se dibuja (0,4 s) cuando termina el saludo.
- **Scroll:** 60vh y después reposo hasta el pie.
- **Origen y fotogramas:** PR, 60 de acción y bucle de 48 (móvil 30 y 24).

### 3.4 Lo que desaparece

Se eliminan o dejan de ser tiempo real, porque no aportan o porque los sustituye un raccord:
- la secuencia de teselas volando hacia el portátil;
- el visor como tramo propio (queda dentro de P07);
- el mosaico 2D en rejilla uniforme;
- la caja de la cinema;
- la imagen fija repetida del taller;
- el cambio de isla dentro de la caja de contacto;
- las escenas en tiempo real `hero`, `caida`, `liana`, `tesela-foto`, `visor`, `mosaico`, `pantalla`, `taller` y
  `cierre`.

---

## 4. Contenido

### 4.1 Arquitectura de información (recruiter primero)

**Por encima del pliegue (1440×900 y 390×844), sin JS y sin animación:**
1. **Cabecera:**
   - marca «David Palmero»;
   - capítulos (Mara Vey, Tesela, Experiencia, Contacto);
   - ES/EN;
   - botón «CV».
   - En móvil solo quedan la marca, el CV y el menú; ES/EN y los capítulos pasan al menú.
2. **Puesto** en línea de 20–22 px: «Desarrollador web full stack · React + TypeScript».
3. **Nombre**, h1.
4. **Frase de valor** de 2 líneas con la prueba dentro (SYLTEC desde 2025, producción, 42 Madrid, CFGS DAW).
5. **Línea de proyectos** que dice qué son y que se pueden ver aquí.
6. **Acciones:** «Descargar CV» (principal, ámbar sólido), «Escribirme», GitHub y LinkedIn.
7. **Dos fichas de proyecto** (Mara Vey y Tesela), que son enlaces a sus capítulos.
8. **Atajo:** «Ver sin animación».

**Orden del documento** (el mismo con y sin animación):

| # | Sección | Contenido |
| --- | --- | --- |
| 1 | `#inicio` | héroe |
| 2 | `#mara-vey` | P03 juego y P04 ficha |
| 3 | `#tesela` | P07 y P08 comparador |
| 4 | `#experiencia` | P10 |
| 5 | `#contacto` | P12 |
| 6 | pie | créditos, privacidad y «Volver arriba» |

**El CV y el contacto siempre están a mano:**
- el botón «CV» de la cabecera está en todos los planos;
- «Contacto» está en el riel de capítulos y en el menú;
- el enlace de salto lleva a `#main`.

**SEO:**
- `title`: «David Palmero · Desarrollador web full stack (React + TypeScript)».
- `description` y JSON-LD `Person` sin cambios de hechos.
- `og:image`: un fotograma de P12 o P01 a 1200×630.
- Todo el texto es HTML indexable; los lienzos de película son `aria-hidden`.

### 4.2 Héroe (P01)

| Elemento | ES | EN |
| --- | --- | --- |
| Puesto | Desarrollador web full stack · React + TypeScript | Full stack web developer · React + TypeScript |
| h1 | David Palmero | David Palmero |
| Valor | Trabajo en SYLTEC, en Valladolid, en aplicaciones web y móviles que ya están en producción. Empecé a programar en 42 Madrid y me formé en el CFGS de Desarrollo de Aplicaciones Web. | I work at SYLTEC in Valladolid on web and mobile applications that are already in production. I started programming at 42 Madrid and trained in Web Application Development (CFGS DAW). |
| Proyectos | Fuera del trabajo hago proyectos propios dirigiendo agentes de IA. Dos están aquí: un juego que puedes jugar y un formato de imagen que puedes comparar. | Outside work I build my own projects by directing AI coding agents. Two of them are here: a game you can play and an image format you can compare. |
| Acción principal | Descargar CV | Download CV |
| Secundarias | Escribirme · GitHub · LinkedIn | Email me · GitHub · LinkedIn |
| Ficha 1 | **Mara Vey** — juego web publicado · se juega aquí | **Mara Vey** — published web game · playable here |
| Ficha 2 | **Tesela** — formato de imagen · Rust + WebAssembly | **Tesela** — image format · Rust + WebAssembly |
| Pie | Laguna de Duero, Valladolid · Ver sin animación | Laguna de Duero, Valladolid · View without animation |

**Fuentes:**
- `cv/content.js`: `profile`, `role`, `experience`, `education` y `projects[].meta`.
- «React + TypeScript» sale del `tagline` del CV («Hago frontend con React y TypeScript»). Se mantiene en el puesto
  porque describe su especialidad, no un empleo. **[VERIFICAR]** si se usa en SYLTEC antes de asociarlo a SYLTEC en
  ningún sitio.

### 4.3 Tarjeta del juego (P03)

| Elemento | ES | EN |
| --- | --- | --- |
| Título | Este nivel se juega de verdad | This level is really playable |
| Texto | Un tramo de Mara Vey con el motor del propio juego. Llega al tótem del sol. | A stretch of Mara Vey running on the game's own engine. Reach the sun totem. |
| Botones | Jugar · Seguir bajando ↓ | Play · Keep scrolling ↓ |
| Controles (teclado) | ← → moverte · Espacio saltar · Esc pausa | ← → move · Space jump · Esc pause |
| Controles (táctil) | Botones en pantalla para moverte y saltar | On-screen buttons to move and jump |
| Barra | Pausa · Reiniciar · Salir del juego | Pause · Restart · Leave the game |
| Meta | Llega al tótem del sol · {n} m | Reach the sun totem · {n} m |
| Victoria | Has llegado al tótem. · Juega el primer mundo completo ↗ · Seguir el portfolio ↓ | You reached the totem. · Play the full first world ↗ · Keep exploring ↓ |

**Cómo decir «motor del propio juego» sin exagerar:** el nivel usa una copia recortada del motor de Mara Vey
(`docs/AVENTURA.md`), así que la frase es exacta. No se dice «el juego completo».

### 4.4 Ficha de Mara Vey (P04)

| Elemento | ES | EN |
| --- | --- | --- |
| h2 | Mara Vey y las Piedras del Sol | Mara Vey and the Lost Sunstones |
| Meta | Juego web · 2026 · publicado | Web game · 2026 · out now |
| Qué es | Un juego de plataformas en 2.5D hecho con three.js, en unas ruinas en la selva. Se juega en el navegador y en el móvil. El primer mundo, The Jade Coast, ya se puede jugar. | A 2.5D platformer built with three.js, set in jungle ruins. It runs in the browser, on phones too. The first world, The Jade Coast, is playable now. |
| Mi papel | Marqué la dirección y las prioridades, elegí entre propuestas y probé el juego en el móvil. Mis notas de juego guiaron las correcciones. | I set the direction and priorities, chose between proposals and playtested on my phone. My playtest notes guided the fixes. |
| Quién escribió el código | Los agentes de Claude Code escribieron las especificaciones y el código, y generaron los modelos 3D, el audio y las herramientas de QA. | Claude Code agents wrote the specifications and code, and generated the 3D models, audio and QA tools. |
| Tecnología | Three.js · Web Audio · PWA | Three.js · Web Audio · PWA |
| Enlaces | Jugar el juego completo ↗ · Cómo se hizo | Play the full game ↗ · How it was made |

**Fuentes:** `cv/content.js` (nombre, meta, texto y tecnología) y `mara-vey.html` (`#papel` y `#estado`), con el mismo
texto. «Mi papel» va en el mismo cuerpo y tamaño que «Qué es», nunca en gris pequeño.

### 4.5 Tesela (P07 y P08)

| Elemento | ES | EN |
| --- | --- | --- |
| h2 (P07) | Tesela | Tesela |
| Línea (P07) | Un formato de imagen escrito desde cero en Rust que se ve en cualquier navegador gracias a WebAssembly. | An image format written from scratch in Rust that works in any browser through WebAssembly. |
| Aviso (P07, si procede) | Ilustración: el reparto de bloques es artístico, no el del códec. | Illustration: the block layout is artistic, not the codec's. |
| Meta | Formato de imagen · 2026 · publicado · experimental | Image format · 2026 · out now · experimental |
| Entrada del comparador | Dos archivos reales de la misma imagen. A igual tamaño, mira cuál se ve mejor; a igual calidad, cuánto pesa cada uno. Amplía para ver los píxeles. | Two real files of the same image. At equal size, see which looks better; at equal quality, how much each one weighs. Zoom in to see the pixels. |
| Resultado («Mismo peso», generado) | A igual peso (66,7 KB frente a 65,9 KB), Tesela obtiene 80,42 en SSIMULACRA2 y WebP, 69,39. | At equal weight (66.7 KB vs 65.9 KB), Tesela scores 80.42 on SSIMULACRA2 and WebP 69.39. |
| Resultado («Misma calidad», generado) | Para igualar esa calidad, WebP necesita 125,5 KB: un 88 % más. | To match that quality, WebP needs 125.5 KB: 88% more. |
| Contexto (generado) | Es una sola imagen, un render 3D de esta web; prueba «Loros» para una foto. En los cinco conjuntos del README, a igual SSIMULACRA2, Tesela ocupa de media entre un 33,3 % y un 64,2 % menos que WebP (BD-rate). | It is a single image, a 3D render from this site; try "Parrots" for a photo. Across the five sets in the README, at equal SSIMULACRA2, Tesela is on average 33.3% to 64.2% smaller than WebP (BD-rate). |
| Escala | SSIMULACRA2 y PSNR: más alto = mejor. | SSIMULACRA2 and PSNR: higher is better. |
| Mi papel | Puse el objetivo y fijé las reglas de comparación: medir los códecs a la misma calidad perceptual. Probé con mis fotos y tomé las decisiones de producto. | I set the goal and comparison rules: measure codecs at equal perceptual quality. I tested with my own photos and made the product decisions. |
| Quién escribió el código | Los agentes de Claude Code generaron el código en Rust, los bancos de pruebas y la documentación siguiendo mis indicaciones. | Claude Code agents generated the Rust code, benchmarks and documentation following my direction. |
| Límites | Es experimental: el navegador necesita un decodificador WebAssembly. | It is experimental: the browser needs a WebAssembly decoder. |
| Enlaces | Probar con mis imágenes ↗ · Cómo está hecho · Código y mediciones ↗ | Try my own images ↗ · How it works · Code and measurements ↗ |

**De dónde sale cada cifra** (`manifest.json` · `images[mara-foto]` y `readme.rows`):

| Dato | Valor | Campo del manifiesto |
| --- | --- | --- |
| Tesela | 66 743 B, calidad 82, SSIMULACRA2 80,42 | `tesela.bytes`, `tesela.metrics.ssimulacra2` |
| WebP al mismo peso | 65 880 B, q67, SSIMULACRA2 69,39 | `modes.equalSize.webp` |
| WebP a la misma calidad | 125 452 B, q88, SSIMULACRA2 80,71; +88 % | `modes.equalQuality.webp`, `webpVsTeselaBytesPct` |
| Conjuntos del README | −33,3 % (Kodak) a −64,2 % (ilustraciones); CLIC 2020 −39,3 % (AVIF −29,6 %) | `readme.rows[*].tesela`, `.avif` |

Para Relieve y Loros se aplica la misma plantilla con sus propios campos:
- Relieve: +51,8 % a igual calidad.
- Loros: +94,5 % a igual calidad.

**Fuera de la portada mientras no estén en el manifiesto:**
- «Codificar es de 10 a 20 veces más lento que con WebP o JPEG XL». Hoy está en `index.html` y en `tesela.html`, pero
  no en el manifiesto. Opciones: el equipo de Tesela añade al manifiesto tiempos medidos de codificación de Tesela y de
  WebP, o la frase se queda solo en `tesela.html`. Esta segunda opción también es **[VERIFICAR]**: la regla dice «solo
  del manifiesto».
- «Tesela usa los bloques vecinos para predecir el siguiente y guarda la diferencia», que está en el pie actual de la
  cinema.
- «Bloques grandes donde la imagen es tranquila» (`ART_DIRECTION.md` §1).

Las dos últimas no aparecen en `tesela.html` ni en el manifiesto. **[VERIFICAR con el README de Tesela]** antes de
usarlas; hasta entonces, no se explica el códec con palabras: lo explica el comparador.

### 4.6 Experiencia (P10)

| Elemento | ES | EN |
| --- | --- | --- |
| Etiqueta | 03 · Experiencia | 03 · Experience |
| h2 (40–48 px, menor que hoy) | Dónde trabajo | Where I work |
| h3 | SYLTEC · Valladolid | SYLTEC · Valladolid, Spain |
| Puesto 1 | Desarrollador web · jun. 2025 – actualidad · Contrato formativo y, después, indefinido. | Web developer · Jun 2025 – present · Training contract, now permanent. |
| Puesto 2 | Desarrollador web (prácticas) · feb. 2025 – jun. 2025 | Web developer (internship) · Feb 2025 – Jun 2025 |
| Qué hago | Desarrollo web y móvil, entre otros, de portales turísticos e institucionales: frontend, sitios en Drupal y WordPress, apps con Flutter y backends con Django, del análisis al despliegue y el mantenimiento. | Web and mobile development for tourism and public-sector portals, among others: frontend, Drupal and WordPress sites, Flutter apps and Django backends, from analysis to deployment and maintenance. |
| Tecnologías | Principal: React, TypeScript, JavaScript, HTML, CSS · Según el proyecto: Drupal, PHP, WordPress, Django, Python, Flutter, Dart · Otras: Three.js, Git | Main: React, TypeScript, JavaScript, HTML, CSS · Per project: Drupal, PHP, WordPress, Django, Python, Flutter, Dart · Also: Three.js, Git |
| Formación | CFGS Desarrollo de Aplicaciones Web · Universae · 2023–2025 / 42 Madrid · Fundación Telefónica · programación en C, memoria y algoritmos · 2019–2023 | Higher Vocational Diploma in Web Application Development (CFGS DAW) · Universae · 2023–2025 / 42 Madrid · Fundación Telefónica · programming in C, memory and algorithms · 2019–2023 |
| Idiomas | Español, nativo · Inglés, B2 (First Certificate in English, Cambridge) | Spanish, native · English, B2 (Cambridge First Certificate in English) |
| Acción | Descargar CV (PDF) · Ver el CV en la web | Download CV (PDF) · View the CV online |

**Fuente:** `cv/content.js`, con los textos tal cual.

**Normas para esta sección:**
- El bloque de tecnologías es del perfil, no de SYLTEC; se presenta como «Tecnologías» al mismo nivel que la formación,
  no dentro del empleo **[VERIFICAR]**.
- Se quita la viñeta duplicada de las prácticas.
- No se añaden logros ni cifras que no estén en el CV.

### 4.7 Contacto (P12)

| Elemento | ES | EN |
| --- | --- | --- |
| Etiqueta | 04 · Contacto | 04 · Contact |
| h2 | ¿Hablamos? | Shall we talk? |
| Línea | **[VERIFICAR con David: qué busca, p. ej. tipo de puesto y modalidad]**. Mientras no esté, solo: «Escríbeme o descarga el CV.» | **[VERIFY]** · "Email me or download my CV." |
| Correo | davidpalmerojara@gmail.com · Copiar | davidpalmerojara@gmail.com · Copy |
| Botones | Descargar CV · LinkedIn · GitHub | Download CV · LinkedIn · GitHub |
| Lugar | Laguna de Duero, Valladolid | Laguna de Duero, Valladolid, Spain |

### 4.8 Texto accesible de la película

Cada capítulo lleva un párrafo `visually-hidden` de una o dos frases que cuenta lo que hace Mara. Ejemplo:

> Mara baja la escalera del templo y salta al vacío; cae entre nubes hasta la selva del primer mundo de Mara Vey.

Así quien usa un lector de pantalla sabe qué ocurre sin tener que describir cada fotograma. Los lienzos llevan
`aria-hidden="true"`.

---

## 5. Lenguaje visual

### 5.1 Tipografía

No se añade ninguna fuente: las tres son SIL OFL y ya están en `assets/fonts/`.

| Uso | Fuente | Tamaño (escritorio / móvil) | Detalle |
| --- | --- | --- | --- |
| h1 (nombre) | Host Grotesk 500 | `clamp(56px, 7vw, 112px)` / 56px | interletraje −0,035em, interlineado 0,92 |
| h2 de capítulo | Host Grotesk 500 | `clamp(40px, 4.4vw, 72px)` / 40px | −0,03em |
| h3 / nombre de empresa | Host Grotesk 500 | 28px / 24px | — |
| Puesto y valor del héroe | Manrope 500 | 20–22px / 18px | interlineado 1,45 |
| Texto | Manrope 400 | 17–18px / 16px | interlineado 1,55, medida 52–64 caracteres |
| Etiquetas de capítulo, riel, metadatos | DM Mono 400 | 12–13px | mayúsculas, +0,08em, «02 — TESELA» |
| Cifras del comparador | DM Mono 500 | 15–28px | `font-variant-numeric: tabular-nums` |

**Reglas:**
- Nunca menos de 14 px en ningún texto con información (hoy hay 12–13 px).
- No hay texto gris por debajo de 4,5:1.
- Los papeles («Mi papel») van en el color del texto, no en gris.

### 5.2 Guion de color

| Plano | Luz y cielo | Acento del plano | Texto sobre imagen | Nota |
| --- | --- | --- | --- | --- |
| P01 | sol `#ffd3a1`, cielo `#0d1215`→`#1d2529`, halo `#5a3f26` | ámbar `#e7a54f` | papel `#f1ede4` | el pañuelo rojo es el único rojo saturado |
| P02 | `#172025` → niebla de selva `#7fc6a6` | destello de sol | — | sin texto |
| P03 | el del juego | jade `#3dffc8` (glifos) | tarjeta: tinta sobre `#f1ede4` al 96 % (fondo opaco, no velo) | |
| P04 | cielo de mediodía del juego (claro) | verde `#279a48` | **tinta `#15191c`** | el único capítulo oscuro sobre claro |
| P05–P06 | `#2a2547`→`#e59c78`, horizonte `#a8789a`, sol `#ffc58a` | melocotón `#ec9673` / lila `#a081ef` | papel | la zona superior violeta es el hueco del texto |
| P07 | el mismo, con reflejos lila en el esmalte | esmalte melocotón→lila | papel | |
| P08 | papel `#f1ede4` | melocotón y lila solo en las etiquetas Tesela/WebP | tinta | la «sala blanca» de los datos |
| P09–P10 | `#0f1526`→`#33466b`, lámpara `#ffc07a`, luna `#9db4ff` | ámbar de lámpara | papel | |
| P11–P12 | `#070b16`→`#1f2b48`, luna `#c8d4ff`, farol `#ffb867` | ámbar en los botones | papel | el farol y el CV son los únicos cálidos |

**Lectura del conjunto:** cálido → verde → violeta y melocotón → blanco racional → azul → plata con un punto cálido. La
página termina con el mismo ámbar con el que empieza (el halo del arco y el farol): es una rima.

### 5.3 Interfaz

**Cabecera** (64 px escritorio, 56 px móvil):
- Transparente sobre la película, con un degradado propio del render (los 80 px superiores de cada plano son cielo).
- Sobre el papel (P08) pasa a fondo `#f1ede4` y texto de tinta, con una transición de 240 ms.
- Contenido: marca, capítulos (DM Mono 12 px), ES/EN, «Ver sin animación» y **«CV»** como botón sólido ámbar.

**Riel de capítulos:**
- Escritorio: a la derecha, cuatro marcas con una línea de progreso del capítulo actual. La etiqueta del capítulo sale
  al pasar el ratón o al enfocar, y cada marca es un enlace.
- Móvil: una píldora inferior, sobre la franja de botones del héroe cuando existe: «02/04 · Tesela» y la barra de
  progreso. Al tocarla se abre el índice.
- Indica cuánto queda, que es lo que hoy falta.

**Botones** (radio de 6 px, el bisel de una tesela; alto de al menos 44 px; Manrope 600 a 15 px):
- Principal: ámbar `#e7a54f` con texto de tinta.
- Secundario: borde de 1 px al 40 % del color del texto y relleno del 8 %.
- Terciario: texto con subrayado de 1 px a 3 px de distancia.

**Foco:** anillo ámbar de 2 px a 3 px de distancia, siempre visible.

**Tarjetas sobre imagen** (P03 y la ficha del juego en móvil): fondo opaco del color del cielo o del papel, sin
desenfoque de fondo ni cristal.

### 5.4 Movimiento

1. **El scroll manda, pero suavizado.** El progreso del plano sigue al scroll con amortiguación crítica (`k ≈ 12 s⁻¹`).
   El fotograma mostrado es `round(progreso × (N−1))`. El scroll es nativo: no se intercepta la rueda.
2. **Una idea de cámara por plano.** No se encadenan dos movimientos de cámara en el mismo plano, salvo P06 (grúa y
   arco, que son un solo gesto).
3. **El texto entra cuando la acción termina.** Se funde con 12 px de subida en 420 ms (`cubic-bezier(.22,.61,.36,1)`)
   y sale en 240 ms. El texto nunca se mueve con parallax.
4. **Respiración:** después de cada gesto grande (salto, aterrizaje, disparo, cerrar la tapa, saludo) hay de 10 a 20vh
   en los que la imagen no cambia.
5. **No hay fundidos entre planos.** Los únicos fundidos permitidos son de texto e interfaz.
6. **Los bucles** (P01, P10 y P12) corren a 24 fps solo si el plano está visible, la pestaña está activa y no hay
   movimiento reducido.
7. **Accesibilidad vestibular:** la caída (P02) y los paneos (P04 y P05) son los planos de más movimiento; con movimiento
   reducido se sustituyen por fotogramas fijos (§6.5).
8. **Volver atrás** reproduce los fotogramas al revés, de forma exacta. Ningún estado se duplica, porque no hay estado.

### 5.5 Reglas de imagen

- **Primer plano.** Ningún plano muestra la cara de Mara a menos de plano medio (de cintura arriba). Los planos cercanos
  son de espaldas o sobre el hombro. El modelo del juego no aguanta más, y no se va a remodelar.
- **Props de primer plano.** La cámara de fotos, el portátil, la taza y el tablón tienen versión «hero» modelada para
  primer plano (biseles, interior de la taza, teclas).
- **Ropa.** La chaqueta pasa de `#e6c68a` a `#c49752`, con costuras marcadas: con la luz cálida se leía como piel
  (C, mejora 18).
- **Pañuelo.** Simulación de tela o cadena de huesos con muelle horneada. Siempre se mueve y nunca lo tapa un objeto.
- **Mundo.** Se usan los modelos del juego (`production/blender/game-models/`), la paleta de `palette.js` y los biseles
  gruesos. La isla flotante es el lenguaje de todos los planos menos P03 y P04 (el juego).
- **Sin** iconos de tecnología, código falso, partículas sin motivo, texto dentro del render, grano de película (mata la
  compresión) ni aberración cromática.
- **Diferencia con AI4Retrofit.** No se toma de su aspecto ni la paleta, ni la tipografía, ni la composición. Esta
  identidad sale de la caliza, el jade, el pañuelo rojo y el esmalte de Tesela.

---

## 6. Rendimiento y entrega

### 6.1 Formato

**Elección: secuencias de fotogramas WebP empaquetadas por plano y dibujadas en un `<canvas>` 2D.**

| | Secuencia WebP en paquete | Vídeo todo-intra (H.264 con `-g 1`) |
| --- | --- | --- |
| Scroll hacia atrás | exacto, fotograma a fotograma | depende del navegador (`currentTime` en iOS va con retraso) |
| Carga progresiva | sí: el paquete viene ordenado por pasos (1 de cada 8, luego 1 de cada 4, 2 y todos) y se puede ver desde que llega el primer octavo | no: hace falta el archivo hasta ese punto |
| Peso por fotograma, a igual calidad | WebP ≈ intra VP8, del orden del vídeo todo-intra | similar o algo mayor |
| Transparencia (borrado de hojas en P03) | sí | no en H.264 |
| Complejidad | decodificar en un worker con `createImageBitmap` | `<video>` y `requestVideoFrameCallback` |

El vídeo todo-intra queda descartado para los planos de scroll. Sí se usa `<video muted loop playsinline>` H.264 para
los **bucles** de P01, P10 y P12 si su paquete pesa más que el vídeo (decidirlo midiendo).

**Paquete** `assets/film/{plano}.{nivel}.pack`:
- una cabecera JSON (número de fotogramas, tamaño, desplazamientos);
- los WebP concatenados en orden de pasos;
- se lee con `fetch` en streaming;
- nombres con hash y `Cache-Control: immutable` (`_headers`).

Máster de render: PNG de 16 bits (o EXR) fuera del repositorio. Solo se publican los paquetes.

### 6.2 Niveles de entrega

| Nivel | Cuándo | Resolución | Fotogramas | Codificación | Peso por fotograma (objetivo) |
| --- | --- | --- | --- | --- | --- |
| **E1** escritorio | ancho ≥ 1100 px y sin las condiciones de E0 o F | 1600×900 | todos | WebP q72, `-m 6 -sharp_yuv` | ≤ 32 KB de media |
| **E0** escritorio ligero | `navigator.connection.downlink < 5` o `deviceMemory ≤ 4`, o el primer plano tarda más de 3 s en llegar | 1280×720 (de E1) | todos | WebP q68 | ≤ 20 KB |
| **M1** móvil | ancho < 1100 px | 720×1280 (cámara vertical) | 1 de cada 2 | WebP q70 | ≤ 22 KB |
| **F** fijos | `prefers-reduced-motion`, `saveData`, `effectiveType` 2g/3g, «Ver sin animación» o sin `createImageBitmap` | 1600×900 / 720×1280 | de 1 a 3 fotogramas clave por plano | WebP q80 | ≤ 70 KB / ≤ 40 KB |

Los pesos son objetivos estimados (los carteles actuales pesan 54 KB a 1920×1080 y 22 KB a 960×540). Se miden en la
fase 1 con tres planos reales y la tabla se corrige.

### 6.3 Presupuesto por plano

| Plano | E1 (fotogramas · MB) | M1 (fotogramas · MB) | F (fijos) |
| --- | --- | --- | --- |
| P01 | 132 · 4,2 | 66 · 1,5 | 1 (el cartel LCP) |
| P02 | 72 · 2,3 | 36 · 0,8 | 2 |
| P03 | 12 alfa + 36 MJ · 2,3 | 12 + 18 · 0,8 | 1 |
| P04 | 48 MJ · 1,9 | 24 · 0,6 | 1 |
| P05 | 108 · 3,5 | 54 · 1,2 | 2 |
| P06 | 120 · 3,8 | 60 · 1,3 | 2 |
| P07 | 96 · 3,5 | 48 · 1,1 | 2 |
| P09 | 96 · 3,1 | 48 · 1,1 | 2 |
| P10 | 48 · 1,5 | 24 · 0,5 | 1 |
| P11 | 120 · 3,8 | 60 · 1,3 | 2 |
| P12 | 108 · 3,5 | 54 · 1,2 | 1 |
| **Total** | **unos 33 MB** (E0: unos 20 MB) | **unos 11,5 MB** | **unos 1,2 MB (escritorio) / 0,7 MB (móvil)** |

**Presupuestos de carga** (sustituyen a los de rendimiento de `docs/QA.md`):

| Medida | Escritorio | Móvil (CPU 4×, Fast 3G) |
| --- | --- | --- |
| Antes del LCP | HTML, CSS, fuentes y fotograma 0 de P01 ≤ 160 KB | ≤ 110 KB |
| JS antes de FCP | ≤ 20 KB gz (sin three.js, sin juego) | ≤ 20 KB gz |
| FCP | — | ≤ 1,8 s |
| P01 se puede recorrer | primer octavo del paquete (unos 0,6 MB) en ≤ 1,5 s a 20 Mbps | en móvil, P01 arranca en F hasta que llega su primer octavo |
| Recorrido completo | ≤ 35 MB (E1) | ≤ 12 MB (M1) |
| Juego | three.js y el motor solo al pulsar «Jugar» (o precarga sin inicializar en conexiones rápidas a una pantalla de distancia) | solo al pulsar «Jugar» |
| CLS | ≤ 0,05 | ≤ 0,05 |

**Estrategia de carga:**
- Se pide el paquete del plano actual y del siguiente; nunca más de dos paquetes a la vez.
- Si el visitante va más rápido que la red, se ve el mejor fotograma que haya llegado (el orden por pasos lo garantiza).
  Nunca se ve un hueco en blanco.
- El nivel se decide una vez por visita (E1, E0 o M1) y solo baja a F si un paquete tarda más de 6 s.

**Memoria:**
- Los paquetes se guardan comprimidos: el actual, el anterior y el siguiente (≤ 12 MB).
- Imágenes decodificadas: como mucho 8 en escritorio (unos 46 MB) y 4 en móvil (unos 15 MB), en una caché LRU.
- Se decodifica en un worker y se dibuja con `drawImage`.

**WebGL:**
- No hay ningún contexto WebGL en la historia.
- three.js y el motor del juego no se descargan salvo para P03 en vivo.
- El comparador usa su worker WASM, como hoy.

### 6.4 Coste de render (Cycles en CPU)

**Medido en esta máquina** (4 núcleos, sin GPU): el borrador de 540×960 a 12 muestras del cartel del héroe tarda unos
12 s por fotograma, con la sincronización de la escena incluida (`build_hero.py --posters --draft`).

**Estimación de los finales:**
- E1 1600×900 a 32 muestras adaptativas (umbral de ruido 0,03) con OIDN y pases de albedo y normal: de 60 a 100 s por
  fotograma. Los 912 fotogramas suman de 15 a 25 h.
- M1 720×1280: de 40 a 65 s por fotograma. Los 462 suman de 5 a 8 h.
- Animática a 480×270 y 8 muestras: unos 3 s por fotograma, menos de 1 h en total.

**Cómo se mantiene el coste:**
- Rebotes como los de `world.py` (difusos 3, brillantes 3) y `use_persistent_data`.
- Sin volúmenes: nubes y niebla con tarjetas alfa y el pase de bruma (*Mist*) en el compositor; haces de sol con el
  nodo *Sun Beams*.
- Sin cáusticas y sin desenfoque de movimiento renderizado (vectoriales en el compositor solo si hace falta).
- Profundidad de campo real solo en P06, P07 y P09.

Se mide un fotograma final de cada plano en la fase 1 antes de comprometer el calendario.

### 6.5 Movimiento reducido, sin JS y poco ancho de banda

**Nivel F.** Cada plano se convierte en uno a tres fotogramas clave compuestos para valer solos:
- P01: el héroe;
- P02: Mara en el aire bajo la quilla;
- P05: la liana con la isla;
- P06: el disparo;
- P07: las teselas levantadas;
- P09: sobre el hombro;
- P11: el tablón;
- P12: el saludo.

Se colocan como `<picture>` en el flujo normal, a ancho completo, con el texto al lado. Cambian con fundidos de 120 ms o
sin transición.

**El juego en F:** fotograma fijo con «Jugar». Solo arranca si se pide.

**El comparador** es igual en todos los modos. Sin JS muestra su bloque estático con las cifras del manifiesto, como
hoy.

**Sin JS:** se ven los fotogramas F en `<picture>` (HTML), todo el texto, el CV y el contacto. Los botones ES/EN no se
muestran sin JS (n3).

---

## 7. Plan de producción

**Prioridades:**
- **P0:** sin esto no hay página.
- **P1:** necesario para el 10/10.
- **P2:** mejora.

**Fases:**
1. Animática en la página: la película entera en baja calidad, montada y recorrible.
2. Look-dev de tres planos a calidad final.
3. Render final.
4. Integración fina y QA.

Hasta que la animática esté aprobada no se renderiza nada final.

### Arte y Blender

| Prioridad | Tarea | Hecho cuando |
| --- | --- | --- |
| P0 | Escena maestra `production/blender/film/film.blend`, generada por script como hoy, con todas las islas en un solo mundo y sus distancias reales (héroe, nubes, selva, islote de la liana, Tesela, taller, cierre y tablón) | un recorrido de cámara continuo P01→P12 sin cambios de escena salvo P03 y P04 |
| P0 | Cámaras de los 12 planos (16:9 y 9:16) con sus focales y la zona de texto marcada con un plano guía | animática a 480×270 aprobada en la página |
| P0 | Look-dev de P01, P06 y P11 a calidad final; corrección de color AgX y exposición por plano; medir el tiempo por fotograma y el peso en WebP | los tres fotogramas aprobados y la §6.3 corregida |
| P1 | Conjuntos nuevos: quilla con nubes en tarjetas (P02); copas para el borrado de hojas, renderizado con alfa (P02/P03); islote con raíces y ancla de la liana (P05); tablón entre islas (P11) | — |
| P1 | Props «hero»: cámara con pantalla trasera y marco del visor, portátil con teclas y pantalla emisiva, taza con interior y farol | sobre el hombro sin delatar recursos |
| P1 | Pantalla de la cámara (P06/P07) y del portátil (P09) con `mara-foto.png` (la fuente del manifiesto) | el último fotograma de P07 coincide con la imagen del comparador (diferencia ≤ 1/255 de media) |
| P1 | Teselas 3D de P07 (particionado real si Tesela lo da; si no, un quadtree por varianza), material `M_Glaze` | — |
| P1 | Render final E1, M1 y F; compositor (bruma, *Glare*, *Sun Beams* y viñeta suave) y empaquetado (`production/film/pack.mjs`) | todos los paquetes dentro de presupuesto |
| P2 | Fotograma OG de 1200×630 a partir de P12 | — |

### Animación de Mara

| Prioridad | Tarea | Hecho cuando |
| --- | --- | --- |
| P0 | Revisar el rig de `hero.glb` en Blender (34 huesos); controles IK de manos y pies; parpadeo si el modelo lo permite | — |
| P0 | Exportar el bloqueo desde el rig procedural: un script en `production/mara-bench.html` que hornee cada acción (`jumpDown`, `fall`, `descendLiana`, `letGoLand`, `walkTo`, `takeOutCamera`, `aimCamera`, `shoot`, `type`, `closeLaptop`, `standUp`) a JSON de rotaciones por hueso a 24 fps, y un importador a acciones de Blender | la animática usa la Mara real |
| P1 | Pulido a mano de los gestos clave: anticipación y salto (P01), postura de caída (P02), bajada en tres tramos y aterrizaje (P05), sacar la cámara, apuntar y disparar (P06), cerrar la tapa y levantarse (P11), girarse y saludar (P12) | sin patinar (< 3 mm por fotograma con el pie apoyado) y sin atravesar objetos |
| P1 | Pañuelo y cola de pelo con simulación (tela o cadena de huesos con muelle) | se mueve en todos los planos |
| P1 | Bucles de 2 s sin salto en la costura (P01, P10, P12) | — |
| P1 | Chaqueta `#c49752` con costuras (también en el juego, si el equipo del juego lo acepta) | — |

### Integración (core)

| Prioridad | Tarea | Hecho cuando |
| --- | --- | --- |
| P0 | Reproductor `src/film/`: lectura del paquete en streaming, orden por pasos, decodificación en worker, LRU, `<canvas>` 2D, suavizado, elección de nivel, pausa con la pestaña oculta | scroll arriba y abajo exacto en Chrome, Safari (iOS) y Firefox |
| P0 | Página nueva según el §4: secciones en el orden del documento; pistas ancladas por plano (`position: sticky`, alturas en `vh` del §3.2); zonas de texto por plano y relación de aspecto | 0 huecos entre pistas (lo que hoy es M1 desaparece por diseño) |
| P0 | Quitar de la historia three.js, el director y las nueve escenas en tiempo real; `src/mara` queda solo como herramienta de horneado y para el juego | JS antes de FCP ≤ 20 KB gz |
| P0 | Nivel F y «Ver sin animación» (estado accesible: un solo texto fijo con `aria-pressed`, m8) | — |
| P1 | Riel de capítulos y píldora móvil con progreso; cabecera que cambia sobre papel; franja de botones del héroe en móvil | — |
| P1 | Transiciones vivas: borrado de hojas sobre el juego (P03), FLIP del comparador a la entrada y a la salida (P07→P08→P09) | sin salto visible en el relevo (comparación de píxeles en QA) |
| P1 | Enlaces profundos y anclajes antiguos a la posición de reposo de cada sección; al redimensionar se conserva el progreso del plano, no `scrollY` | — |
| P2 | Bucles en `<video>` si pesan menos que su paquete | — |

### Juego

| Prioridad | Tarea | Hecho cuando |
| --- | --- | --- |
| P0 | Montaje bajo demanda en el escenario de P03, con el encuadre idéntico al fotograma fijo y «Jugar» como único disparador | el relevo del fotograma fijo al vivo no se ve |
| P0 | El juego nunca bloquea el scroll: las teclas solo con el foco en el lienzo; pausa automática al salir de la vista; barra con Pausa, Reiniciar y Salir del juego (botones de al menos 44 px); meta siempre visible; panel de victoria con enlace a `https://mara.davidpalmero.dev/` | pruebas de QA de `game.mjs` adaptadas |
| P0 | API determinista de captura: `stepFrame(dt)` y cámara guionizada para capturar el aterrizaje (P03) y la inclinación al cielo (P04) a paso fijo con Playwright, en 16:9 y 9:16 | las capturas MJ se pueden regenerar con un comando |
| P1 | Salida en vivo al cielo (1,2 s) al ganar o salir, que termina en el primer fotograma de P05 | — |
| P2 | Variante corta del nivel para la portada (hasta la terraza de la primera liana, x ≈ 66, unos 20 s) si las pruebas muestran que pocos visitantes llegan al tótem | decisión con datos de prueba, no de memoria |

### Tesela

| Prioridad | Tarea | Hecho cuando |
| --- | --- | --- |
| P0 | Que el comparador admita un estado inicial *cover* y un FLIP de entrada y salida (`mountComparator(el, { manifestUrl, enterFrom: rect })`) | el raccord P07→P08 coincide |
| P0 | Frases de resultado generadas desde el manifiesto (§4.5), en ES y EN, con «más alto = mejor» | QA `comparator.mjs` comprueba cada cifra |
| P1 | Exportar el particionado real de bloques de `mara-foto` si el codificador lo permite (archivo JSON con rectángulos), para usarlo en P07 | si no se puede, el aviso «Ilustración» se queda |
| P1 | Decidir la frase de velocidad de codificación: medirla y añadirla al manifiesto, o quitarla de la portada | — |
| P2 | Etiquetar la imagen por defecto como render 3D de esta web | — |

### QA

| Prioridad | Tarea |
| --- | --- |
| P0 | Suite `film.mjs`: para N posiciones de scroll, bajando y subiendo, el fotograma mostrado es igual a f(scroll); no hay huecos entre pistas; el nivel elegido es el correcto según la red y la memoria simuladas; nunca se ve un lienzo vacío |
| P0 | Raccords: diferencia de píxeles entre el último fotograma de un plano y el primero del siguiente (o el relevo vivo) por debajo de un umbral, en todos los cortes de §3 |
| P0 | Contraste **sin incertidumbre**: como los fotogramas son deterministas, se mide el contraste del texto contra **todos** los fotogramas en los que aparece cada bloque (p5 ≥ 4,5:1) |
| P0 | Presupuestos del §6.3 (LCP, JS antes de FCP, MB por nivel); movimiento reducido sin paquetes de película; sin JS; sin `createImageBitmap` → F |
| P1 | Juego: abrir, jugar, pausar, reiniciar, salir y ganar; el scroll nunca queda bloqueado (rueda y táctil durante el juego); foco; enlace al juego completo |
| P1 | Dispositivos reales: un iPhone de hace 3 años, un Android medio y un portátil sin GPU dedicada. Memoria de la pestaña ≤ 300 MB en móvil, ningún fotograma visible tarda más de 50 ms en el scroll |
| P1 | Veracidad: los hechos profesionales y las cifras de Tesela de la página coinciden con `cv/content.js` y `manifest.json` (ampliación de `seo.mjs`); ninguna marca [VERIFICAR] llega a producción |

### Riesgos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| El tiempo de render en CPU (4 núcleos) se dispara con la selva y la tela | calendario | animática primero; look-dev medido; sin volúmenes; resolución E1 de 1600 y no 1920; renders de noche por planos; si hace falta, menos fotogramas en los planos lentos (P05, P11) con un píxel por fotograma mayor |
| El modelo de juego de Mara no aguanta el cine | calidad | regla de primer plano (§5.5); props «hero»; los gestos se leen con el cuerpo, no con la cara |
| La costura entre el render de Cycles y el del motor del juego | continuidad | se esconde detrás de objetos físicos (hojas en P02→P03, cielo en P04→P05) y no se intenta igualar los dos renders |
| Peso total en móvil y redes lentas | abandono | M1 a la mitad de fotogramas; orden por pasos; nivel F automático; ningún paquete antes del LCP |
| Memoria en iOS al decodificar | cierres de pestaña | LRU de 4 imágenes, WebP de 720×1280 y decodificación en un worker; probar en un iPhone real |
| Tamaño del repositorio con paquetes de película (unos 50 MB por versión) | repositorio pesado | solo los paquetes finales en el repositorio; másters y borradores fuera; cada cambio de render sustituye al anterior |
| La animación procedural horneada se ve robótica | calidad | solo sirve de bloqueo; los gestos clave se pulen a mano (P1) |
| Se cuela un dato no verificado (React en SYLTEC, explicación del códec, «10–20×») | credibilidad | las marcas [VERIFICAR] bloquean el lanzamiento; prueba de veracidad en QA |
| El juego vuelve a frenar la historia | ritmo | es opcional por diseño; la rueda siempre avanza; pausa automática |
| Scroll largo para un recruiter | abandono | unas 10 pantallas; CV en la cabecera en todo momento; riel con progreso; «Ver sin animación» |
| Parecerse a la referencia (AI4Retrofit) | identidad | la referencia es de oficio, no de aspecto (§5.5) |

### Decisiones abiertas para David

1. ¿React y TypeScript se usan en SYLTEC, o son su especialidad en proyectos propios? Cambia cómo se presentan en el
   héroe y en Experiencia.
2. La línea de contacto: qué busca (tipo de puesto y modalidad).
3. La frase de velocidad de codificación de Tesela: medirla y añadirla al manifiesto, o quitarla de la portada.
4. ¿Se dispone del particionado real de bloques de Tesela? Decide si P07 es una ilustración.
5. ¿Nivel completo (145 baldosas, de 35 a 50 s) o variante corta para la portada?

### Respuestas de David (30-11-2026)

1. **React y TypeScript:** ambos, en parte. Se usan en algunos proyectos de SYLTEC y en sus proyectos propios. Redactar sin
   atribuir a SYLTEC proyectos concretos en React que no estén en `cv/content.js`.
2. **Qué busca:** puestos full stack, abierto a modalidad. Línea de contacto: busca un puesto full stack; abierto a remoto,
   híbrido o presencial.
3. **Velocidad de codificación de Tesela:** la frase «de 10 a 20 veces más lento» ya está en `tesela.html` (página de David);
   se mantiene con esa misma redacción.
4. **Nivel:** variante corta para la portada (unos 15–20 s hasta la meta) y enlace al juego completo.
5. **Chaqueta de Mara:** se oscurece solo en la web (ocre `#c49752` con costuras más oscuras); el juego no se toca.
6. **Agentes e IA (01-12-2026):** la portada no menciona agentes, IA ni Claude Code. Fuera quedan la frase del héroe
   («dirigiendo agentes de IA»), que pasa a «Fuera del trabajo hago proyectos propios: un juego que puedes jugar y un
   formato de imagen que puedes comparar.», y las líneas «Mi papel» y «Quién escribió el código» de §4.4 y §4.5.
   Las páginas de proyecto llevan como mucho una línea («El código lo generé con Claude Code.»). En el CV, el rol de
   cada proyecto es «Dirección de producto y pruebas», con una sola nota al pie de los proyectos.
