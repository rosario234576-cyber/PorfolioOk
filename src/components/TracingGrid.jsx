import { useEffect, useRef, useState } from 'react'
import './TracingGrid.css'

// Dónde queda el calco cuando está levantado (en % del ancho de la página)
const LIFTED = { x: 30, y: -9, r: 6 }
const HOME = { x: 0, y: 0, r: 0 }
const SNAP = 5 // más cerca que esto, se acomoda solo sobre la página

/*
  Calco con la grilla de la revista sobre una página impresa. Se apoya solo al
  entrar en pantalla; después se puede arrastrar o levantar con el botón.
  Levantado se ve más borroso lo de abajo, como con un papel de calco real.
  Las medidas (en puntos) vienen de src/projects/editorial.js.
*/
export default function TracingGrid({ grid, name }) {
  const stageRef = useRef(null)
  const pageRef = useRef(null)
  const drag = useRef(null)
  const touched = useRef(false)
  const [pos, setPos] = useState(LIFTED)
  const [dragging, setDragging] = useState(false)
  const { page, sheet } = grid
  const down = !pos.x && !pos.y

  useEffect(() => {
    const land = () => !touched.current && setPos(HOME)
    if (!('IntersectionObserver' in window)) return land()
    let timer
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        timer = setTimeout(land, 700)
      },
      { threshold: 0.45 }
    )
    io.observe(stageRef.current)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [])

  const onDown = (e) => {
    if (e.button) return
    touched.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y, w: pageRef.current.offsetWidth }
    setDragging(true)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const x = Math.max(-70, Math.min(70, d.x + ((e.clientX - d.px) / d.w) * 100))
    const y = Math.max(-50, Math.min(50, d.y + ((e.clientY - d.py) / d.w) * 100))
    setPos({ x, y, r: Math.max(-6, Math.min(6, x * 0.2)) })
  }
  const onUp = () => {
    if (!drag.current) return
    drag.current = null
    setDragging(false)
    setPos((p) => (Math.hypot(p.x, p.y) < SNAP ? HOME : p))
  }

  const pct = (v, of) => `${(v / of) * 100}%`
  return (
    <div className="calco" data-reveal>
      <div ref={stageRef} className="calco__stage">
        <div ref={pageRef} className="calco__page">
          <img src={page.src} alt={`Página de ${name} con dos columnas de texto`} width={1520} height={2048} loading="lazy" decoding="async" draggable={false} />
          <div
            className={`calco__sheet${dragging ? ' is-dragging' : ''}`}
            style={{
              left: pct(-sheet.x, page.w),
              top: pct(-sheet.y, page.h),
              width: pct(sheet.w, page.w),
              height: pct(sheet.h, page.h),
              // el desplazamiento es en % de la página; translate usa el ancho del calco
              transform: `translate(${(pos.x * page.w) / sheet.w}%, ${(pos.y * page.w) / sheet.h}%) rotate(${pos.r}deg)`,
              '--lift': Math.min(1, Math.hypot(pos.x, pos.y) / 25).toFixed(3),
            }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <Lines grid={grid} viewBox={`${-sheet.x} ${-sheet.y} ${sheet.w} ${sheet.h}`} marks />
          </div>
        </div>
      </div>
      <div className="calco__foot">
        <p>Arrastrá el calco para moverlo sobre el texto.</p>
        <button
          type="button"
          onClick={() => {
            touched.current = true
            setPos(down ? LIFTED : HOME)
          }}
        >
          {down ? 'Levantar el calco' : 'Apoyar el calco'}
        </button>
      </div>
    </div>
  )
}

// Recorte ampliado de la misma página con la grilla puesta
export function GridDetail({ grid, note }) {
  const d = grid.detail
  return (
    <figure className="calco-detail" data-reveal>
      <div className="calco-detail__img">
        <img src={d.src} alt="" width={d.w * 4} height={d.h * 4} loading="lazy" decoding="async" />
        <Lines grid={grid} viewBox={`${d.x} ${d.y} ${d.w} ${d.h}`} />
      </div>
      <figcaption>{note}</figcaption>
    </figure>
  )
}

function Lines({ grid, viewBox, marks }) {
  const { lines: l, columns: c, page: p } = grid
  let rows = ''
  for (let i = 0; i < l.count; i++) rows += `M${l.from} ${(l.first + i * l.step).toFixed(2)}H${l.to}`
  let cols = ''
  for (let i = 0; i < c.count; i++) {
    const x = l.from + i * c.step
    cols += `M${x.toFixed(2)} ${l.first}V${c.bottom}M${(x + c.width).toFixed(2)} ${l.first}V${c.bottom}`
  }
  // Marcas de corte en las cuatro esquinas de la página
  let cuts = ''
  if (marks)
    for (const x of [0, p.w])
      for (const y of [0, p.h]) cuts += `M${x + (x ? 3 : -3)} ${y}h${x ? 18 : -18}M${x} ${y + (y ? 3 : -3)}v${y ? 18 : -18}`
  return (
    <svg className="calco__lines" viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      <path className="calco__cols" d={cols} />
      <path d={rows} />
      {marks && <path className="calco__cuts" d={cuts} />}
    </svg>
  )
}
