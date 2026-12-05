import { useEffect, useRef, useState } from 'react'
import './HandCircle.css'

/*
  Círculo naranja a mano alzada alrededor de una palabra: se escribe como con
  lapicera y cierra cruzando su comienzo.
  - Sin `drawn`: se escribe cada vez que la palabra entra en pantalla (y se
    borra al salir, para volver a verse).
  - Con `drawn`: lo decide quien lo usa (por ejemplo, al iluminarse la palabra).
  - `underline`: en vez del círculo, un subrayado a mano debajo de la palabra.
*/
const CIRCLE =
  'M238 18C188 0 96-2 46 18 6 34-2 68 20 90c30 28 112 30 180 18 58-10 96-34 92-60-4-26-42-38-92-40-26-1-48 0-66 3'
const UNDERLINE = 'M4 14C60 6 130 4 190 8c40 3 76 8 106 4'

export default function HandCircle({ children, drawn, underline = false }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const controlled = drawn !== undefined

  useEffect(() => {
    if (controlled) return
    const el = ref.current
    if (!('IntersectionObserver' in window)) return setInView(true)
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 1,
      rootMargin: '0px 0px -15% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [controlled])

  const on = controlled ? drawn : inView

  return (
    <span ref={ref} className={`hand-circle${underline ? ' is-underline' : ''}${on ? ' is-drawn' : ''}`}>
      {children}
      <svg viewBox={underline ? '0 0 300 20' : '0 0 300 120'} preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d={underline ? UNDERLINE : CIRCLE} />
      </svg>
    </span>
  )
}
