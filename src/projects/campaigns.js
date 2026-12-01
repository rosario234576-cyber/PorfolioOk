/*
  Campañas (/proyectos/campanas/): cada campaña se cuenta con sus resultados.

  Para agregar una campaña, copiar el bloque de ejemplo y completar los datos.
  Campos:
    slug        Identificador para la URL (#ancla). Sin espacios ni tildes.
    brand       Marca (usa su color de brandColors.js)
    name        Nombre de la campaña. Ej: 'Lanzamiento Black Friday'
    year        Año. Ej: '2025'
    period      Duración o fechas. Ej: '4 semanas · nov 2025'
    platforms   Dónde corrió. Ej: ['Instagram', 'Meta Ads', 'LinkedIn']
    objective   Objetivo en una frase. Ej: 'Conseguir leads para seguros de vida'
    challenge   Desafío / punto de partida (1-3 frases)
    approach    Qué hice: estrategia, piezas, segmentación (1-3 frases)
    metrics     Resultados con números reales (se muestran grandes):
                [{ value: '3.2M', label: 'Impresiones' }, { value: '-38%', label: 'Costo por lead' }]
    pieces      Piezas de la campaña (rutas en public/). w y h = tamaño en píxeles:
                [{ src: '/media/...webp', full: '/media/...-full.webp', w: 800, h: 1000 }]
    draft       true = solo se ve en local (npm run dev), no en la web publicada.

  La página de Campañas aparece en el menú cuando hay al menos una campaña
  sin `draft`.
*/

// Ejemplo de estructura con piezas reales de Tu Plan Futuro. Los textos y
// números son marcadores: reemplazarlos por los datos reales y borrar `draft`.
const TPF = '/media/obras/redes-sociales/tu-plan-futuro'

export const CAMPAIGNS = [
  {
    draft: true,
    slug: 'ejemplo-campana',
    brand: 'Tu Plan Futuro',
    name: 'Nombre de la campaña',
    year: '',
    period: '',
    platforms: [],
    objective: '',
    challenge: '',
    approach: '',
    metrics: [
      { value: '—', label: 'Alcance' },
      { value: '—', label: 'Leads' },
      { value: '—', label: 'CTR' },
      { value: '—', label: 'Costo por lead' },
    ],
    pieces: [1, 2, 3, 4].map((n) => ({
      src: `${TPF}/0${n}.webp`,
      full: `${TPF}/0${n}-full.webp`,
      w: 800,
      h: 1000,
    })),
  },
]

// En la web publicada solo van las campañas terminadas
export const PUBLISHED_CAMPAIGNS = CAMPAIGNS.filter((c) => !c.draft || import.meta.env.DEV)
