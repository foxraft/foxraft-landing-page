import type { MetadataRoute } from 'next'
import { posts } from '@/data/posts'
import { pages, site } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...pages, ...posts.map(({ slug }) => `/blog/${slug}`)]
  return paths.map((path) => ({ url: `${site.url}${path}/`, priority: path === '' ? 1 : path.split('/').length > 2 ? 0.6 : 0.8 }))
}
