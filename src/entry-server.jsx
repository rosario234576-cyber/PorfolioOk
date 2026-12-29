import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { loadPage } from './pages.js'
export { pageFile } from './pages.js'
import { CATEGORIES } from './projects/categories.js'

// Páginas que se prerenderizan: portada + una por categoría de Proyectos
export const ROUTES = [
  { path: '/' },
  ...CATEGORIES.map((c) => ({ path: c.href, title: c.title, lead: c.lead })),
]

// Solo se usa en el build para prerenderizar el HTML (SEO / GEO)
export async function render(path = '/') {
  const Page = await loadPage(path)
  return renderToString(
    <StrictMode>
      <App path={path} Page={Page} />
    </StrictMode>
  )
}
