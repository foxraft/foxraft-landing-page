import type { MetadataRoute } from 'next'
import { pages, site } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...pages]
  return paths.map((path) => ({ url: `${site.url}${path}/`, priority: path === '' ? 1 : path.split('/').length > 2 ? 0.6 : 0.8 }))
}
