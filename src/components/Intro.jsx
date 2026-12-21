import { useEffect, useRef, useState } from 'react'
import './Intro.css'

const CAT_SRC = '/media/icons/inkkstudio-cat.png'
// Silueta lisa del gato (sin detalles internos) para la máscara del relleno
const CAT_MASK = '/media/icons/inkkstudio-cat-silueta.png'

// Tiempo en ms antes de que la intro empiece a salir (el gatito golpea a ~0,95 s)
const HOLD = 1650
// El logo completo tiembla, se apaga el wordmark y el gatito crece (coincide con Intro.css)
const FADE = 620
// El gatito crece en color sólido hasta cubrir toda la pantalla (coincide con Intro.css)
const EXPAND = 1050
// Después de llenar la pantalla, el color se funde y aparece la portada
const REVEAL = 450

// Punto del PNG del gato desde donde crece (centro de la cara, en fracción de la imagen)
const AX = 0.49
const AY = 0.5
// Tamaño base (px) del gatito sólido: se agranda con transform (lo resuelve la GPU)
const BASE = 1080
// Si las imágenes tardan, la apertura arranca igual
const READY_MAX = 900

/*
  Rendimiento (Chrome, Safari, Firefox, Opera, Edge): todo lo que se mueve usa
  solo transform y opacity, que el navegador compone en la GPU sin redibujar.
  Nada de filtros animados ni máscaras que cambian de tamaño cuadro a cuadro.
*/
export default function Intro({ onDone, onLeave }) {
  const [ready, setReady] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const rootRef = useRef(null)
  const fillRef = useRef(null)
  const catRef = useRef(null)

  // Bloquea el scroll y espera a que las imágenes estén decodificadas:
  // así la animación arranca entera y sin saltos
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let done = false
    const go = () => {
      if (done) return
      done = true
      setReady(true)
    }
    const imgs = [...rootRef.current.querySelectorAll('img')]
    const mask = new Image()
    mask.src = CAT_MASK
    imgs.push(mask)
    Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null))).then(go)
    const t = setTimeout(go, READY_MAX)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const timers = []
    let left = false

    // El gatito se infla en color sólido hasta llenar la pantalla
    const expand = () => {
      const root = rootRef.current
      const fill = fillRef.current
      const cat = catRef.current
      if (!root || !fill || !cat) return onDone?.()
      const r = cat.getBoundingClientRect()
      const ax = r.left + AX * r.width
      const ay = r.top + AY * r.height
      // tamaño final: la cara del gato tiene que tapar hasta la esquina más lejana
      const far = Math.hypot(Math.max(ax, innerWidth - ax), Math.max(ay, innerHeight - ay))
      const st = fill.style
      st.left = `${ax - AX * BASE}px`
      st.top = `${ay - AY * BASE}px`
      st.setProperty('--k0', String(r.width / BASE))
      st.setProperty('--k1', String((far * 4.4) / BASE))
      root.classList.add('intro--expand')

      timers.push(
        setTimeout(() => {
          // pantalla llena: se funde y deja ver la portada
          onLeave?.()
          root.classList.add('intro--reveal')
          timers.push(setTimeout(() => onDone?.(), REVEAL))
        }, EXPAND)
      )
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
      timers.forEach(clearTimeout)
      window.removeEventListener('pointerdown', leave)
      window.removeEventListener('keydown', leave)
    }
  }, [ready, onDone, onLeave])

  return (
    <div
      ref={rootRef}
      className={`intro${ready ? '' : ' intro--wait'}${leaving ? ' intro--leaving' : ''}`}
      role="presentation"
    >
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
  )
}
