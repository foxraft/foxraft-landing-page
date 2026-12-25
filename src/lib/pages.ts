import type { ComponentType } from 'react'

export type PageId = 'home' | 'services' | 'products' | 'tools' | 'contact' | 'missing'

export interface Page {
  id: PageId
  /** The address. Pages keep .html because the host only serves exact files. */
  path: string
  file: string
  source: string
  title: string
  description: string
  load: () => Promise<{ default: ComponentType }>
}

export const SITE = 'https://foxraft.com'

export const pages: Page[] = [
  {
    id: 'home',
    path: '/',
    file: 'index.html',
    source: 'src/pages/home.tsx',
    title: 'foxraft: pay for finished work',
    description:
      'Name the work you want done and what counts as finished. foxraft runs it with AI and people, and you pay only for results that meet that standard.',
    load: () => import('@/pages/home'),
  },
  {
    id: 'services',
    path: '/services.html',
    file: 'services.html',
    source: 'src/pages/services.tsx',
    title: 'Services: three ways to buy a result | foxraft',
    description:
      'Pay per finished piece, pay for a number that moves, or have an AI system built for your team. See who does what, and which jobs fit.',
    load: () => import('@/pages/services'),
  },
  {
    id: 'products',
    path: '/products.html',
    file: 'products.html',
    source: 'src/pages/products.tsx',
    title: 'Products: try the ideas we plan to build | foxraft',
    description:
      'Three planned products you can try as working concepts: Invoice desk, Result checker and Lead desk. Tell us which one you would use.',
    load: () => import('@/pages/products'),
  },
  {
    id: 'tools',
    path: '/tools.html',
    file: 'tools.html',
    source: 'src/pages/tools.tsx',
    title: 'Free tools: is this job a fit for AI, and what does it cost? | foxraft',
    description:
      'Free tools with no sign-up: check whether a job suits AI, work out what each result costs you today, and decide how many to check.',
    load: () => import('@/pages/tools'),
  },
  {
    id: 'contact',
    path: '/contact.html',
    file: 'contact.html',
    source: 'src/pages/contact.tsx',
    title: 'Start a job | foxraft',
    description: 'Tell foxraft what you want done, how much of it, and what counts as finished.',
    load: () => import('@/pages/contact'),
  },
  {
    id: 'missing',
    path: '/404.html',
    file: '404.html',
    source: 'src/pages/missing.tsx',
    title: 'Page not found | foxraft',
    description: 'There is no page at this address.',
    load: () => import('@/pages/missing'),
  },
]

export const pageById = (id: PageId) => pages.find((page) => page.id === id)!

/** Matches /services.html, and /services or /services/ on hosts that allow them. */
export function pageForPath(pathname: string): Page {
  const name = pathname.replace(/^\/+|\/+$/g, '').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  if (!name) return pageById('home')
  return pages.find((page) => page.path === `/${name}.html`) ?? pageById('missing')
}
