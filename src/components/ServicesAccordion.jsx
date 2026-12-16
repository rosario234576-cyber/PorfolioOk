import { useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../projects/categories.js'
import HandCircle from './HandCircle.jsx'
import './ServicesAccordion.css'

/*
  Servicios en grilla de recuadros (3 x 3): uno por cada categoría de Proyectos
  más Gestión de redes, y al final el cuadradito a todos los proyectos. Cada recuadro muestra un trabajo;
  al pasar el mouse empieza a pasar en loop por los proyectos de ese servicio.
  En celular (sin mouse) pasan solos mientras el recuadro está en pantalla.

  TODO: confirmar qué incluye cada servicio y sumar piezas de Edición de video
  (por ahora usa fotografía de producto).
*/
const O = '/media/obras'
// Página de proyectos a la que lleva cada recuadro (Gestión de redes todavía
// no tiene página propia: va a Redes sociales)
const page = (slug) => CATEGORIES.find((c) => c.slug === slug)?.href || '/#servicios'
export const SERVICES = [
  {
    name: 'Branding',
    href: page('branding'),
    includes: ['Logotipo', 'Paleta de color', 'Tipografías', 'Manual de marca'],
    // Manuales de marca: IrazzTech (portada, isotipo, paleta, tipografía, grilla) y Tu Plan Futuro
    images: [
      `${O}/branding/irazztech/01.jpg`,
      `${O}/branding/tu-plan-futuro/logo-04.jpg`,
      `${O}/branding/tu-plan-futuro/logo-06.jpg`,
      `${O}/branding/irazztech/02.jpg`,
      `${O}/branding/irazztech/03.jpg`,
      `${O}/branding/irazztech/04.jpg`,
      `${O}/branding/irazztech/05.jpg`,
    ],
  },
  {
    name: 'Redes sociales',
    href: page('redes-sociales'),
    includes: ['Posteos', 'Historias', 'Carruseles', 'Plantillas'],
    images: [
      `${O}/redes-sociales/electronic-games/01.webp`,
      `${O}/redes-sociales/palanca-store/01.webp`,
      `${O}/redes-sociales/zona-del-verde/01.webp`,
      `${O}/redes-sociales/invesmar/01.webp`,
      `${O}/redes-sociales/irazztech/01.webp`,
    ],
  },
  {
    name: 'Gestión de redes',
    href: page('redes-sociales'),
    includes: ['Calendario', 'Publicación', 'Métricas', 'Meta Ads'],
    images: [
      '/media/Screet de cuenta de redes/CuentasManejadas/ElectronicGames.jpeg',
      '/media/Screet de cuenta de redes/CuentasManejadas/TuplanFuturo.jpeg',
      '/media/Screet de cuenta de redes/CuentasManejadas/Invesmar.jpeg',
      '/media/Screet de cuenta de redes/CuentasManejadas/PiramideDtf.jpeg',
      '/media/Screet de cuenta de redes/CuentasManejadas/Omnitech.jpeg',
    ],
  },
  {
    name: 'Edición de video',
    href: page('video'),
    includes: ['Reels', 'Subtítulos', 'Motion', 'Formato vertical'],
    images: [
      `${O}/fotografia/maximus-gaming/01.webp`,
      `${O}/fotografia/arvel-custom/01.webp`,
      `${O}/fotografia/maximus-gaming/02.webp`,
      `${O}/fotografia/arvel-custom/02.webp`,
    ],
  },
  {
    name: 'Fotografía',
    href: page('fotografia'),
    includes: ['Producto', 'Moda', 'Edición', 'Retoque'],
    images: [
      `${O}/fotografia/arvel-custom/03.webp`,
      `${O}/fotografia/maximus-gaming/03.webp`,
      `${O}/fotografia/arvel-custom/04.webp`,
      `${O}/fotografia/maximus-gaming/04.webp`,
      `${O}/fotografia/arvel-custom/05.webp`,
    ],
  },
  {
    name: 'Packaging',
    href: page('packaging-carteleria'),
    includes: ['Etiquetas', 'Cajas', 'Stickers', 'Mockups'],
    images: [
      '/media/servicios/packaging.jpg',
      `${O}/packaging-carteleria/limoncello-casero/01.webp`,
      `${O}/packaging-carteleria/bmh-despertador-amanecer/01.webp`,
      `${O}/packaging-carteleria/bmh-despertador-amanecer/02.webp`,
    ],
  },
  {
    name: 'Piezas y videos con IA',
    href: page('ia'),
    includes: ['Imágenes con IA', 'Video con IA', 'Dirección de arte', 'Diseño'],
    images: [
      `${O}/ia/invesmar/01.webp`,
      `${O}/ia/tu-plan-futuro/01.webp`,
      `${O}/ia/invesmar/02.webp`,
      `${O}/ia/invesmar/03.webp`,
      `${O}/ia/tu-plan-futuro/03.webp`,
      `${O}/ia/invesmar/06.webp`,
    ],
  },
  {
    name: 'Web',
    href: page('web'),
    includes: ['Diseño', 'Desarrollo', 'Responsive', 'Dominio'],
    // Capturas de página completa (muy altas): se muestran desde arriba
    top: true,
    images: [
      `${O}/web/irazztech-full.webp`,
      `${O}/web/zur-full.webp`,
      `${O}/web/tuplanfuturo-full.webp`,
      `${O}/web/nutritionglobal-full.webp`,
      `${O}/web/inkkstudio-2-full.webp`,
    ],
  },
]

/*
  Último lugar de la grilla: un cuadradito con una flecha que lleva a todos
  los proyectos. Con el mouse encima la flecha sale por la esquina y vuelve a
  entrar. En escritorio abre el menú de Proyectos; en celular va a la primera
  página de Proyectos.
*/
function MoreTile() {
  const onClick = (e) => {
    const toggle = document.querySelector('[data-projects-toggle]')
    // offsetParent null = el menú de píldora está oculto (celular)
    if (toggle && toggle.offsetParent) {
      e.preventDefault()
      toggle.click()
    }
  }
  return (
    <li className="svc-cell">
      <a className="svc-more" href={CATEGORIES[0]?.href || '/#servicios'} onClick={onClick}>
        <span className="svc-more__box" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="svc-more__label">Ver todos los proyectos</span>
      </a>
    </li>
  )
}

const pad = (n) => String(n).padStart(2, '0')


// Cada cuánto cambia de proyecto: con el mouse encima / solo en celular
const HOVER_MS = 650
const AUTO_MS = 1600

function ServiceCard({ service, index, armed }) {
  const { name, includes, images, href, top } = service
  const [idx, setIdx] = useState(0)
  const [hover, setHover] = useState(false)
  const [autoInView, setAutoInView] = useState(false)
  const ref = useRef(null)

  // Celular / sin mouse: loop automático mientras el recuadro se ve
  useEffect(() => {
    const touch = window.matchMedia?.('(hover: none)').matches
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!touch || reduce || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setAutoInView(e.isIntersecting), { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const playing = armed && (hover || autoInView)

  useEffect(() => {
    if (!playing || images.length < 2) return
    const ms = hover ? HOVER_MS : AUTO_MS
    const next = () => setIdx((i) => (i + 1) % images.length)
    // Al entrar el mouse cambia rápido la primera vez, para que se note
    const first = setTimeout(next, hover ? 200 : ms)
    const loop = setInterval(next, ms)
    return () => {
      clearTimeout(first)
      clearInterval(loop)
    }
  }, [playing, hover, images.length])

  return (
    <li className="svc-cell">
    <a
      ref={ref}
      href={href}
      className={`svc-card${playing ? ' is-playing' : ''}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`${name}: ${includes.join(', ')}. Ver proyectos`}
    >
      <span className={`svc-card__media${top ? ' is-top' : ''}`} aria-hidden="true">
        {images.map((src, i) =>
          // Solo la primera carga de entrada; el resto cuando la grilla se acerca
          i === 0 || armed ? (
            <img
              key={src}
              src={encodeURI(src)}
              alt=""
              loading="lazy"
              decoding="async"
              className={i === idx ? 'is-current' : ''}
            />
          ) : null
        )}
      </span>

      {/* Marcas de progreso: cuál proyecto se está viendo */}
      <span className="svc-card__dots" aria-hidden="true">
        {images.map((src, i) => (
          <i key={src} className={i === idx ? 'is-on' : ''} />
        ))}
      </span>

      <span className="svc-card__info" aria-hidden="true">
        <span className="svc-card__num">{pad(index + 1)}</span>
        <span className="svc-card__name">{name}</span>
        <span className="svc-card__includes">
          {includes.map((t, j) => (
            <span key={t} style={{ '--i': j }}>
              {t}
            </span>
          ))}
        </span>
      </span>
    </a>
    </li>
  )
}

export default function ServicesAccordion() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  // Las imágenes extra se cargan recién cuando la grilla se acerca a la pantalla
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!('IntersectionObserver' in window)) return setArmed(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Fila deslizable (celular): con el dedo scrollea sola; con el mouse
  // (vistas de celular en la compu) se arrastra. Si hubo arrastre, el clic
  // no abre el link. Con el dedo queda de respaldo: si el navegador no
  // desliza la fila, la mueve este código (si la desliza, el navegador manda
  // pointercancel y acá no se hace nada).
  useEffect(() => {
    const el = gridRef.current
    let drag = null
    let moved = false

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (el.scrollWidth <= el.clientWidth + 2) return
      drag = { x: e.clientX, y: e.clientY, left: el.scrollLeft }
      moved = false
    }
    const onMove = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!moved) {
        if (Math.abs(dx) < 8) return
        // Gesto más vertical que horizontal: es scroll de la página, no de la fila
        if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) {
          drag = null
          return
        }
      }
      if (!moved) {
        moved = true
        el.classList.add('is-dragging')
        el.setPointerCapture?.(e.pointerId)
      }
      el.scrollLeft = drag.left - dx
    }
    const onUp = () => {
      if (!drag) return
      drag = null
      if (!moved) return
      // Al soltar vuelve el imán: queda alineada a la tarjeta más cercana
      const left = el.scrollLeft
      el.classList.remove('is-dragging')
      el.scrollLeft = left
      const cards = [...el.children]
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0
      const target = cards.reduce(
        (best, c) => {
          const d = Math.abs(c.offsetLeft - pad - left)
          return d < best.d ? { d, x: c.offsetLeft - pad } : best
        },
        { d: Infinity, x: left }
      )
      el.scrollTo({ left: target.x, behavior: 'smooth' })
    }
    const onClick = (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }
    const noNativeDrag = (e) => e.preventDefault()

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    // El navegador tomó el gesto (scroll nativo): sin imán ni arrastre propio
    const onCancel = () => {
      drag = null
      moved = false
      el.classList.remove('is-dragging')
    }

    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onCancel)
    el.addEventListener('click', onClick, true)
    el.addEventListener('dragstart', noNativeDrag)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onCancel)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('dragstart', noNativeDrag)
    }
  }, [])

  // Logo negro mientras está sobre la sección blanca
  useEffect(() => {
    const section = sectionRef.current
    const root = document.documentElement
    let raf = 0
    let light = false
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const logo = document.querySelector('.site-nav__logo')?.getBoundingClientRect()
      const ly = logo ? logo.top + logo.height / 2 : 40
      const onLight = ly > rect.top && ly < rect.bottom
      if (onLight !== light) {
        light = onLight
        root.classList.toggle('nav-on-light', light)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.classList.remove('nav-on-light')
    }
  }, [])

  return (
    <section ref={sectionRef} id="servicios" className="services-acc" aria-labelledby="servicios-title">
      <header className="services-acc__head">
        <h2 id="servicios-title" className="services-acc__title">
          Proyectos <span className="services-acc__amp">&amp;</span>{' '}
          <HandCircle>marcas</HandCircle>
        </h2>
      </header>

      {/* data-lenis-prevent-touch: el scroll suave no toca los gestos táctiles de la fila */}
      <ul ref={gridRef} className="svc-grid" data-lenis-prevent-touch>
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.name} service={s} index={i} armed={armed} />
        ))}
        <MoreTile />
      </ul>

    </section>
  )
}
