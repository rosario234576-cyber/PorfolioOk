import OBRAS from './obras.json'
import { BRANDS } from './branding.js'
import { VIDEO_COUNT } from './videos.js'
import { AI_VIDEOS } from './aiVideos.js'
import { PUBLISHED_CAMPAIGNS } from './campaigns.js'

/*
  Páginas de Proyectos: una por categoría. Cada una agrupa los trabajos por marca.
  Las imágenes salen de public/media/obras (versiones optimizadas de
  public/media/Trabajos); obras.json guarda rutas y tamaños.
  Para cambiar textos, editar esta lista.
*/
// Campañas oculta por ahora: poner en true para volver a mostrarla en menús y Proyectos
const SHOW_CAMPAIGNS = false

// Piezas de un bloque: las filas y las que pasan por la pantalla ("slides")
export const blockItems = (b) => [...b.rows.flat(), ...(b.slides || [])]

// Todas las piezas de una marca: sueltas y las que van en bloques
export const piecesOf = (g) => [...(g.items || []), ...(g.blocks || []).flatMap(blockItems)]

export const CATEGORIES = [
  {
    // Branding no usa obras.json: cada marca es un caso (src/projects/branding.js)
    slug: 'branding',
    title: 'Branding',
    lead: 'Identidades completas: del boceto al manual de marca. Concepto, logo, paleta, tipografía y aplicaciones.',
  },
  {
    slug: 'redes-sociales',
    title: 'Redes sociales',
    lead: 'Posteos, carruseles y piezas para Instagram y LinkedIn, pensados para que cada marca se reconozca en el feed.',
    apps: ['Photoshop', 'Illustrator', 'Canva'],
  },
  {
    // Campañas con resultados (src/projects/campaigns.js). Solo aparece si hay alguna publicada
    slug: 'campanas',
    title: 'Campañas',
    lead: 'Campañas completas contadas con sus números: el objetivo, lo que hice y los resultados que dejó.',
  },
  {
    // Video tampoco usa obras.json: los reels están en src/projects/videos.js
    slug: 'video',
    title: 'Edición de video',
    lead: 'Reels, ads y contenido social con ritmo, cortes prolijos y ganas de que le den play.',
  },
  {
    slug: 'fotografia',
    title: 'Fotografía',
    lead: 'Fotografía de producto y de moda con edición propia: luz, encuadre y color al servicio de lo que se vende.',
  },
  {
    // Bloques de piezas con su proporción real ("blocks" en obras.json: cada fila es una lista)
    slug: 'carteleria',
    title: 'Cartelería e impresos',
    lead: 'Carteles, roll ups, pantallas, tarjetas y remeras: la marca en el local, en la mano y en la calle.',
  },
  {
    // La URL sigue siendo /packaging-carteleria/ (no romper links)
    slug: 'packaging-carteleria',
    title: 'Packaging',
    lead: 'Cajas, etiquetas y envases: diseño que sale de la pantalla y se toca.',
  },
  {
    // Revistas que se hojean en la página ("magazine" en obras.json; se arman con piezas/revista-water-oceane/armar.py)
    slug: 'editorial',
    title: 'Editorial',
    lead: 'Revistas y publicaciones: grilla, jerarquía e imágenes que dan ganas de pasar la página.',
  },
  {
    // Piezas con imágenes y video generados con IA (piezas en obras.json → "ia"; videos en src/projects/aiVideos.js)
    slug: 'ia',
    title: 'Piezas y videos con IA',
    lead: 'Piezas y videos hechos con ayuda de la IA (Gemini, ChatGPT, Claude, Higgsfield y voz en off con ElevenLabs), con dirección de arte y diseño propios.',
    apps: ['Gemini', 'ChatGPT', 'Claude', 'Higgsfield', 'ElevenLabs'],
  },
  {
    slug: 'web',
    title: 'Web',
    lead: 'Sitios pensados para cada marca, en escritorio y en celular.',
  },
].filter((c) => c.slug !== 'campanas' || (SHOW_CAMPAIGNS && PUBLISHED_CAMPAIGNS.length)).map((c) => {
  if (c.slug === 'campanas') {
    const cover = PUBLISHED_CAMPAIGNS[0].pieces[0]?.src
    return { ...c, href: '/proyectos/campanas/', groups: [], count: PUBLISHED_CAMPAIGNS.length, cover }
  }
  if (c.slug === 'branding') {
    return { ...c, href: `/proyectos/${c.slug}/`, groups: [], count: BRANDS.length, cover: BRANDS[0].logos[0].src }
  }
  if (c.slug === 'video') {
    return { ...c, href: '/proyectos/video/', groups: [], count: VIDEO_COUNT, cover: '/media/obras/fotografia/maximus-gaming/01.webp' }
  }
  const data = OBRAS[c.slug] || []
  const groups = c.slug === 'web' ? data : data.filter((g) => piecesOf(g).length)
  const count = c.slug === 'web' ? groups.length : groups.reduce((n, g) => n + piecesOf(g).length, 0)
  // IA: las historias también cuentan como piezas, y los videos se cuentan aparte
  if (c.slug === 'ia') {
    const pieces = count + groups.reduce((n, g) => n + (g.stories?.length || 0), 0)
    return { ...c, href: '/proyectos/ia/', groups, count: pieces, videos: AI_VIDEOS.length, cover: groups[0]?.items[0]?.src }
  }
  // Editorial: se cuentan revistas, no las dobles páginas de la galería
  if (c.slug === 'editorial') {
    return { ...c, href: '/proyectos/editorial/', groups, count: groups.length, cover: groups[0]?.items[0]?.src }
  }
  const cover = c.slug === 'web' ? groups[0]?.desktop.src : groups[0] && piecesOf(groups[0])[0]?.src
  return { ...c, href: `/proyectos/${c.slug}/`, groups, count, cover }
})

// Ruta → categoría (o null si es la portada)
export function categoryFromPath(path = '/') {
  const m = /^\/proyectos\/([^/]+)\/?$/.exec(path)
  return m ? CATEGORIES.find((c) => c.slug === m[1]) || null : null
}
