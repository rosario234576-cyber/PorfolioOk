import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/*
  Scroll suave con la rueda del mouse / trackpad (Lenis). Mueve el scroll
  nativo de la ventana, así que todo lo que escucha 'scroll' sigue igual.
  En celular queda el scroll táctil nativo.
  Los paneles que bloquean el fondo (body con overflow hidden: menú, intro,
  páginas de proyecto) frenan el suavizado mientras están abiertos, y los
  contenedores con scroll propio siguen scrolleando solos.
*/
export function startSmoothScroll() {
  const lenis = new Lenis({
    lerp: 0.075,
    wheelMultiplier: 0.9,
    anchors: true,
    allowNestedScroll: true,
    // Suave para todos: aunque Windows tenga apagados los efectos de animación
    // (movimiento reducido), el scroll sigue suavizado
    respectReducedMotion: false,
  })

  const raf = (time) => {
    const locked = document.body.style.overflow === 'hidden'
    if (locked && !lenis.isStopped) lenis.stop()
    else if (!locked && lenis.isStopped) lenis.start()
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
  return lenis
}
