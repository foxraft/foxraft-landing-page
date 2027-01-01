import type { Scene } from '@/components/kit/picture'

export interface MenuLink { href: string; label: string }
export interface MenuGroup { title?: string; links: MenuLink[] }
export interface MenuCard { scene: Scene; href: string; label?: string }
export interface MenuItem { label: string; groups: MenuGroup[]; /** One wide picture, or two smaller ones with a line under each. */ cards: MenuCard[] }

/** The main menu. The footer and the sitemap are built from it too, so a page added here is linked everywhere. */
export const mainMenu: MenuItem[] = [
  {
    label: 'Frontier Data', cards: [{ scene: 'wires', href: '/data/environments' }],
    groups: [{ links: [
      { href: '/data/environments', label: 'RL Environments' },
      { href: '/data/off-the-shelf', label: 'Off the Shelf' },
      { href: '/data/experts', label: 'Experts' },
      { href: '/data/physical-ai', label: 'For Physical AI' },
      { href: '/data/government', label: 'For Government' },
    ] }],
  },
  {
    label: 'Solutions', cards: [{ scene: 'containers', href: '/solutions/enterprise' }],
    groups: [
      { links: [
        { href: '/solutions/enterprise', label: 'Enterprise' },
        { href: '/solutions/public-sector', label: 'Public Sector' },
        { href: '/solutions/global-public-sector', label: 'Global Public Sector' },
      ] },
      { title: 'By industry', links: [
        { href: '/solutions/insurance', label: 'Insurance' },
        { href: '/solutions/healthcare', label: 'Healthcare' },
        { href: '/solutions/national-security', label: 'National Security' },
      ] },
    ],
  },
  {
    label: 'Test & Evals', cards: [{ scene: 'tools', href: '/evaluation/enterprise' }],
    groups: [{ links: [
      { href: '/evaluation/model-developers', label: 'Model Developers' },
      { href: '/evaluation/public-sector', label: 'Public Sector' },
      { href: '/evaluation/enterprise', label: 'Enterprise' },
      { href: '/evaluation/leaderboards', label: 'Frontier Leaderboards' },
    ] }],
  },
  {
    label: 'Research', cards: [{ scene: 'pipette', href: '/research/labs' }],
    groups: [{ title: 'Research', links: [
      { href: '/research/papers', label: 'Research Papers' },
      { href: '/research/labs', label: 'Labs' },
      { href: '/research/blog', label: 'Research Blog' },
      { href: '/research/careers', label: 'Research Careers' },
    ] }],
  },
  {
    label: 'Company',
    cards: [{ scene: 'bridge', href: '/docs', label: 'How an engagement runs, phase by phase' }, { scene: 'books', href: '/blog', label: 'What we’re writing about' }],
    groups: [
      { title: 'Discover', links: [
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact us' },
        { href: '/careers', label: 'Careers' },
        { href: '/blog', label: 'Blog' },
      ] },
      { title: 'Resources', links: [
        { href: '/security', label: 'Security' },
        { href: '/events', label: 'Events' },
        { href: '/partnerships', label: 'Partnerships' },
        { href: '/docs', label: 'Documentation' },
      ] },
    ],
  },
]
