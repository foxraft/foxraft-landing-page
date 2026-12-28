import type { ProductId } from '@/types'
import { phases } from './engagement'
import { industries } from './industries'
import { stages } from './northstar'

export interface MenuLink { href: string; label: string; /** A few words under the label. */ note?: string }
export interface MenuProduct extends MenuLink { id: ProductId; /** Its one job: Connect, Decide or Execute. */ verb: string }

/** What opens under an item: a line about it, its main links in their own layout, and a few quieter ones. */
export type MenuPanel = { line: string; more: MenuLink[] } & (
  | { look: 'products'; links: MenuProduct[] }
  | { look: 'phases' | 'list'; links: MenuLink[] }
)

/** Without a panel, an item is a plain link. */
export interface MenuItem extends MenuLink { panel?: MenuPanel }

const notes: Record<ProductId, string> = {
  span: 'Joins your systems, documents and records into one picture you can question.',
  bearing: 'Sets out the options and what each one costs, then waits for a person to choose.',
  den: 'Carries out the approved plan with agents, and keeps a record of every step.',
}

/** The main menu. The layout hands it to the header, so the full product texts never reach the browser with it. */
export const mainMenu: MenuItem[] = [
  {
    href: '/products', label: 'Platform',
    panel: {
      look: 'products', line: 'Three products. Each one can be a starting point.',
      links: stages.map(({ id, name, verb }) => ({ id, href: `/products/${id}`, label: name, verb, note: notes[id] })),
      more: [{ href: '/products', label: 'All products' }, { href: '/products/#layers', label: 'The platform’s layers' }, { href: '/products/#control', label: 'Your control' }],
    },
  },
  {
    href: '/industries', label: 'Industries',
    panel: {
      look: 'list', line: 'A fictional worked example for each industry.',
      links: industries.map(({ id, name }) => ({ href: `/industries/?industry=${id}`, label: name })),
      more: [{ href: '/industries', label: 'All industries' }],
    },
  },
  {
    href: '/how-we-work', label: 'Approach',
    panel: {
      look: 'phases', line: 'Five phases, with a decision at the end of each.',
      links: phases.map(({ id, name, gate }) => ({ href: `/how-we-work/#${id}`, label: name, note: gate })),
      more: [{ href: '/how-we-work/#status', label: 'What exists today' }, { href: '/how-we-work/#foundation', label: 'Shared engineering' }, { href: '/how-we-work/#questions', label: 'Questions' }],
    },
  },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
