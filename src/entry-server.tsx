import { renderToString } from 'react-dom/server'
import { App } from './app'
import { SITE, pageById, pages, type PageId } from './lib/pages'
import { loadRoute } from './lib/router'

export { pages }

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(id: PageId) {
  const page = pageById(id)
  const title = escape(page.title)
  const description = escape(page.description)
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    '<meta name="theme-color" content="#000000" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96" />',
    '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />',
  ]
  if (id === 'missing') return [...lines, '<meta name="robots" content="noindex" />'].join('\n    ')
  lines.push(
    `<link rel="canonical" href="${SITE}${page.path}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="foxraft" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${SITE}${page.path}" />`,
    `<meta property="og:image" content="${SITE}/img/share.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="The foxraft logo and the words: Pay for finished work." />',
    '<meta name="twitter:card" content="summary_large_image" />',
  )
  if (id === 'home') {
    const data = [
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'foxraft', url: `${SITE}/`, logo: `${SITE}/img/icon-512.png` },
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'foxraft', url: `${SITE}/` },
    ]
    lines.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  }
  return lines.join('\n    ')
}

export async function renderPage(id: PageId) {
  const route = await loadRoute(pageById(id))
  return { head: head(id), body: renderToString(<App initial={route} />) }
}

export function renderSitemap() {
  const urls = pages.filter((page) => page.id !== 'missing').map((page) => `  <url><loc>${SITE}${page.path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}
