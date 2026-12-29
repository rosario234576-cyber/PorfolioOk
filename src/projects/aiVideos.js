/*
  Videos de Piezas y videos con IA (/proyectos/ia/), en dos grupos: los de la agencia y los de la inmobiliaria.
  En escritorio se ven todos seguidos; en celular, cada grupo con su título y en 2 columnas.
  Los archivos están en public/media/obras/ia/videos/ (mp4 720×1280 y portada .jpg con el mismo nombre).
  Para sumar uno: copiar el mp4 y su .jpg y agregar una línea en su grupo. El orden de la lista es el de la página.
*/
const V = '/media/obras/ia/videos'
const video = (file, title, tag) => ({ src: `${V}/${file}.mp4`, poster: `${V}/${file}.jpg`, title, tag })

export const AI_VIDEO_GROUPS = [
  {
    id: 'agencia',
    title: 'Inkk Studio',
    kind: 'Agencia',
    items: [
      video('vos-y-yo', 'Vos y yo', 'Servicios'),
      video('mis-servicios', 'Tu marca puede ser buenísima', 'Servicios'),
      video('cinco-atajos', 'Cinco atajos para todos los días', 'Photoshop'),
      video('objetos-inteligentes', 'Objetos inteligentes', 'Photoshop'),
      video('carrusel-continuo', 'Carrusel continuo', 'Photoshop'),
      video('cambiar-color', 'Cambiar el color de un producto', 'Photoshop'),
      video('creador-de-formas', 'Un logo con cinco figuras', 'Illustrator'),
      video('degradado-granulado', 'Degradado con grano', 'Illustrator'),
      video('partes-after-effects', 'Las partes de la pantalla', 'After Effects'),
      video('desenfoque-movimiento', 'Desenfoque de movimiento', 'After Effects'),
      video('numeros-que-cuentan', 'Números que cuentan solos', 'After Effects'),
    ],
  },
  {
    id: 'inmobiliaria',
    title: 'Invesmar',
    kind: 'Inmobiliaria',
    items: [
      video('simulador-hipotecario', 'Simulador hipotecario', 'Invesmar'),
      video('credito-hipotecario', 'Crédito hipotecario', 'Invesmar'),
      video('nuevos-proyectos', 'Vivir en la Quinta Región', 'Invesmar'),
      video('puerto-montt', 'Últimas unidades en Puerto Montt', 'Invesmar'),
      video('proyecto-puerto-montt', 'Un proyecto en Puerto Montt', 'Invesmar'),
      video('invertir-2027', 'Cierra el 2026 invirtiendo', 'Invesmar'),
      video('anuncio-vivir', 'Deja de vivir lejos de todo', 'Invesmar'),
      video('anuncio-invertir', 'Parte el 2027 invirtiendo', 'Invesmar'),
      { src: '/media/obras/ia/invesmar/video-01.mp4', poster: '/media/obras/ia/invesmar/video-01.webp', title: 'Invesmar', tag: 'Campaña' },
    ],
  },
]

// Todos seguidos, en el orden de la página (visor y contador)
export const AI_VIDEOS = AI_VIDEO_GROUPS.flatMap((g) => g.items)
