import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles.js'
import App from './App.jsx'
import { loadPage } from './pages.js'
import { startSmoothScroll } from './smoothScroll.js'

const path = window.location.pathname
const Page = await loadPage(path)

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App path={path} Page={Page} />
  </StrictMode>
)

// En producción el HTML viene prerenderizado (SEO): se hidrata.
// En desarrollo el contenedor está vacío: render normal.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}

// Scroll suave de bajada con la rueda
startSmoothScroll()
