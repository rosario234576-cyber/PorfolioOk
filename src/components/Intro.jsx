import { useEffect, useRef, useState } from 'react'
import './Intro.css'

const CAT_SRC = '/media/icons/inkkstudio-cat.png'
// Silueta lisa del gato (sin detalles internos) para la máscara del relleno
const CAT_MASK = '/media/icons/inkkstudio-cat-silueta.png'

// Tiempo en ms antes de que la intro empiece a salir (el gatito golpea a ~0,95 s)
const HOLD = 1650
// El logo completo tiembla, se apaga el wordmark y el gatito crece (coincide con Intro.css)
const FADE = 620
// El gatito crece en color sólido hasta cubrir toda la pantalla
const EXPAND = 1050

// Punto del PNG del gato desde donde crece (centro de la cara, en fracción de la imagen)
const AX = 0.49
const AY = 0.5
// Después de llenar la pantalla, el color se funde y aparece la portada
const REVEAL = 450

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

const setMask = (el, { s, x, y }) => {
  const st = el.style
  st.webkitMaskImage = st.maskImage = `url(${CAT_MASK})`
  st.webkitMaskSize = st.maskSize = `${s}px ${s}px`
  st.webkitMaskPosition = st.maskPosition = `${x}px ${y}px`
  st.webkitMaskRepeat = st.maskRepeat = 'no-repeat'
}

export default function Intro({ onDone, onLeave }) {
  const [leaving, setLeaving] = useState(false)
  const rootRef = useRef(null)
  const fillRef = useRef(null)
  const catRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    new Image().src = CAT_MASK // precarga la silueta
    const timers = []
    let raf = 0
    let left = false

    // El gatito se infla en color sólido hasta llenar la pantalla
    const expand = () => {
      const root = rootRef.current
      const fill = fillRef.current
      const cat = catRef.current
      if (!root || !fill || !cat) return onDone?.()
      const r = cat.getBoundingClientRect()
      const s0 = r.width
      const ax = r.left + AX * r.width
      const ay = r.top + AY * r.height
      // tamaño final: la cara del gato tiene que tapar hasta la esquina más lejana
      const far = Math.hypot(Math.max(ax, innerWidth - ax), Math.max(ay, innerHeight - ay))
      const s1 = far * 4.4
      fill.style.display = 'block'
      // fija el gato en su estado final (sin la animación de entrada) para poder apagarlo
      Object.assign(cat.style, { animation: 'none', transform: 'none', filter: 'none', opacity: '1' })

      const start = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - start) / EXPAND)
        const s = s0 + (s1 - s0) * easeInOut(p)
        setMask(fill, { s, x: ax - AX * s, y: ay - AY * s })
        // el gato dibujado se apaga enseguida y queda el sólido creciendo
        cat.style.opacity = String(Math.max(0, 1 - p / 0.08))
        if (p < 1) return (raf = requestAnimationFrame(step))
        // pantalla llena: se funde y deja ver la portada
        onLeave?.()
        root.classList.add('intro--reveal')
        timers.push(setTimeout(() => onDone?.(), REVEAL))
      }
      raf = requestAnimationFrame(step)
    }

    const leave = () => {
      if (left) return
      left = true
      setLeaving(true)
      timers.push(setTimeout(expand, FADE))
    }

    timers.push(setTimeout(leave, HOLD))

    // Click o tecla = saltar intro
    window.addEventListener('pointerdown', leave, { once: true })
    window.addEventListener('keydown', leave, { once: true })

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      window.removeEventListener('pointerdown', leave)
      window.removeEventListener('keydown', leave)
      document.body.style.overflow = ''
    }
  }, [onDone, onLeave])

  return (
    <>
      <div ref={rootRef} className={`intro${leaving ? ' intro--leaving' : ''}`} role="presentation">
        {/* Gatito de color sólido que crece hasta llenar la pantalla */}
        <div ref={fillRef} className="intro__fill" aria-hidden="true" />

        <div className="intro__content">
          <div className="intro__stamp">
            <div className="intro__logo">
              {/* Base invisible que da el tamaño; INKK y STUDIO suben por separado */}
              <img
                className="intro__word intro__word--base"
                src="/media/images/inkkstudio-wordmark-white.png"
                alt="Inkkstudio"
                draggable="false"
              />
              <span className="intro__line intro__line--top" aria-hidden="true">
                <img className="intro__word" src="/media/images/inkkstudio-wordmark-white.png" alt="" draggable="false" />
              </span>
              <span className="intro__line intro__line--bottom" aria-hidden="true">
                <img className="intro__word" src="/media/images/inkkstudio-wordmark-white.png" alt="" draggable="false" />
              </span>
              <img ref={catRef} className="intro__cat" src={CAT_SRC} alt="" draggable="false" />
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
