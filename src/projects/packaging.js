/*
  Casos de Packaging contados "como Branding": opciones que se probaron, la
  elegida destacada, por qué los cambios, archivo para imprenta, paleta,
  tipografías y recursos en variantes de tono.

  Clave: la marca tal cual aparece en obras.json (packaging-carteleria).
  Si una marca no está acá, la página de Packaging la muestra como grilla simple.

  Imágenes: `base` + número de pieza (ej. '01' → 01.webp y 01-full.webp en el visor).
  Los recursos (logos, íconos) son PNG con transparencia: la página los pinta
  del color de cada variante, así no hace falta exportar una versión por color.
*/
const base = '/media/obras/packaging-carteleria/bmh-despertador-amanecer/'

export const PACKAGING_CASES = {
  'BMH · Despertador Amanecer': {
    base,
    tagline: 'Del plano al mockup, pensado para destacar en góndola.',
    // Lámina principal: la caja elegida
    hero: { piece: '01', bg: '#e9e3da' },

    // Opciones que se presentaron (la última es la elegida)
    options: [
      { piece: 'clara-frente', label: 'Versión clara', note: 'Telas claras y celeste' },
      { piece: '17', label: 'Azul y naranja', note: 'Titular grande y acento naranja' },
      { piece: '01', label: 'Azul noche', note: 'La elegida', chosen: true },
    ],
    // Comparador: versión clara contra la elegida (recortadas para que las cajas
    // queden del mismo tamaño y en el mismo lugar, así no se nota el corte)
    compare: { before: 'compara-clara', after: 'compara-elegida' },

    // Por qué los cambios: cara por cara, antes y después. Las fotos están
    // recortadas de a pares para que las cajas tengan el mismo tamaño y lugar
    changes: [
      {
        eyebrow: 'Frente',
        title: 'De día a la noche',
        before: 'cambio-frente-antes',
        after: 'cambio-frente-despues',
        points: [
          'El fondo de telas claras pasa a un azul noche profundo.',
          'Logo y título en blanco, "amanecer" en tono cálido.',
          'Se suma la bajada "Hacé de tu casa un hogar".',
        ],
      },
      {
        eyebrow: 'Dorso',
        title: 'La misma info, más contraste',
        before: 'cambio-dorso-antes',
        after: 'cambio-dorso-despues',
        points: [
          'Se mantienen los íconos, la ficha técnica, el QR y las redes.',
          'La bajada pasa a mayúsculas espaciadas.',
          'La ficha va en un panel translúcido sobre el fondo oscuro.',
        ],
      },
      {
        eyebrow: 'Laterales',
        title: 'Frases que acompañan',
        before: 'cambio-laterales-antes',
        after: 'cambio-laterales-despues',
        points: [
          '"Tu mañana, más tranquila." y "Tu noche, más calma." siguen en los laterales.',
          'El acento cálido conecta con la luz del producto.',
        ],
      },
      {
        eyebrow: 'En góndola',
        title: 'Se ve desde más lejos',
        before: 'cambio-gondola-antes',
        after: 'cambio-gondola-despues',
        points: [
          'El azul oscuro recorta la caja sobre fondos claros.',
          'La foto encendida cuenta para qué sirve el producto.',
        ],
      },
    ],

    // Archivo para imprenta: el plano de la versión clara contra el elegido
    print: {
      before: '18',
      after: '16',
      points: [
        'Mismo troquel y medidas: 23,5 × 24,5 × 5,5 cm.',
        'Lo que cambia es la gráfica de cada cara.',
        'Impresión offset a full color, imágenes CMYK a 300 ppp y sangrado de 5 mm.',
      ],
    },

    // Mockups de la versión elegida
    mockups: ['01', '02', '03', '04', '05'],

    // Colores sacados de la caja elegida
    palette: [
      { name: 'Noche', hex: '#0E1216' },
      { name: 'Azul profundo', hex: '#112E3E' },
      { name: 'Azul amanecer', hex: '#388198' },
      { name: 'Niebla', hex: '#7A9EAD' },
      { name: 'Luz cálida', hex: '#D4AA7F' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],

    // Tipografías del archivo para imprenta
    fonts: [
      { name: 'Area Variable', role: 'Título "Despertador amanecer", ficha técnica y textos' },
      { name: 'Degular', role: 'Bajada en mayúsculas: "Hacé de tu casa un hogar"' },
      { name: 'Louis George Café', role: 'Redes: @bemyhome.oficial' },
    ],

    // Recursos y los fondos en los que se prueban
    resources: [
      { src: 'recursos/logo-bmh.png', label: 'Logo bmh', ratio: 900 / 395 },
      { src: 'recursos/logo-bmh-be-my-home.png', label: 'Logo con bajada', ratio: 900 / 510 },
      { src: 'recursos/icono-instagram.png', label: 'Ícono Instagram', ratio: 1, icon: true },
      { src: 'recursos/icono-web.png', label: 'Ícono web', ratio: 1, icon: true },
    ],
    tones: [
      { name: 'Blanco sobre noche', bg: '#0E1216', fg: '#FFFFFF' },
      { name: 'Cálido sobre azul profundo', bg: '#112E3E', fg: '#D4AA7F' },
      { name: 'Azul profundo sobre claro', bg: '#F1ECE4', fg: '#112E3E' },
      { name: 'Noche sobre luz cálida', bg: '#D4AA7F', fg: '#0E1216' },
    ],
  },

  // Etiquetas de la línea de maquillaje. Los mockups se renderizan con
  // blender/vitae-charm/mockups.py a partir de los PDF de las etiquetas
  'Vitae Charm': {
    base: '/media/obras/packaging-carteleria/vitae-charm/',
    tagline: 'Una línea de maquillaje que se reconoce por el color.',
    hero: { piece: '01', bg: '#f0c3cf', tag: false },

    partsWide: true,
    parts: [
      { piece: '05', label: 'Glow Stick', note: 'Brillo labial. Etiqueta de 8 × 4 cm en rosa intenso, para un roll-on translúcido que deja ver el producto.' },
      { piece: '06', label: 'Highlighter Stick', note: 'Etiqueta de 8 × 3,5 cm en lila, con el nombre en vertical para aprovechar el alto de la barra.' },
      { piece: '07', label: 'Contour Stick', note: 'Contorno facial. Etiqueta de 11 × 4 cm en rosa claro.' },
      { piece: '10', label: 'Blush Stick', note: 'Rubor en barra. Etiqueta de 8,5 × 3 cm en rosa coral.' },
      { piece: '08', label: 'Base 2 en 1', note: 'Base de maquillaje en barra. Etiqueta de 11,5 × 7 cm en marrón que envuelve la tapa, con el nombre en vertical.' },
    ],

    mockups: ['02', '03', '09', '04'],
    mockupRatio: '1',

    // Colores sacados de las etiquetas
    palette: [
      { name: 'Rosa glow', hex: '#EF5A8A' },
      { name: 'Rosa contour', hex: '#F38DA8' },
      { name: 'Coral blush', hex: '#ED7087' },
      { name: 'Lila', hex: '#A876B3' },
      { name: 'Marrón base', hex: '#7A3F10' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
  },

  // Mockups: blender/vitae-charm/mockups.py (escenas brillare y brillare-sola)
  Brillare: {
    base: '/media/obras/packaging-carteleria/brillare/',
    tagline: 'Negro, dorado y lo justo de texto.',
    hero: { piece: '01', bg: '#d9c3ae', tag: false },

    partsWide: true,
    parts: [
      { piece: '03', label: 'Etiqueta', note: 'Etiqueta envolvente de 9,2 × 6,2 cm: franja dorada arriba, isotipo y nombre centrados, y la información del producto en blanco sobre negro.' },
    ],

    mockups: ['01', '02'],
    mockupRatio: '1',

    // Colores sacados de la etiqueta y del tono de la base
    palette: [
      { name: 'Negro', hex: '#000000' },
      { name: 'Dorado', hex: '#C3A038' },
      { name: 'Oro claro', hex: '#D7C255' },
      { name: 'Brillo', hex: '#ECEFB1' },
      { name: 'Tono medio', hex: '#DDAE82' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
  },

  // Sin opciones ni troquel: se cuenta por piezas (frente, dorso, tapa, colgante)
  'Limoncello casero': {
    base: '/media/obras/packaging-carteleria/limoncello-casero/',
    tagline: 'Una etiqueta que se siente hecha a mano, como lo que hay adentro.',
    hero: { piece: '05', bg: '#e4ded6', tag: false },

    parts: [
      { piece: '01', label: 'Frente', note: 'El nombre en caligrafía dorada, Pekín (la cotorra de la familia) entre ramas de limón y el sello "Hecho con amor".' },
      { piece: '02', label: 'Dorso', note: 'Ingredientes, alérgenos (sin T.A.C.C.) y "Producto 100% natural", ordenados para leerse rápido.' },
      { piece: '03', label: 'Tapa', note: 'Sticker redondo con Pekín: la marca se ve también desde arriba.' },
      { piece: '04', label: 'Colgante', note: 'Tarjeta "Hecho con amor" atada al cuello con hilo, el toque de regalo.' },
    ],

    mockups: ['05', '06', '07'],
    mockupRatio: '1',

    // Colores sacados de la etiqueta
    palette: [
      { name: 'Crema', hex: '#EDE1C3' },
      { name: 'Dorado', hex: '#B98A28' },
      { name: 'Limón', hex: '#D9AB4A' },
      { name: 'Licor', hex: '#CBB353' },
      { name: 'Verde cotorra', hex: '#4B5A3D' },
      { name: 'Tinta', hex: '#0B0A11' },
    ],
  },
}
