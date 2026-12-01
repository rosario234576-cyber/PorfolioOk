import { useEffect, useRef, useState } from 'react'
import './AboutMore.css'

/*
  Debajo de Sobre mí: algunos datos en grande y cómo trabajo, en 3 pasos.
  Los números salen de lo que ya dice la web (años, marcas en Marcas que
  confiaron, países y categorías de Proyectos). Para cambiar textos, editar acá.
*/
const STATS = [
  { value: '+3', unit: 'años', label: 'diseñando para marcas reales' },
  { value: '+15', unit: 'marcas', label: 'confiaron su imagen en mí' },
  { value: '2', unit: 'países', label: 'Argentina y Chile' },
  { value: '6', unit: 'disciplinas', label: 'branding, redes, video, foto, packaging y web' },
]

const STEPS = [
  {
    n: '01',
    title: 'Escucho antes de dibujar',
    text: 'Primero entiendo tu negocio, a quién le hablás y qué querés lograr. El diseño arranca con preguntas.',
  },
  {
    n: '02',
    title: 'Diseño un sistema, no una pieza',
    text: 'Colores, letras y reglas que se repiten, para que tu marca se reconozca en cada post, caja o cartel.',
  },
  {
    n: '03',
    title: 'Te entrego todo listo',
    text: 'Archivos para imprenta y redes, versiones del logo y una guía simple para usarlo sin depender de nadie.',
  },
]

export default function AboutMore() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className={`about-more${shown ? ' is-shown' : ''}`} aria-label="Más sobre mí">
      <ul className="about-more__stats">
        {STATS.map((s, i) => (
          <li key={s.unit} className="about-more__stat" style={{ '--i': i }}>
            <span className="about-more__value">
              {s.value}
              <small>{s.unit}</small>
            </span>
            <span className="about-more__label">{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="about-more__how">
        <div className="about-more__head">
          <p className="about-more__eyebrow">Cómo trabajo</p>
          <h3 className="about-more__title">
            De la idea al <span>archivo final.</span>
          </h3>
        </div>
        <ol className="about-more__steps">
          {STEPS.map((s, i) => (
            <li key={s.n} className="about-more__step" style={{ '--i': i + STATS.length }}>
              <span className="about-more__n">{s.n}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <img className="about-more__cat" src="/media/Recursos/favicon-gato.png" alt="" width="96" height="96" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}
