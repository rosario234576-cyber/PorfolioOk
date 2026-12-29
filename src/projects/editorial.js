/*
  Explicación de cada revista de Editorial, debajo de la revista para hojear.
  Clave: la marca tal cual aparece en obras.json (editorial).

  grid     Calco de la grilla sobre una página (TracingGrid.jsx). Medidas en puntos,
           sacadas del PDF del calco, desde la esquina de la página ya cortada
  details  Decisiones de diseño, cada una con un recorte de la revista
*/
const base = '/media/obras/editorial/water-oceane/'

export const MAGAZINES = {
  'Water Oceane': {
    grid: {
      page: { src: `${base}revista/paginas/06.webp`, w: 652.2, h: 878.8 },
      sheet: { w: 841.92, h: 1190.52, x: 94.92, y: 155.88 }, // calco A3 y dónde cae la página
      lines: { first: 42.48, step: 12, count: 65, from: 42.6, to: 609.48 },
      columns: { count: 10, step: 57.83, width: 46.44, bottom: 822 },
      detail: { src: `${base}calco-detalle.webp`, x: 90, y: 321.9, w: 470, h: 144 },
    },
    intro: [
      'Toda la revista se apoya en una grilla: una línea cada 12 puntos y 10 columnas por página.',
      'Para comprobarla la llevé a un calco del mismo tamaño que la página. Se pone arriba del texto impreso y se mira una sola cosa: que cada renglón se siente sobre una línea.',
    ],
    specs: [
      { value: '12 pt', label: 'Interlínea', note: 'La distancia entre un renglón y el siguiente, igual en todas las notas.' },
      { value: '10 pt', label: 'Cuerpo de texto', note: 'Deja 2 puntos de aire entre renglones para leer notas largas sin cansarse.' },
      { value: '10 columnas', label: 'Ancho de página', note: 'El texto ocupa de a 4. El resto queda libre para fotos y recortes.' },
      { value: '230 × 310 mm', label: 'Formato', note: 'Medida final de la página, con marcas de corte para apoyar el calco en su lugar.' },
    ],
    detailNote:
      'De cerca: la columna derecha tiene un espacio y un subtítulo en el medio, y aun así sus renglones siguen a la misma altura que los de la izquierda.',
    details: [
      {
        src: `${base}detalle-jerarquia.webp`,
        title: 'Primero el título, después el resto',
        note: 'Mayúsculas pesadas, bajada en cursiva de color y una introducción más grande que el texto. El orden de lectura se entiende de un vistazo.',
      },
      {
        src: `${base}detalle-cruce.webp`,
        title: 'Imágenes que cruzan de página',
        note: 'El pez y los corales pasan de una hoja a la otra y el texto los rodea. Así las dos páginas se leen como una sola.',
      },
      {
        src: `${base}detalle-color.webp`,
        title: 'Un color para cada testimonio',
        note: 'Cinco voces en una misma página. Cada una tiene su bloque de color, separado por líneas negras gruesas.',
      },
      {
        src: `${base}detalle-pliego.webp`,
        title: 'Lista para imprenta',
        note: 'En el pliego, la página 4 va al lado de la tapa. Recién al doblar y juntar las hojas todo queda en orden.',
      },
    ],
  },
}
