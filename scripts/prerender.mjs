// Last build step. Writes one finished HTML file per page, so every page has
// its own address, loads with its content in place, and can be read by search
// engines and link previews.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const { pages, renderPage, renderSitemap } = await import(pathToFileURL(at('node_modules/.cache/foxraft-ssr/entry-server.js')))
const manifest = JSON.parse(readFileSync(at('dist/.vite/manifest.json'), 'utf8'))
const template = readFileSync(at('dist/index.html'), 'utf8')

for (const marker of ['<!--page-head-->', '<!--page-body-->']) {
  if (!template.includes(marker)) throw new Error(`index.html has lost its ${marker} marker`)
}

// Everything the page's own chunk needs, so the browser fetches it at once.
function preloads(source) {
  const seen = new Set()
  const walk = (key) => {
    const chunk = manifest[key]
    if (!chunk || seen.has(chunk.file)) return
    seen.add(chunk.file)
    chunk.imports?.forEach(walk)
  }
  walk(source)
  return [...seen]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
}

const font = Object.values(manifest).find((entry) => entry.file.endsWith('.woff2'))
if (!font) throw new Error('The font is missing from the build')
const fontLink = `<link rel="preload" href="/${font.file}" as="font" type="font/woff2" crossorigin>`

for (const page of pages) {
  if (!manifest[page.source]) throw new Error(`No built file for ${page.source}`)
  const { head, body } = await renderPage(page.id)
  const html = template
    .replace('<!--page-head-->', () => [head, fontLink, ...preloads(page.source)].join('\n    '))
    .replace('<!--page-body-->', () => body)
  writeFileSync(at(`dist/${page.file}`), html)
  console.log(`${page.file.padEnd(16)} ${(html.length / 1024).toFixed(1)} KB`)
}

writeFileSync(at('dist/sitemap.xml'), renderSitemap())
rmSync(at('dist/.vite'), { recursive: true })
