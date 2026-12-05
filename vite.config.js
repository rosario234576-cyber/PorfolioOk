import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
  La web anima siempre, aunque el sistema tenga las animaciones apagadas
  (en Windows, "Efectos de animación" desactivado = prefers-reduced-motion).
  Este plugin de PostCSS borra todos los bloques @media (prefers-reduced-motion)
  del CSS; del lado de JS, index.html hace que matchMedia nunca la marque.
*/
const ignoreReducedMotion = {
  postcssPlugin: 'ignore-reduced-motion',
  AtRule: {
    media(rule) {
      if (rule.params.includes('prefers-reduced-motion')) rule.remove()
    },
  },
}

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [ignoreReducedMotion] } },
})
