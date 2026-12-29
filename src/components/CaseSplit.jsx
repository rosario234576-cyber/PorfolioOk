import { useEffect, useRef, useState } from 'react'
import './CaseSplit.css'

const pad = (n) => String(n).padStart(2, '0')
const DEV = import.meta.env.DEV

/*
  Un proyecto (marca) contado dentro de una sola sección.
  Arriba: barra con número, nombre y datos. Abajo, en escritorio, dos columnas:
  a la izquierda la historia queda fija (desafío, qué hice, resultados, ficha)
  mientras a la derecha corren las piezas (children). En celular se apila.

  story: { challenge, approach, results: [{ value, label }] } (src/projects/stories.js)
  lead: pieza a todo el ancho, entre la barra y las columnas (la revista de Editorial)
  metrics: resultados destacados en grande arriba (lo usa Campañas)
*/
export default function CaseSplit({
  id,
  index,
  name,
  accent,
  eyebrow,
  tagline,
  facts = [],
  story = {},
  chips,
  metrics,
  lead,
  extra,
  className = '',
  todoFile = 'src/projects/stories.js',
  children,
}) {
  const storyRef = useRef(null)
  useStickyTop(storyRef)
  const [open, setOpen] = useState(false)
  const long = useOverflow(storyRef, open)
  const facts2 = facts.filter((f) => f.value)
  const results = story.results?.filter((r) => r.value) || []

  return (
    <article id={id} className={`case ${className}`} style={{ '--accent': accent }} aria-labelledby={`${id}-name`}>
      <header className="case__bar">
        <span className="case__num">{pad(index + 1)}</span>
        <div className="case__title">
          {eyebrow && <p className="case__eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-name`} className="case__name">
            {name}
          </h2>
          {tagline && <p className="case__tagline">{tagline}</p>}
        </div>
        {facts2.length > 0 && (
          <dl className="case__facts">
            {facts2.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {metrics?.length > 0 && (
        <ul className="case__metrics" aria-label="Resultados">
          {metrics.map((m) => (
            <li key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </li>
          ))}
        </ul>
      )}

      {lead}

      <div className="case__split">
        <aside
          ref={storyRef}
          id={`${id}-story`}
          className={`case__story${open ? ' is-open' : ''}${long ? ' is-long' : ''}`}
        >
          <StoryBlock title="Desafío" text={story.challenge} file={todoFile} />
          <StoryBlock title="Qué hice" text={story.approach} file={todoFile} />

          {results.length > 0 ? (
            <div className="case__block">
              <h3 className="case__label">Resultados</h3>
              <ul className="case__results">
                {results.map((r) => (
                  <li key={r.label}>
                    <strong>{r.value}</strong>
                    <span>{r.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {extra}

          {chips?.length > 0 && (
            <ul className="case__chips">
              {chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </aside>

        {/* Celular: el texto arranca recortado y se abre/cierra a pedido */}
        {(long || open) && (
          <button
            type="button"
            className="case__more-text"
            aria-expanded={open}
            aria-controls={`${id}-story`}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Leer menos' : 'Leer más'}
            <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
        )}

        <div className="case__body">{children}</div>
      </div>
    </article>
  )
}

/*
  Columna fija: si entra en la pantalla queda pegada arriba; si es más alta,
  baja con la página hasta que se ve su final y recién ahí queda fija (nunca
  se corta ni scrollea por dentro). --story-top = distancia al borde superior.
*/
const TOP = 104 // debajo del menú
function useStickyTop(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return
    const update = () => {
      const top = Math.min(TOP, window.innerHeight - el.offsetHeight - 24)
      el.style.setProperty('--story-top', `${top}px`)
    }
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    update()
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [ref])
}

/*
  En celular la historia se muestra recortada (CSS: max-height). Avisa si el
  texto completo es más alto que el recorte, para mostrar "Leer más".
*/
function useOverflow(ref, open) {
  const [long, setLong] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || open || !('ResizeObserver' in window)) return
    const update = () => setLong(el.scrollHeight > el.clientHeight + 4)
    const ro = new ResizeObserver(update)
    ro.observe(el)
    update()
    return () => ro.disconnect()
  }, [ref, open])
  return long
}

// Un párrafo o varios (array) con su rótulo; vacío → recuadro "Completar" solo en local
function StoryBlock({ title, text, file }) {
  const paras = (Array.isArray(text) ? text : [text]).filter(Boolean)
  if (!paras.length) return DEV ? <Todo title={title} file={file} /> : null
  return (
    <div className="case__block">
      <h3 className="case__label">{title}</h3>
      {paras.map((p) => (
        <p key={p} className="case__text">
          {p}
        </p>
      ))}
    </div>
  )
}

function Todo({ title, file }) {
  return (
    <div className="case__block case__todo" aria-hidden="true">
      <h3 className="case__label">{title}</h3>
      <p>Completar en {file} (solo se ve en local)</p>
    </div>
  )
}
