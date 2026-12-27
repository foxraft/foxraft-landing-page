import type { Metadata, Viewport } from 'next'
import { site } from '@/data/site'

/** Title, description, canonical address and share card for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path === '/' ? '/' : `${path}/`}`
  const full = path === '/' ? title : `${title} | ${site.name}`
  const image = { url: '/og.png', width: 1200, height: 630, alt: 'Foxraft. Your organization. Its own intelligence system.' }
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: site.name, type: 'website', locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title: full, description, images: [image.url] },
  }
}

/** The browser's own bars, for pages inside <NightPage>. */
export const nightViewport: Viewport = { themeColor: '#111315', colorScheme: 'dark' }
