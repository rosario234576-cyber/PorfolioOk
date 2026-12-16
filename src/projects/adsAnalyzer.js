/*
  Caso "Analizador de campañas Ads" (página Web, al final de los sitios).
  Plataforma propia para Invesmar: https://plataforma-ads-invesmar.vercel.app
  (privada, con login). Las capturas no muestran datos personales de leads.
  Sin datos de leads ni números internos del cliente.
*/
export const ADS_ANALYZER = {
  name: 'Analizador de campañas Ads',
  eyebrow: 'Plataforma web con IA · Invesmar',
  facts: [
    { label: 'Rol', value: 'Idea, diseño y desarrollo' },
    { label: 'Año', value: '2026' },
  ],
  story: {
    challenge:
      'El gasto de las campañas estaba en Meta Ads y los contactos en una planilla de Google. Saber qué anuncio traía clientes de verdad, y no solo formularios, llevaba horas de cruzar datos a mano.',
    approach: [
      'Una app propia, instalable en el celular, que junta la planilla de leads con Meta Ads y calcula el costo por lead y por lead calificado de cada campaña, conjunto y anuncio.',
      'Encima, un analista con IA: cada mañana lee los números, explica qué está pasando y propone cambios que se aplican en Meta con un toque, siempre con confirmación.',
    ],
    results: [
      { value: 'Cada mañana', label: 'Análisis con IA y aviso al celular' },
      { value: '1 toque', label: 'Para aplicar un cambio en Meta' },
    ],
  },
  tools: ['Next.js', 'Supabase', 'Meta Ads', 'Gemini', 'Claude', 'ChatGPT'],
  // Secciones de la plataforma (lista desplegable). shot = captura en
  // public/media/obras/web/plataforma-ads/ (sin datos personales de leads)
  sections: [
    { slug: 'panel', shot: { src: '/media/obras/web/plataforma-ads/panel.webp', w: 800, h: 708 }, title: 'Panel', text: 'Ocho indicadores (leads, calificados, gasto, costo por lead y por calificado), gráfico diario, campañas, alertas y comparación con el período anterior.' },
    { slug: 'leads', shot: { src: '/media/obras/web/plataforma-ads/leads.webp', w: 800, h: 708 }, title: 'Leads', text: 'Todos los contactos de la planilla con búsqueda y filtros por estado, campaña y responsable. Cada lead tiene su ficha con el anuncio del que vino y su historial.' },
    { slug: 'meta-ads', shot: { src: '/media/obras/web/plataforma-ads/meta-ads.webp', w: 800, h: 708 }, title: 'Meta Ads', text: 'Rendimiento de cada campaña, conjunto y anuncio: gasto, alcance, clics y leads, actualizado cada hora.' },
    { slug: 'analista', shot: { src: '/media/obras/web/plataforma-ads/analista.webp', w: 800, h: 708 }, title: 'Analista IA', text: 'Elige un período y la IA devuelve un resumen, hallazgos en seis secciones y hasta seis recomendaciones con sus números.' },
    { slug: 'optimizador', shot: { src: '/media/obras/web/plataforma-ads/optimizador.webp', w: 800, h: 708 }, title: 'Optimizador', text: 'Cada recomendación con el problema, el cambio propuesto, el resultado esperado, el riesgo y la confianza. Se acepta, se rechaza o se aplica en Meta con confirmación.' },
    { slug: 'asistente', shot: { src: '/media/obras/web/plataforma-ads/asistente.webp', w: 800, h: 708 }, title: 'Asistente', text: 'Un chat que responde preguntas con datos reales ("¿cuántos leads entraron ayer?") y muestra qué consultó para responder.' },
    { slug: 'reportes', shot: { src: '/media/obras/web/plataforma-ads/reportes.webp', w: 800, h: 708 }, title: 'Reportes', text: 'Siete tipos de reporte, con exportación a Excel y PDF.' },
    { slug: 'notificaciones', shot: { src: '/media/obras/web/plataforma-ads/notificaciones.webp', w: 800, h: 708 }, title: 'Notificaciones', text: 'Avisos en la app y en el celular: leads nuevos, alertas de campañas y cada sugerencia de la IA.' },
    { slug: 'configuracion', shot: { src: '/media/obras/web/plataforma-ads/configuracion.webp', w: 800, h: 708 }, title: 'Configuración', text: 'Conexiones, criterios de calificación, alertas, límites de seguridad (±20 % y 24 h entre cambios) y usuarios con roles.' },
  ],
  // Cómo se cuida que la IA no invente
  guards: [
    'Los números los calcula el servidor, no la IA: la IA solo interpreta.',
    'La IA nunca ve nombres, teléfonos ni correos de los leads.',
    'Cada recomendación se valida antes de mostrarse y todo queda registrado.',
  ],
}
