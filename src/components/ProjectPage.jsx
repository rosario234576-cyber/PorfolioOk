import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, blockItems, piecesOf } from '../projects/categories.js'
import { pic, rowSizes, GRID, SPREADS } from '../pic.js'
import { brandColor } from '../projects/brandColors.js'
import AppList from './AppList.jsx'
import CaseSplit from './CaseSplit.jsx'
import { storyFor } from '../projects/stories.js'
import { PACKAGING_CASES } from '../projects/packaging.js'
import PackagingCase from './PackagingCase.jsx'
import { MAGAZINES } from '../projects/editorial.js'
import TracingGrid, { GridDetail } from './TracingGrid.jsx'
import { ADS_ANALYZER } from '../projects/adsAnalyzer.js'

// Piezas que se ven en cada caso: hasta 3 filas de 3, siempre filas completas
// (con 7 piezas se ven 6). El resto se recorre con el visor.
const COLS = 3
const shownCount = (n) => (n < COLS ? n : Math.min(COLS * 3, n - (n % COLS)))

// Proporción más común de las piezas de una marca (mediana de ancho / alto).
// La grilla usa esa proporción para todas, así las columnas terminan parejas.
const ratioOf = (items) => {
  const r = items.map((it) => it.w / it.h).sort((a, b) => a - b)
  return r[Math.floor(r.length / 2)] || 0.8
}

// Ficha de la barra del caso: rol y año
export const factsFor = (story) => [
  { label: 'Rol', value: story.role },
  { label: 'Año', value: story.year },
]

// "Tu Plan Futuro · Impresos" → "tu-plan-futuro-impresos" (anclas del índice)
export const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/*
  Página de una categoría de Proyectos (/proyectos/<slug>/).
  Arriba: título, bajada y acceso a las otras categorías.
  Abajo: un caso por marca (CaseSplit): la historia fija a la izquierda y las
  piezas a la derecha; al tocar una pieza se abre en grande (visor con flechas
  y Esc). Web muestra cada sitio en escritorio y celular.
*/
export default function ProjectPage({ category }) {
  const rootRef = useRef(null)

  // Todas las piezas en el orden en que se ven (mockups y después archivos
  // para imprenta), para recorrerlas con el visor
  const flat = useMemo(
    () =>
      category.slug === 'web'
        ? []
        : category.groups.flatMap((g) =>
            [...g.items.filter((it) => !it.print), ...g.items.filter((it) => it.print), ...(g.stories || []), ...(g.blocks || []).flatMap(blockItems)].map((it) => ({
              ...it,
              brand: g.brand,
            }))
          ),
    [category]
  )
  const indexOf = (src) => flat.findIndex((f) => f.src === src)
  const [open, setOpen] = useState(-1)

  // Las piezas aparecen suave al entrar en pantalla
  useEffect(() => {
    const root = rootRef.current
    const els = root.querySelectorAll('[data-reveal]')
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
  }, [category])

  return (
    <section ref={rootRef} className="project-page" aria-labelledby="project-title">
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
        <AppList apps={category.apps} />
        <p className="project-page__count">
          {category.slug === 'web'
            ? `${category.count} sitios`
            : category.slug === 'editorial'
            ? `${category.count} ${category.count === 1 ? 'revista' : 'revistas'} para hojear`
            : `${category.count} piezas · ${category.groups.length} ${category.groups.length === 1 ? 'marca' : 'marcas'}`}
        </p>

        {/* Otras categorías */}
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

        {/* Índice de marcas (igual que en Branding) */}
        <p className="brand-index__hint" aria-hidden="true">
          Deslizá para ver más marcas <span>→</span>
        </p>
        <ol className="brand-index">
          {category.groups.map((g, i) => (
            <li key={g.brand}>
              <a href={`#${slugify(g.brand)}`} style={{ '--accent': brandColor(g.brand) }}>
                <span className="brand-index__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="brand-index__name">{g.brand}</span>
                <span className="brand-index__sector">
                  {category.slug === 'web' ? 'Sitio web' : g.magazine ? 'Revista' : `${piecesOf(g).length} ${piecesOf(g).length === 1 ? 'pieza' : 'piezas'}`}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </header>

      {category.slug === 'web' ? (
        category.groups.map((site, si) => (
          <CaseSplit
            key={site.brand}
            id={slugify(site.brand)}
            index={si}
            name={site.brand}
            accent={brandColor(site.brand)}
            className="site-case"
            facts={factsFor(storyFor(category.slug, site.brand))}
            story={storyFor(category.slug, site.brand)}
            chips={storyFor(category.slug, site.brand).tools}
          >
            <div className="site-card__devices" data-reveal>
              {/* Escritorio: la captura completa baja sola al pasar el mouse */}
              <div className="site-card__browser">
                <span className="site-card__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <div className="site-card__viewport">
                  <img
                    {...pic(site.desktop, '(max-width: 760px) 80vw, 570px')}
                    alt={`Sitio web de ${site.brand} en escritorio`}
                    width={site.desktop.w}
                    height={site.desktop.h}
                    loading="lazy"
                    decoding="async"
                    style={{ '--scroll': `${Math.max(0, 1 - 1 / (site.desktop.h / site.desktop.w / 0.625))}` }}
                  />
                </div>
              </div>
              {/* Celular */}
              <div className="site-card__phone">
                <div className="site-card__phone-screen">
                  <img
                    src={site.mobile.src}
                    alt={`Sitio web de ${site.brand} en celular`}
                    width={site.mobile.w}
                    height={site.mobile.h}
                    loading="lazy"
                    decoding="async"
                    style={{ '--scroll': `${Math.max(0, 1 - 1 / (site.mobile.h / site.mobile.w / 2.05))}` }}
                  />
                </div>
              </div>
            </div>
            {/* Sitio navegable ("demo" en obras.json): se abre en otra pestaña */}
            {site.demo && (
              <a className="site-visit" href={site.demo} target="_blank" rel="noopener">
                Navegala por acá <span aria-hidden="true">↗</span>
              </a>
            )}
          </CaseSplit>
        ))
      ) : (
        category.groups.map((g, gi) => {
          // Casos de Packaging con opciones, cambios y sistema (src/projects/packaging.js)
          if (category.slug === 'packaging-carteleria' && PACKAGING_CASES[g.brand]) {
            return <PackagingCase key={g.brand} group={g} data={PACKAGING_CASES[g.brand]} index={gi} />
          }
          const story = storyFor(category.slug, g.brand)
          // Archivos para imprenta (troqueles, "print": true en obras.json) van en
          // un bloque aparte, como los bloques de Branding
          const pieces = g.items.filter((it) => !it.print)
          const prints = g.items.filter((it) => it.print)
          const shown = pieces.slice(0, shownCount(pieces.length))
          return (
            <CaseSplit
              key={g.brand}
              id={slugify(g.brand)}
              index={gi}
              name={g.brand}
              accent={brandColor(g.brand)}
              eyebrow={story.eyebrow}
              facts={factsFor(story)}
              story={story}
              chips={category.slug === 'ia' ? story.tools : undefined}
              lead={g.magazine && <Magazine src={g.magazine} name={g.brand} />}
            >
              {/* Videos verticales (Piezas y videos con IA): se reproducen solos y sin sonido */}
              {g.videos?.length > 0 && (
                <div className="case-videos">
                  <h3 className="brand-case__label">
                    Video <span>{g.videos.length}</span>
                  </h3>
                  <ul className="case-videos__list">
                    {g.videos.map((v) => (
                      <li key={v.src} data-reveal>
                        <AutoVideo video={v} label={`Video de ${g.brand}`} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(g.videos?.length > 0 || g.stories?.length > 0) && (
                <h3 className="brand-case__label">
                  Posts <span>{pieces.length}</span>
                </h3>
              )}
              {prints.length > 0 && (
                <h3 className="brand-case__label">
                  Mockups <span>{pieces.length}</span>
                </h3>
              )}
              {MAGAZINES[g.brand] && <MagazineNotes data={MAGAZINES[g.brand]} name={g.brand} />}
              {g.magazine && (
                <h3 className="brand-case__label">
                  Dobles páginas <span>{pieces.length}</span>
                </h3>
              )}
              {/* Cartelería: bloques con filas; en cada fila las piezas van a la misma altura */}
              {g.blocks?.map((b) => (
                <div key={b.title} className="case-rows">
                  <h3 className="brand-case__label">
                    {b.title} <span>{blockItems(b).length}</span>
                  </h3>
                  {b.screen && <StoryScreen screen={b.screen} slides={b.slides} onOpen={(it) => setOpen(indexOf(it.src))} />}
                  {b.rows.map((row) => (
                    <ul key={row[0].src}>
                      {row.map((it) => (
                        <li key={it.src} data-reveal style={{ flexGrow: it.w / it.h }}>
                          <button type="button" onClick={() => setOpen(indexOf(it.src))} aria-label={`Ver en grande: ${g.brand}, ${it.label}`}>
                            <img {...pic(it, rowSizes(it, row))} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
                          </button>
                          <p>{it.label}</p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              ))}
              {pieces.length > 0 && <ul
                className={`case-gallery case-gallery--grid${g.magazine ? ' case-gallery--spreads' : ''}`}
                style={{ '--ratio': ratioOf(pieces) }}
              >
                {shown.map((it, j) => (
                  <li key={it.src} data-reveal>
                    <button
                      type="button"
                      onClick={() => setOpen(indexOf(it.src))}
                      aria-label={`Ver en grande: ${g.brand}, pieza ${j + 1}`}
                    >
                      <img {...pic(it, g.magazine ? SPREADS : GRID)} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
                    </button>
                  </li>
                ))}
              </ul>}
              {pieces.length > shown.length && (
                <button type="button" className="case-more" onClick={() => setOpen(indexOf(pieces[shown.length].src))}>
                  Ver las {pieces.length} piezas <span aria-hidden="true">→</span>
                </button>
              )}
              {/* Historias (9:16): dos filas y el resto en el visor */}
              {g.stories?.length > 0 && (
                <div className="case-stories">
                  <h3 className="brand-case__label">
                    Historias <span>{g.stories.length}</span>
                  </h3>
                  <ul className="case-gallery case-gallery--grid" style={{ '--ratio': ratioOf(g.stories) }}>
                    {g.stories.slice(0, 6).map((it, j) => (
                      <li key={it.src} data-reveal>
                        <button
                          type="button"
                          onClick={() => setOpen(indexOf(it.src))}
                          aria-label={`Ver en grande: ${g.brand}, historia ${j + 1}`}
                        >
                          <img {...pic(it, GRID)} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  {g.stories.length > 6 && (
                    <button type="button" className="case-more" onClick={() => setOpen(indexOf(g.stories[6].src))}>
                      Ver las {g.stories.length} historias <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              )}
              {prints.length > 0 && (
                <div className="case-print">
                  <h3 className="brand-case__label">
                    Archivo para imprenta <span>Troquel</span>
                  </h3>
                  <ul className="case-gallery case-gallery--grid case-gallery--print" style={{ '--ratio': ratioOf(prints) }}>
                    {prints.map((it, j) => (
                      <li key={it.src} data-reveal>
                        <button
                          type="button"
                          onClick={() => setOpen(indexOf(it.src))}
                          aria-label={`Ver en grande: ${g.brand}, archivo para imprenta ${j + 1}`}
                        >
                          <img {...pic(it, GRID)} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CaseSplit>
          )
        })
      )}

      {/* Plataforma web propia: el analizador de campañas (va después de los sitios) */}
      {category.slug === 'web' && <AdsAnalyzerCase index={category.groups.length} />}

      {open >= 0 && <Viewer items={flat} index={open} onChange={setOpen} onClose={() => setOpen(-1)} />}
    </section>
  )
}

// Analizador de campañas Ads (Invesmar): lista de secciones que se abren al
// tocarlas, cada una con su captura y qué hace
function AdsAnalyzerCase({ index }) {
  const a = ADS_ANALYZER
  const [open, setOpen] = useState(0)
  return (
    <CaseSplit
      id={slugify(a.name)}
      index={index}
      name={a.name}
      accent={brandColor('Invesmar')}
      eyebrow={a.eyebrow}
      facts={a.facts}
      story={a.story}
      chips={a.tools}
      className="ads-case"
    >
      <h3 className="brand-case__label">
        Secciones <span>{a.sections.length}</span>
      </h3>
      <ul className="ads-sections">
        {a.sections.map((s, i) => {
          const isOpen = open === i
          return (
            <li key={s.slug} className={isOpen ? 'is-open' : undefined}>
              <button
                type="button"
                className="ads-sections__head"
                aria-expanded={isOpen}
                aria-controls={`ads-${s.slug}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="ads-sections__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ads-sections__title">{s.title}</span>
                <span className="ads-sections__icon" aria-hidden="true" />
              </button>
              <div id={`ads-${s.slug}`} className="ads-sections__body" hidden={!isOpen}>
                <p>{s.text}</p>
                {s.shot && (
                  <img
                    src={s.shot.src}
                    alt={`Plataforma Ads, sección ${s.title}`}
                    width={s.shot.w}
                    height={s.shot.h}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
            </li>
          )
        })}
      </ul>
      <h3 className="brand-case__label">
        Para que la IA no invente <span>{a.guards.length}</span>
      </h3>
      <ul className="ads-guards">
        {a.guards.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </CaseSplit>
  )
}

// Cómo está hecha la revista: la grilla en un calco y las decisiones de diseño
function MagazineNotes({ data, name }) {
  return (
    <>
      <div className="mag-grid">
        <h3 className="brand-case__label">La grilla</h3>
        {data.intro.map((t) => (
          <p key={t} className="brand-case__text">
            {t}
          </p>
        ))}
        <TracingGrid grid={data.grid} name={name} />
        <dl className="calco-specs">
          {data.specs.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <strong>{s.value}</strong>
                <span>{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
        <GridDetail grid={data.grid} note={data.detailNote} />
      </div>
      <div>
        <h3 className="brand-case__label">Cómo está pensada</h3>
        <ul className="mag-details">
          {data.details.map((d) => (
            <li key={d.title} data-reveal>
              <img src={d.src} alt="" width={900} height={600} loading="lazy" decoding="async" />
              <h4>{d.title}</h4>
              <p>{d.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

// Revista que se hojea (página aparte dentro de un iframe, se carga al acercarse)
function Magazine({ src, name }) {
  return (
    <div className="case-magazine" data-reveal>
      <iframe src={src} title={`Revista ${name} para hojear`} loading="lazy" allow="fullscreen" />
    </div>
  )
}

// Monitor vertical (render 3D) donde las historias van pasando de abajo hacia
// arriba. "screen" en obras.json dice dónde cae la pantalla dentro de la foto, en %.
// Con el mouse o el foco encima se frena; al tocarla se abre la historia en grande.
function StoryScreen({ screen, slides, onOpen }) {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const n = slides.length

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // Después de la última va una copia de la primera; al llegar ahí vuelve al principio sin que se note
  useEffect(() => {
    if (i === n) {
      const t = setTimeout(() => setI(0), 900)
      return () => clearTimeout(t)
    }
    if (paused || !visible) return
    const t = setTimeout(() => setI(i + 1), 2600)
    return () => clearTimeout(t)
  }, [i, n, paused, visible])

  const now = slides[i % n]
  return (
    <div ref={ref} className="story-screen">
      <img src={screen.src} alt="" width={screen.w} height={screen.h} loading="lazy" decoding="async" />
      <button
        type="button"
        style={{ left: `${screen.x}%`, top: `${screen.y}%`, width: `${screen.sw}%`, height: `${screen.sh}%` }}
        onClick={() => onOpen(now)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label={`Ver en grande: ${now.label}`}
      >
        <span style={{ transform: `translateY(-${i * 100}%)`, transition: i === 0 ? 'none' : undefined }}>
          {[...slides, slides[0]].map((s, k) => (
            <img key={k} src={s.src} alt="" loading="lazy" decoding="async" />
          ))}
        </span>
      </button>
    </div>
  )
}

// Video vertical que se reproduce solo mientras se ve (sin sonido, en loop)
function AutoVideo({ video, label }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {})
      else el.pause()
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      className="case-videos__video"
      src={video.src}
      poster={video.poster}
      width={video.w}
      height={video.h}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  )
}

// Visor a pantalla completa: flechas, Esc y clic afuera para cerrar
// (también lo usa la página de Branding)
export function Viewer({ items, index, onChange, onClose }) {
  const item = items[index]
  const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange])
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [go, onClose])

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={`${item.brand}, pieza ${index + 1} de ${items.length}`} onClick={onClose}>
      <img
        key={item.full}
        className="viewer__img"
        src={item.full}
        alt={`${item.brand}, pieza ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
      />
      <p className="viewer__caption" onClick={(e) => e.stopPropagation()}>
        {item.brand} · {index + 1} / {items.length}
      </p>
      <button ref={closeRef} type="button" className="viewer__close" onClick={onClose} aria-label="Cerrar">
        ✕
      </button>
      <button
        type="button"
        className="viewer__nav viewer__nav--prev"
        onClick={(e) => {
          e.stopPropagation()
          go(-1)
        }}
        aria-label="Anterior"
      >
        ←
      </button>
      <button
        type="button"
        className="viewer__nav viewer__nav--next"
        onClick={(e) => {
          e.stopPropagation()
          go(1)
        }}
        aria-label="Siguiente"
      >
        →
      </button>
    </div>
  )
}
