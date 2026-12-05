import { useEffect, useRef, useState } from 'react'
import './AboutMore.css'

/*
  Debajo de Sobre mí: una frase con los datos y mi experiencia, marca por marca.
  Los números salen de lo que ya dice la web (años, marcas en Marcas que
  confiaron, países y categorías de Proyectos). Para cambiar textos, editar acá.
*/
// Datos en una frase: los números van en naranja y cuentan desde 0 al aparecer
const STATS_SENTENCE = [
  'Hace ',
  { value: '+3', unit: 'años' },
  ' que diseño para ',
  { value: '+15', unit: 'marcas' },
  ' de ',
  { value: '4', unit: 'países' },
  ', en ',
  { value: '6', unit: 'disciplinas.' },
]

// Experiencia (sale del CV), en orden cronológico: el camino arranca en la
// facultad (al lado de la frase de datos) y baja hasta hoy. `year` = año en que empecé.
// `cat`: gatito que acompaña ese trabajo en el hueco del costado (ver CATS)
const START = {
  year: '2021',
  title: 'Empecé a estudiar Diseño Gráfico',
  text: 'Licenciatura en Diseño Gráfico en la UAI. En 2024 me recibí de técnica y sigo con la licenciatura.',
}

// Gatitos de los huecos del zigzag: parado con la compu y el fachero que señala
const CATS = {
  compu: { src: '/media/images/gato-compu.webp', w: 447, h: 508 },
  fachero: { src: '/media/images/gato-fachero.webp', w: 600, h: 438 },
}

const STEPS = [
  {
    year: '2023',
    brand: 'Electronic Games',
    role: 'Diseño, redes y video',
    place: 'Quito, Ecuador · 2023 – 2025',
    text: 'Catálogos, flyers y gigantografías, redes y Meta Ads: las ventas crecieron un 20% y la cuenta pasó los 4.000 seguidores.',
  },
  {
    year: '2023',
    brand: 'Tu Plan Futuro',
    cat: 'compu',
    role: 'Branding, web y redes',
    place: 'Santiago, Chile · 2023 – hoy',
    text: 'Rediseñé la marca (colores y tipografías) y la web en Shopify: el tráfico subió un 30% en el primer mes.',
  },
  {
    year: '2024',
    brand: 'Grupo Maximus',
    role: 'Diseño, video y redes',
    place: 'Buenos Aires · 2024 – 2025',
    text: 'Piezas y videos para Hot Sale y Cyber Monday, fotografía de producto y contenido grabado con el equipo para lanzamientos.',
  },
  {
    year: '2025',
    brand: 'Invesmar',
    role: 'Diseño y community manager',
    place: 'Santiago, Chile · 2025 – hoy',
    text: 'Campañas de Meta Ads que trajeron más de 1.000 leads en 2 meses, con un 17% de leads calificados. También rediseñé su web.',
  },
  {
    year: '2026',
    brand: 'Todotrabajo.ar',
    cat: 'fachero',
    role: 'Diseñadora gráfica',
    place: 'Buenos Aires · 2026 – hoy',
    text: 'Armé un sistema de plantillas para redes que permite sacar más de 40 piezas por día sin perder la línea visual.',
  },
]

// Cuenta de 0 al número cuando la sección aparece ("+15" cuenta 0 → 15 y deja el "+")
function CountUp({ value, run }) {
  const prefix = value.replace(/\d+/, '')
  const target = parseInt(value.replace(/\D/g, ''), 10) || 0
  const [n, setN] = useState(run ? target : 0)
  useEffect(() => {
    if (!run) return
    let raf = 0
    const start = performance.now()
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 1200)
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  return (
    <>
      {prefix}
      {n}
    </>
  )
}

export default function AboutMore() {
  const ref = useRef(null)
  const stepsRef = useRef(null)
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

  /*
    Camino en zigzag: una curva une los puntos de cada trabajo (que van
    alternando izquierda y derecha) y se dibuja con el scroll. La punta del
    trazo sigue la altura de la pantalla; cada trabajo se enciende cuando el
    camino llega a su punto.
  */
  const svgRef = useRef(null)
  const [lit, setLit] = useState(-1) // índice del último punto alcanzado (0 = inicio)
  useEffect(() => {
    const wrap = stepsRef.current
    const svg = svgRef.current
    const track = svg.querySelector('.about-more__track')
    const draw = svg.querySelector('.about-more__draw')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let pts = []
    let cum = [0] // largo acumulado del camino hasta cada punto
    let total = 0
    let raf = 0

    const build = () => {
      const box = wrap.getBoundingClientRect()
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
      // Por cada punto: su centro y dónde termina el texto de ese bloque
      pts = [...wrap.querySelectorAll('.about-more__dot')].map((d) => {
        const r = d.getBoundingClientRect()
        // El inicio comparte fila con la frase de datos: el camino cruza recién debajo de las dos
        const node = d.parentElement.closest('.about-more__intro') || d.parentElement
        const nr = node.getBoundingClientRect()
        const pb = parseFloat(getComputedStyle(node).paddingBottom) || 0
        return {
          x: r.left + r.width / 2 - box.left,
          y: r.top + r.height / 2 - box.top,
          end: nr.bottom - pb - box.top,
        }
      })
      /*
        De un punto al siguiente: baja recto por el costado del texto (a la
        izquierda, donde está el punto), dobla con una esquina redondeada,
        cruza en horizontal por el hueco entre bloques y vuelve a bajar recto
        hasta el punto siguiente. Así nunca pasa por encima de las letras.
      */
      const R = 22 // radio de las esquinas
      const seg = (a, b) => {
        const y1 = Math.max(a.y, a.end + 14)
        const y2 = Math.max(y1, b.y - 34)
        const hy = (y1 + y2) / 2 // altura del tramo horizontal
        const dir = Math.sign(b.x - a.x)
        const r = Math.min(R, Math.abs(b.x - a.x) / 2, (b.y - a.y) / 4)
        if (!dir || r <= 0) return `L${b.x} ${b.y}`
        return (
          `L${a.x} ${hy - r}Q${a.x} ${hy} ${a.x + dir * r} ${hy}` +
          `L${b.x - dir * r} ${hy}Q${b.x} ${hy} ${b.x} ${hy + r}L${b.x} ${b.y}`
        )
      }
      let d = `M${pts[0].x} ${pts[0].y}`
      cum = [0]
      for (let i = 1; i < pts.length; i++) {
        d += seg(pts[i - 1], pts[i])
        track.setAttribute('d', d)
        cum.push(track.getTotalLength())
      }
      track.setAttribute('d', d)
      draw.setAttribute('d', d)
      total = cum[cum.length - 1] || 1
      draw.style.strokeDasharray = total
      update()
    }

    const update = () => {
      raf = 0
      if (reduce) {
        draw.style.strokeDashoffset = 0
        setLit(pts.length - 1)
        return
      }
      const box = wrap.getBoundingClientRect()
      const head = window.innerHeight * 0.6 - box.top // altura de la punta dentro de la lista
      let len = 0
      let on = -1
      for (let i = 0; i < pts.length; i++) {
        if (head >= pts[i].y) {
          on = i
          len = cum[i]
        }
      }
      if (on >= 0 && on < pts.length - 1) {
        const t = (head - pts[on].y) / (pts[on + 1].y - pts[on].y)
        len = cum[on] + Math.min(1, Math.max(0, t)) * (cum[on + 1] - cum[on])
      }
      draw.style.strokeDashoffset = (total - len).toFixed(1)
      setLit(on)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    build()
    const ro = new ResizeObserver(build)
    ro.observe(wrap)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className={`about-more${shown ? ' is-shown' : ''}`} aria-label="Más sobre mí">
      {/* Datos + experiencia: el camino arranca al lado de la frase de datos y baja en zigzag por cada trabajo */}
      <div ref={stepsRef} className="about-more__how">
        <svg ref={svgRef} className="about-more__svg" aria-hidden="true" preserveAspectRatio="none">
          <path className="about-more__track" />
          <path className="about-more__draw" />
        </svg>

        <div className="about-more__intro">
          {/* Datos en una frase grande, con los números resaltados */}
          <p className="about-more__stats">
            {STATS_SENTENCE.map((part, i) =>
              typeof part === 'string' ? (
                part
              ) : (
                <span key={i} className="about-more__stat">
                  <span className="about-more__value">
                    <span className="visually-hidden">{part.value}</span>
                    <span aria-hidden="true">
                      <CountUp value={part.value} run={shown} />
                    </span>
                  </span>{' '}
                  {part.unit}
                </span>
              )
            )}
          </p>
          <div className={`about-more__start about-more__node${lit >= 0 ? ' is-lit' : ''}`}>
            <span className="about-more__dot" aria-hidden="true" />
            <span className="about-more__n" aria-hidden="true">{START.year}</span>
            <h4>{START.title}</h4>
            <p>{START.text}</p>
          </div>
        </div>

        <ol className="about-more__steps">
          {STEPS.map((s, i) => (
            <li
              key={s.brand}
              className={`about-more__step about-more__node ${i % 2 ? 'is-right' : 'is-left'}${i + 1 <= lit ? ' is-lit' : ''}`}
            >
              <span className="about-more__dot" aria-hidden="true" />
              <span className="about-more__n" aria-hidden="true">{s.year}</span>
              <p className="about-more__place">{s.place}</p>
              <h4>
                {s.brand} <span>{s.role}</span>
              </h4>
              <p>{s.text}</p>
              {s.cat && (
                <span className={`about-more__cat is-${s.cat}`} aria-hidden="true">
                  <img src={CATS[s.cat].src} alt="" width={CATS[s.cat].w} height={CATS[s.cat].h} loading="lazy" decoding="async" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
