# Rubik Trainer

## Idea
La idea es una web sencilla que sea a la vez un catálogo de algoritmos sencillos y visuales para resolver cubos de Rubik (primero el 3x3), con un cubo 3D que te vaya guiando. Como unos apuntes digitales. Luego, la idea es que tengas como "Mi biblioteca" donde tienes los algoritmos que has aprendido, como una colección de skills. Puedes resolver cubos online (aunque será incómodo) o usarlo como ayuda.
Más adelante tendrá un modo "deshacer cubo": desde el cubo resuelto, te dará una serie de movimientos con notación para que deshagas el cubo, y luego la página web te dará la combinación más eficiente CON LOS ALGORITMOS DE TU BIBLIOTECA, la combinación más rápida, y luego comparas con lo que vas haciendo tú.
P. ej., si no has aprendido/desbloqueado nada de OLL, entonces cuando termines F2L, tendrás que resolver toda la cara amarilla haciendo el método de principiante.

## Primera versión
- Mi biblioteca: marco los algoritmos que he aprendido y la guía me dice cómo resolver con ellos. Si no sé OLL, la cara amarilla se hace con el método principiante.
- Algoritmos incluidos: método principiante, F2L reducido (3 casos), OLL y PLL en dos pasos (método CFOP o Fridrich, versión reducida).
- También el 2x2 en método principiante.
- Un timer para resolver cualquier cubo de Rubik, que además guarda un histórico de soluciones.

## Futuras ideas para otras versiones
- Cubo 3D que realice visualmente los algoritmos para seguirlos y aprenderlos más fácilmente.
- Más cubos de Rubik.
- Deshacer cubo con la fórmula random y después la combinación de movimientos para resolverlo siguiendo los algoritmos que hayas aprendido.
- Desplegar la web, quizá pasarla a Vite/Node.js, base de datos con auth, cuenta, inicio de sesión, añadir amigos y hacer competiciones, etc., etc.

## Stack
Para la v1 (MVP): HTML, CSS y JavaScript con módulos, sin frameworks ni Node.
