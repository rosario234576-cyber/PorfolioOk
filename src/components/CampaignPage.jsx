import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES } from '../projects/categories.js'
import { PUBLISHED_CAMPAIGNS as CAMPAIGNS } from '../projects/campaigns.js'
import { brandColor } from '../projects/brandColors.js'
import CaseSplit from './CaseSplit.jsx'
import { Viewer } from './ProjectPage.jsx'
import './ProjectPage.css'
import './BrandingPage.css'

const pad = (n) => String(n).padStart(2, '0')

/*
  Página de Campañas (/proyectos/campanas/). Cada campaña se cuenta con sus
  resultados arriba, en grande; debajo, la historia fija (objetivo, desafío,
  qué hice) y las piezas. Los datos están en src/projects/campaigns.js.
*/
export default function CampaignPage({ category }) {
  const rootRef = useRef(null)
  const [open, setOpen] = useState(-1)

  // Todas las piezas en orden, para recorrerlas con el visor
  const flat = useMemo(
    () => CAMPAIGNS.flatMap((c) => c.pieces.map((p) => ({ ...p, full: p.full || p.src, brand: `${c.brand} · ${c.name}` }))),
    []
  )

  // Aparición suave al entrar en pantalla (mismo criterio que las otras páginas)
  useEffect(() => {
    const els = rootRef.current.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={rootRef} className="project-page campaign-page" aria-labelledby="project-title">
      <header className="project-page__head">
        <nav className="project-page__crumbs" aria-label="Ruta">
          <a href="/#inicio">Inicio</a>
          <span aria-hidden="true">/</span>
          <span>Proyectos</span>
        </nav>
        <h1 id="project-title" className="project-page__title">
          {category.title}
        </h1>
        <p className="project-page__lead">{category.lead}</p>
        <p className="project-page__count">
          {CAMPAIGNS.length} {CAMPAIGNS.length === 1 ? 'campaña' : 'campañas'} · con resultados
        </p>

        <ul className="project-page__tabs">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <a
                href={c.href}
                className={c.slug === category.slug ? 'is-current' : undefined}
                aria-current={c.slug === category.slug ? 'page' : undefined}
              >
                {c.title}
              </a>
            </li>
          ))}
        </ul>

        <p className="brand-index__hint" aria-hidden="true">
          Deslizá para ver más marcas <span>→</span>
        </p>
        <ol className="brand-index">
          {CAMPAIGNS.map((c, i) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} style={{ '--accent': brandColor(c.brand) }}>
                <span className="brand-index__num">{pad(i + 1)}</span>
                <span className="brand-index__name">{c.name}</span>
                <span className="brand-index__sector">{c.brand}</span>
              </a>
            </li>
          ))}
        </ol>
      </header>

      {CAMPAIGNS.map((c, ci) => {
        const first = flat.findIndex((f) => f.src === c.pieces[0]?.src)
        return (
          <CaseSplit
            key={c.slug}
            id={c.slug}
            index={ci}
            name={c.name}
            accent={brandColor(c.brand)}
            eyebrow={c.brand}
            tagline={c.objective}
            facts={[
              { label: 'Período', value: c.period },
              { label: 'Año', value: c.year },
            ]}
            metrics={c.metrics}
            story={{ challenge: c.challenge, approach: c.approach }}
            chips={c.platforms}
            todoFile="src/projects/campaigns.js"
          >
            <ul className="case-gallery case-gallery--grid">
              {c.pieces.map((p, j) => (
                <li key={p.src} data-reveal>
                  <button type="button" onClick={() => setOpen(first + j)} aria-label={`Ver en grande: ${c.name}, pieza ${j + 1}`}>
                    <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" />
                  </button>
                </li>
              ))}
            </ul>
          </CaseSplit>
        )
      })}

      {open >= 0 && <Viewer items={flat} index={open} onChange={setOpen} onClose={() => setOpen(-1)} />}
    </section>
  )
}
