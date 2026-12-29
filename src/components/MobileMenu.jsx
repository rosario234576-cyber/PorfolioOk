import { useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../projects/categories.js'
import { NETWORKS } from './Connect.jsx'
import { SERVICES } from './ServicesAccordion.jsx'
import './MobileMenu.css'

/*
  Menú de celular: en pantallas angostas reemplaza al menú de píldora y al
  botón de Contacto. Un botón redondo abre una pantalla completa con los
  links grandes (entran en cascada), las categorías de Proyectos en una fila
  que se desliza con el dedo, y Contacto + redes abajo.
  Se cierra con la X, con Esc o al tocar un link.
*/
const LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Servicios', href: '/#servicios', sub: SERVICES },
  { label: 'Reseñas', href: '/#resenas' },
]

export default function MobileMenu({ current }) {
  const [open, setOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    // Con el menú abierto (fondo oscuro) el logo va siempre en blanco
    document.documentElement.classList.add('mnav-open')
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true })
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.documentElement.classList.remove('mnav-open')
    }
  }, [open])

  const close = () => {
    setOpen(false)
    setSubOpen(null)
  }

  return (
    <>
      <button
        type="button"
        className={`mnav__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen((o) => !o)}
      >
        <i />
        <i />
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        className={`mnav${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="mnav__links" aria-label="Menú">
          {LINKS.map((l, i) => {
            const num = <span className="mnav__num">{String(i + 1).padStart(2, '0')}</span>
            if (!l.sub) {
              return (
                <a key={l.label} className="mnav__link" href={l.href} onClick={close} style={{ '--i': i }}>
                  {num}
                  {l.label}
                </a>
              )
            }
            // Con submenú (Servicios): el título despliega la lista
            const isOpen = subOpen === l.label
            const subId = `mnav-sub-${i}`
            return (
              <div key={l.label} className={`mnav__group${isOpen ? ' is-open' : ''}`} style={{ '--i': i }}>
                <button
                  type="button"
                  className="mnav__link"
                  aria-expanded={isOpen}
                  aria-controls={subId}
                  onClick={() => setSubOpen(isOpen ? null : l.label)}
                >
                  {num}
                  {l.label}
                  <span className="mnav__chev" aria-hidden="true" />
                </button>
                <div id={subId} className="mnav__sub" inert={!isOpen}>
                  <ul>
                    {l.sub.map((s) => (
                      <li key={s.name}>
                        <a href={s.href} onClick={close}>
                          {s.name}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a className="mnav__sub-all" href={l.href} onClick={close}>
                        Ver todos los servicios <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            )
          })}
        </nav>

        <div className="mnav__projects" style={{ '--i': LINKS.length }}>
          <p className="mnav__label">Proyectos</p>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <a href={c.href} onClick={close} className={c.slug === current ? 'is-current' : undefined}>
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mnav__bottom" style={{ '--i': LINKS.length + 1 }}>
          <a className="mnav__contact" href="/#contacto" onClick={close}>
            Contacto <span aria-hidden="true">↗</span>
          </a>
          <div className="mnav__social">
            {NETWORKS.map((n) => (
              <a key={n.name} href={n.href} target="_blank" rel="noopener noreferrer">
                {n.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
