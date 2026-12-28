import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES } from '../projects/categories.js'
import { AI_VIDEOS, AI_VIDEO_GROUPS } from '../projects/aiVideos.js'
import AppList from './AppList.jsx'
import { Viewer } from './ProjectPage.jsx'
import { Phone, VideoViewer } from './VideoPage.jsx'
import './ProjectPage.css'
import './BrandingPage.css'
import './CaseSplit.css'
import './VideoPage.css'
import './AiPage.css'

/*
  Página de Piezas y videos con IA (/proyectos/ia/).
  Primero todos los videos (un clic los abre con sonido) y después todas las
  piezas, posts e historias mezclados. En celular los videos van en 2 columnas,
  separados en agencia e inmobiliaria.
  Videos: src/projects/aiVideos.js. Piezas: obras.json → "ia".
*/
const FIRST = 15 // piezas a la vista antes de "Ver las N": filas completas de a 5 y de a 3

// Mezcla las listas repartiendo cada una a lo largo de todo el conjunto
const mix = (lists) =>
  lists
    .flatMap((l) => l.map((it, i) => ({ it, at: (i + 0.5) / l.length })))
    .sort((a, b) => a.at - b.at)
    .map((x) => x.it)

export default function AiPage({ category }) {
  const rootRef = useRef(null)
  const [video, setVideo] = useState(-1)
  const [piece, setPiece] = useState(-1)
  const [all, setAll] = useState(false)

  const pieces = useMemo(
    () => mix(category.groups.flatMap((g) => [g.items, g.stories || []].map((l) => l.map((it) => ({ ...it, brand: g.brand }))))),
    [category]
  )
  const shown = all ? pieces : pieces.slice(0, FIRST)
  const videos = AI_VIDEOS.map((v, i) => ({ ...v, label: `${v.title} · ${i + 1} / ${AI_VIDEOS.length}` }))

  // Aparición suave al entrar en pantalla (también las que se suman con "Ver las N")
  useEffect(() => {
    const els = rootRef.current.querySelectorAll('[data-reveal]:not(.is-in)')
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
  }, [all])

  return (
    <section ref={rootRef} className="project-page video-page ai-page" aria-labelledby="project-title">
      <header className="project-page__head">
        <nav className="project-page__crumbs" aria-label="Ruta">
          <a href="/#inicio">Inicio</a>
          <span aria-hidden="true">/</span>
          <span>Proyectos</span>
        </nav>
        <h1 id="project-title" className="project-page__title">
          {category.title}
        </h1>
        {/* La bajada completa (categories.js) queda para buscadores; acá las apps van con su logo */}
        <p className="project-page__lead">Piezas y videos hechos con ayuda de la IA, con dirección de arte y diseño propios.</p>
        <AppList apps={category.apps} />
        <p className="project-page__count">
          {videos.length} videos · {pieces.length} piezas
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
      </header>

      <article id="videos" className="case" aria-labelledby="videos-name">
        <header className="case__bar">
          <span className="case__num">01</span>
          <div className="case__title">
            <p className="case__eyebrow">Tocá uno para verlo con sonido</p>
            <h2 id="videos-name" className="case__name">
              Videos
            </h2>
          </div>
        </header>
        <div className="case__body">
          <div className="ai-videos">
            {AI_VIDEO_GROUPS.map((g) => (
              <div key={g.id} className="ai-videos__group">
                <h3 className="ai-videos__brand">
                  {g.title} <span>{g.kind}</span>
                </h3>
                <ul className="ai-videos__list">
                  {g.items.map((v) => {
                    const i = AI_VIDEOS.indexOf(v)
                    return (
                      <li key={v.src} data-reveal style={{ '--d': `${(i % 6) * 60}ms` }}>
                        <Phone src={v.src} poster={v.poster} label={v.title} onOpen={() => setVideo(i)} />
                        <p className="ai-videos__title">
                          {v.title}
                          <span>{v.tag}</span>
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </article>

      <article id="piezas" className="case" aria-labelledby="piezas-name">
        <header className="case__bar">
          <span className="case__num">02</span>
          <div className="case__title">
            <p className="case__eyebrow">Posts e historias</p>
            <h2 id="piezas-name" className="case__name">
              Piezas
            </h2>
          </div>
        </header>
        <ul className="case-gallery case-gallery--grid ai-pieces">
          {shown.map((it, i) => (
            <li key={it.src} data-reveal>
              <button type="button" onClick={() => setPiece(i)} aria-label={`Ver en grande: ${it.brand}, pieza ${i + 1}`}>
                <img src={it.src} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
        {!all && pieces.length > FIRST && (
          <button type="button" className="case-more" onClick={() => setAll(true)}>
            Ver las {pieces.length} piezas <span aria-hidden="true">↓</span>
          </button>
        )}
      </article>

      {video >= 0 && (
        <VideoViewer
          item={videos[video]}
          onClose={() => setVideo(-1)}
          onNav={(d) => setVideo((i) => (i + d + videos.length) % videos.length)}
        />
      )}
      {piece >= 0 && <Viewer items={pieces} index={piece} onChange={setPiece} onClose={() => setPiece(-1)} />}
    </section>
  )
}
