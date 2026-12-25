import type { MetadataRoute } from 'next'
import { mainNav, site } from '@/data/site'
import { solutions } from '@/data/solutions'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...mainNav.map((item) => item.href), '/contact', ...solutions.map((solution) => `/solutions/${solution.slug}`)]
  return paths.map((path) => ({ url: `${site.url}${path}/`, priority: path === '' ? 1 : path.split('/').length > 2 ? 0.6 : 0.8 }))
}
