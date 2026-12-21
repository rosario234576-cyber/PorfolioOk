/*
  Confites de gatitos e íconos de programas: salen disparados desde un punto
  (el gatito del hero), vuelan, giran, caen con gravedad y se desvanecen.
  Va en una capa fija sobre toda la página que se borra al terminar.
*/
const DIR = '/media/confeti'
// Gatitos de la marca + programas que uso (diseño, video, IA y organización)
export const CONFETTI = [
  'gato-cara.webp',
  'photoshop.webp',
  'gato-compu.webp',
  'illustrator.webp',
  'gato-fachero.webp',
  'after-effects.svg',
  'gatoastro.webp',
  'indesign.webp',
  'sello.webp',
  'chatgpt.svg',
  'gatoposando1.webp',
  'canva.webp',
  'gato-asterisco.webp',
  'claude.svg',
  'gatoposando2.webp',
  'capcut.webp',
  'gatoposando3.webp',
  'gemini.svg',
  'instagram.webp',
  'notion.svg',
  'meta.webp',
  'asana.svg',
  'trello.svg',
].map((n) => `${DIR}/${n}`)

let preloaded = false
// Precarga las imágenes (al pasar el mouse o enfocar el gatito) para que el primer clic ya las tenga
export function preloadConfetti() {
  if (preloaded) return
  preloaded = true
  CONFETTI.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

const rand = (a, b) => a + Math.random() * (b - a)

export function burstConfetti(x, y, count = 52) {
  preloadConfetti()
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  Object.assign(layer.style, {
    position: 'fixed',
    inset: '0',
    pointerEvents: 'none',
    zIndex: '9999',
    overflow: 'hidden',
  })
  document.body.appendChild(layer)

  const vw = window.innerWidth
  // En pantallas chicas, confites más chicos y un poco menos de fuerza
  const k = Math.min(1, Math.max(0.6, vw / 1200))

  const bits = Array.from({ length: count }, (_, i) => {
    const img = document.createElement('img')
    // Recorre la lista para que salgan todos, después al azar
    img.src = i < CONFETTI.length ? CONFETTI[i] : CONFETTI[Math.floor(Math.random() * CONFETTI.length)]
    img.alt = ''
    img.draggable = false
    const size = rand(34, 66) * k
    Object.assign(img.style, {
      position: 'absolute',
      left: '0',
      top: '0',
      width: `${size}px`,
      height: 'auto',
      willChange: 'transform, opacity',
    })
    layer.appendChild(img)
    // Abanico hacia arriba, con algunos que salen más de costado
    const angle = rand(-Math.PI * 0.92, -Math.PI * 0.08)
    const speed = rand(9, 21) * k
    return {
      img,
      x: x - size / 2,
      y: y - size / 2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - rand(2, 5) * k,
      rot: rand(-30, 30),
      vr: rand(-12, 12),
      // empiezan chiquitos y crecen al salir
      life: 0,
      ttl: rand(1700, 2600),
    }
  })

  let last = performance.now()
  const tick = (now) => {
    // paso normalizado a 60 fps (así va igual en pantallas de 120 Hz)
    const dt = Math.min(3, (now - last) / 16.67)
    last = now
    let alive = 0
    const vh = window.innerHeight
    for (const b of bits) {
      if (b.done) continue
      b.life += dt * 16.67
      b.vy += 0.42 * dt
      b.vx *= Math.pow(0.985, dt)
      b.vy *= Math.pow(0.992, dt)
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.rot += b.vr * dt
      b.vr *= Math.pow(0.99, dt)
      const grow = Math.min(1, b.life / 160)
      const fade = Math.min(1, Math.max(0, (b.ttl - b.life) / 450))
      b.img.style.transform = `translate(${b.x}px, ${b.y}px) rotate(${b.rot}deg) scale(${0.3 + 0.7 * grow})`
      b.img.style.opacity = fade
      if (b.life >= b.ttl || b.y > vh + 80) {
        b.done = true
        b.img.remove()
      } else alive++
    }
    if (alive) requestAnimationFrame(tick)
    else layer.remove()
  }
  requestAnimationFrame(tick)
}
