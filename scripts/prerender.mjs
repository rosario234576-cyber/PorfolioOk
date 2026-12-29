// Prerenderizado para SEO / GEO: mete el HTML de React dentro de dist/index.html
// para que buscadores y asistentes de IA lean el contenido sin ejecutar JS.
// Genera la portada y una página por categoría de Proyectos (dist/proyectos/<slug>/index.html),
// cada una con su título, descripción y canonical.
import { readFile, writeFile, mkdir, rm, access, readdir } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = resolve(root, 'dist-ssr')
const distDir = resolve(root, 'dist')
const SITE = 'https://www.inkkstudio.art' // dominio real (igual que en index.html)

const { render, ROUTES, pageFile } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const template = await readFile(resolve(distDir, 'index.html'), 'utf8')

if (!template.includes('<!--app-html-->')) {
  throw new Error('No se encontró <!--app-html--> en dist/index.html')
}

// Lo que cada página necesita enseguida: su código y la letra. Se pide apenas llega el HTML
const manifest = JSON.parse(await readFile(resolve(distDir, '.vite/manifest.json'), 'utf8'))
const withImports = (key, seen = new Set()) => {
  if (!seen.has(key)) {
    seen.add(key)
    manifest[key].imports?.forEach((k) => withImports(k, seen))
  }
  return seen
}
const font = `assets/${(await readdir(resolve(distDir, 'assets'))).find((f) => f.startsWith('bricolage-grotesque-latin-opsz'))}`
const preloads = (path) =>
  [
    `<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin>`,
    ...[...withImports(pageFile(path))]
      .filter((k) => k !== 'index.html' && !template.includes(manifest[k].file))
      .map((k) => `<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`),
  ].join('\n    ')

// Versiones chicas nombradas en el HTML: si falta una, se corta acá y no en la web
const missing = new Set()
const checkSmall = async (html) => {
  for (const [, src] of html.matchAll(/(\/media\/[^"\s,]+-(?:sm\.webp|mini\.mp4))/g)) {
    await access(resolve(distDir, '.' + decodeURI(src))).catch(() => missing.add(src))
  }
}

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const route of ROUTES) {
  let html = template.replace('<!--app-html-->', await render(route.path)).replace('</title>', `</title>\n    ${preloads(route.path)}`)
  if (route.title) {
    const title = `${route.title} | InkkStudio - Portfolio`
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(route.lead)}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${route.path}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${route.path}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
  }
  await checkSmall(html)
  const outDir = resolve(distDir, '.' + route.path)
  await mkdir(outDir, { recursive: true })
  await writeFile(resolve(outDir, 'index.html'), html)
  console.log('✓ prerenderizado', route.path)
}

if (missing.size) throw new Error(`Faltan versiones livianas (python scripts/livianas.py):\n${[...missing].join('\n')}`)

await rm(ssrDir, { recursive: true, force: true })
await rm(resolve(distDir, '.vite'), { recursive: true, force: true })
