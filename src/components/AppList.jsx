import './AppList.css'

// Apps con las que se hizo el trabajo de una categoría: logo + nombre.
// Qué apps lleva cada página: campo "apps" en src/projects/categories.js
const ICONS = '/media/Programas iconos'
const LOGOS = {
  Photoshop: 'Iconos1-27.png',
  Illustrator: 'Iconos1-28.png',
  InDesign: 'Iconos1-29.png',
  'After Effects': 'after-effects.svg',
  Canva: 'Iconos1-33.png',
  CapCut: 'Iconos1-32.png',
  Gemini: 'gemini.svg',
  ChatGPT: 'chatgpt.svg',
  Claude: 'claude.svg',
  Higgsfield: 'higgsfield.png',
}

export default function AppList({ apps }) {
  if (!apps?.length) return null
  return (
    <ul className="app-list" aria-label="Hecho con">
      {apps.map((name) => (
        <li key={name}>
          <img src={`${ICONS}/${LOGOS[name]}`} alt="" width="28" height="28" />
          {name}
        </li>
      ))}
    </ul>
  )
}
