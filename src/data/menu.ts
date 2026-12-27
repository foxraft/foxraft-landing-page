import { industries } from './industries'
import { solutionCategories, solutions } from './solutions'

export interface MenuLink { href: string; label: string }
export interface MenuItem extends MenuLink {
  /** What's behind the link, in columns. A column without a title carries on from the one before. */
  columns: { title?: string; links: MenuLink[] }[]
}

const inCategories = (names: string[]) => names.map((name) => ({ title: name, links: solutions.filter((solution) => solution.category === name).map(({ slug, name: label }) => ({ href: `/solutions/${slug}`, label })) }))
const industryLinks = industries.map(({ id, name }) => ({ href: `/industries/?industry=${id}`, label: name }))

/** The main menu. The layout hands it to the header, so the full solution texts never reach the browser with it. */
export const mainMenu: MenuItem[] = [
  {
    href: '/#platform', label: 'Platform',
    columns: [
      { title: 'What it is', links: [{ href: '/#platform', label: 'Overview' }, { href: '/#capabilities', label: 'Capabilities in detail' }, { href: '/#architecture', label: 'Architecture' }, { href: '/#deployment', label: 'Set up a deployment' }] },
      { title: 'How it pays off', links: [{ href: '/#outcome', label: 'Define “done”' }, { href: '/#raas', label: 'Results as a Service' }] },
    ],
  },
  { href: '/solutions', label: 'Solutions', columns: inCategories(solutionCategories) },
  { href: '/industries', label: 'Industries', columns: [{ title: 'By industry', links: industryLinks.slice(0, 5) }, { links: industryLinks.slice(5) }] },
  {
    href: '/how-we-work', label: 'How we work',
    columns: [
      { title: 'Working together', links: [{ href: '/how-we-work', label: 'The five phases' }, { href: '/how-we-work/#status', label: 'What exists today' }, { href: '/how-we-work/#questions', label: 'Questions' }] },
      { title: 'Foxraft', links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }] },
    ],
  },
]
