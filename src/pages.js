import { categoryFromPath } from './projects/categories.js'

/*
  Cada página baja solo su propio código. main.jsx espera el de la ruta actual
  antes de arrancar; mientras tanto ya se ve el HTML prerenderizado.
*/
const home = () => import('./components/Home.jsx')
const project = () => import('./components/ProjectPage.jsx')
const bySlug = {
  branding: () => import('./components/BrandingPage.jsx'),
  campanas: () => import('./components/CampaignPage.jsx'),
  video: () => import('./components/VideoPage.jsx'),
  ia: () => import('./components/AiPage.jsx'),
}

// Archivo de cada página, para que el prerender lo adelante
export const pageFile = (path) => {
  const category = categoryFromPath(path)
  const name = category ? { branding: 'BrandingPage', campanas: 'CampaignPage', video: 'VideoPage', ia: 'AiPage' }[category.slug] || 'ProjectPage' : 'Home'
  return `src/components/${name}.jsx`
}

export const loadPage = async (path) => {
  const category = categoryFromPath(path)
  const load = category ? bySlug[category.slug] || project : home
  return (await load()).default
}
