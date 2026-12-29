/*
  Imágenes a medida: cada pieza de obras.json tiene una versión chica (<nombre>-sm.webp,
  hecha con scripts/livianas.py) y el navegador baja la que alcanza para su pantalla.
  sizes: ancho con el que se ve la imagen en la página.
*/
const smallWidth = (w) => (w >= 1300 ? 900 : w > 800 ? 500 : 400) // igual que en livianas.py

export const pic = ({ src, w }, sizes) =>
  w >= 700 && src.endsWith('.webp')
    ? { sizes, srcSet: `${encodeURI(src.replace(/\.webp$/, '-sm.webp'))} ${smallWidth(w)}w, ${encodeURI(src)} ${w}w`, src }
    : { src }

// Galería en grilla (3 por fila)
export const GRID = '(max-width: 760px) 32vw, 270px'
export const SPREADS = '(max-width: 760px) 92vw, 410px'

// Fila con las piezas a su proporción real: cada una ocupa según su forma
export const rowSizes = (it, row) => {
  const share = it.w / it.h / row.reduce((n, x) => n + x.w / x.h, 0)
  return `(max-width: 760px) ${Math.ceil(share * 92)}vw, ${Math.ceil(share * 830)}px`
}
