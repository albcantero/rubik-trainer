/*
 * Diseño de los datos
 *
 * 1. ¿Qué información del paso aparece en la maqueta?
 *    El paso (ol > li): su título y su descripción.
 *    Sus casos (ul > li): p. ej., "Arista arriba, bien orientada", "Arista arriba, girada".
 *    Cada caso: su nombre y su algoritmo (la etiqueta <code>).
 *    La casilla de "Lo he aprendido" NO es un dato del paso: es progreso del usuario.
 *      - Catálogo (fijo, igual para todos): pasos, casos, algoritmos → steps.js
 *      - Progreso (mío, cambia): qué casos he aprendido → localStorage, más adelante
 *
 * 2. ¿Qué información tiene cada caso?
 *    Un id, un nombre descriptivo y el algoritmo.
 *
 * 3. Los casos son varios: ¿qué estructura uso para guardarlos?
 *    Un array de objetos literales: { id, name, algorithm }.
 *    Sin clase (new Case()): las clases son para objetos con comportamiento (métodos);
 *    aquí solo hay datos.
 *
 * 4. ¿El algoritmo como texto o de otra forma?
 *    Como texto, tal cual se escribe: "U' R' F R".
 *    Convertirlo en movimientos ("R'" → derecha en sentido contrario) es trabajo
 *    del parser, más adelante. Así los datos no dependen de cómo funcione el parser.
 *
 * 5. ¿Qué dato que no se ve hace falta para saber qué casilla es de cada caso?
 *    Un id único y fijo por caso (p. ej., 'cross-edge-flipped'), para guardar el progreso.
 *      - Por el nombre no sirve: si lo corrijo, pierdo la marca.
 *      - Por la posición en el array tampoco: si inserto un caso en medio, se desplazan todos.
 *    Formato del id: el de slugify (minúsculas y guiones).
 */

/**
 * @typedef {object} Case
 * @property {string} id - Identificador fijo, en formato slug.
 * @property {string} name - Nombre del caso.
 * @property {string} algorithm - Algoritmo en notación estándar.
 */

export const beginnerSteps = [
  {
    id: 'white-cross',
    title: 'Cruz blanca',
    description: 'Una cruz blanca con las aristas alineadas con sus centros',
    cases: [
      {
        id: 'white-cross-oriented-top-edge',
        name: 'Arista arriba, bien orientada',
        algorithm: 'F2'
      },
      {
        id: 'white-cross-flipped-top-edge',
        name: 'Arista arriba, girada',
        algorithm: "U' R' F R"
      },
    ],
  },
];