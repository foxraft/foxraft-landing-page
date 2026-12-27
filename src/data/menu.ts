import { industries } from './industries'
import { products } from './products'

export interface MenuLink { href: string; label: string; /** A few words under the label. */ note?: string }
export interface MenuItem extends MenuLink {
  /** What's behind the link, in columns. A column without a title carries on from the one before. */
  columns: { title?: string; links: MenuLink[] }[]
}

const industryLinks = industries.map(({ id, name }) => ({ href: `/industries/?industry=${id}`, label: name }))

/** The main menu. The layout hands it to the header, so the full product texts never reach the browser with it. */
export const mainMenu: MenuItem[] = [
  {
    href: '/products', label: 'Products',
    columns: [
      { title: 'In development', links: products.map(({ id, name, short }) => ({ href: `/products/${id}`, label: name, note: short })) },
      { title: 'Find your way in', links: [{ href: '/products', label: 'All three products' }, { href: '/products/#problems', label: 'Start with a problem' }, { href: '/#platform', label: 'The platform underneath' }] },
    ],
  },
  { href: '/industries', label: 'Industries', columns: [{ title: 'By industry', links: industryLinks.slice(0, 5) }, { links: industryLinks.slice(5) }] },
  {
    href: '/how-we-work', label: 'How we work',
    columns: [
      { title: 'Working together', links: [{ href: '/how-we-work', label: 'The five phases' }, { href: '/how-we-work/#status', label: 'What exists today' }, { href: '/how-we-work/#questions', label: 'Questions' }] },
      { title: 'Foxraft', links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }] },
    ],
  },
]
