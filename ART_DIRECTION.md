# De las ruinas a la imagen

La portada usa el personaje y la arquitectura del juego. Mara carga el peso sobre un peldaño, salta desde las escaleras y frena al apoyar primero un pie y luego el otro. La cámara y la luz acompañan el salto. Después, Mara explora la terraza. Se detiene para mirar los pilares, el templo y la vegetación antes de escoger su próxima dirección.

Al bajar, Mara cae del diorama a El umbral de la selva. El mismo arco aparece al inicio del nivel. La cámara se abre para mostrar la repisa y el primer salto, y deja el control al visitante al llegar al suelo. El tótem final da paso al juego completo.

De AI4Retrofit se toman la alternancia entre fondo oscuro y papel, la composición tipográfica y el ritmo de la transición ligada al desplazamiento. La portada usa Host Grotesk y ámbar en los controles de movimiento.

## La transición

1. La cámara recupera las ruinas de la portada y gira hasta mostrar el lado opuesto del arco. Entre ambos ángulos aparece la caliza y entra el esmalte de Tesela.
2. El melocotón y el lila avanzan sobre la piedra durante el giro. La cámara se detiene en el ángulo con el que se compuso el relieve.
3. El último fotograma se divide en una cuadrícula de 30 × 25. Cada pieza reduce su imagen a un color y encaja en la posición que ocupa en el relieve.
4. El plano se convierte en un relieve con 750 celdas. El relieve conserva la paleta y el contorno del arco, y se codifica en `.tsl` para la demostración del decodificador.

`mara-vey-plates.blend` y `tesela-image-plate.blend` conservan las escenas y sus materiales. La portada y el giro comparten la escena 3D. `plates.js` compone sus fotogramas y el relieve en un lienzo. El recorrido sigue el desplazamiento en ambos sentidos y admite reproducción por teclado. La pausa y la preferencia de movimiento reducido muestran los renders fijos.
