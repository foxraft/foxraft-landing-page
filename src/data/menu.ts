import type { Scene } from '@/components/kit/picture'

/** Each page has its own picture, which the open menu shows while you point at the link. */
export interface MenuLink { href: string; label: string; scene: Scene }
export interface MenuGroup { title?: string; links: MenuLink[] }
export interface MenuItem { label: string; groups: MenuGroup[] }

/** The main menu. The footer and the sitemap are built from it too, so a page added here is linked everywhere. */
export const mainMenu: MenuItem[] = [
  {
    label: 'Frontier Data',
    groups: [{ links: [
      { href: '/data/environments', label: 'RL Environments', scene: 'cockpit' },
      { href: '/data/off-the-shelf', label: 'Off the Shelf', scene: 'storehouse' },
      { href: '/data/experts', label: 'Experts', scene: 'pipette' },
      { href: '/data/physical-ai', label: 'For Physical AI', scene: 'mill' },
      { href: '/data/government', label: 'For Government', scene: 'archive' },
    ] }],
  },
  {
    label: 'Solutions',
    groups: [
      { links: [
        { href: '/solutions/enterprise', label: 'Enterprise', scene: 'containers' },
        { href: '/solutions/public-sector', label: 'Public Sector', scene: 'terminal' },
        { href: '/solutions/global-public-sector', label: 'Global Public Sector', scene: 'cityhall' },
      ] },
      { title: 'By industry', links: [
        { href: '/solutions/insurance', label: 'Insurance', scene: 'flood' },
        { href: '/solutions/healthcare', label: 'Healthcare', scene: 'corridor' },
        { href: '/solutions/national-security', label: 'National Security', scene: 'dish' },
      ] },
    ],
  },
  {
    label: 'Test & Evals',
    groups: [{ links: [
      { href: '/evaluation/model-developers', label: 'Model Developers', scene: 'wires' },
      { href: '/evaluation/public-sector', label: 'Public Sector', scene: 'hall' },
      { href: '/evaluation/enterprise', label: 'Enterprise', scene: 'tools' },
      { href: '/evaluation/leaderboards', label: 'Frontier Leaderboards', scene: 'code' },
    ] }],
  },
  {
    label: 'Research',
    groups: [{ title: 'Research', links: [
      { href: '/research/papers', label: 'Research Papers', scene: 'books' },
      { href: '/research/labs', label: 'Labs', scene: 'workshop' },
      { href: '/research/blog', label: 'Research Blog', scene: 'library' },
      { href: '/research/careers', label: 'Research Careers', scene: 'forest' },
    ] }],
  },
  {
    label: 'Company',
    groups: [
      { title: 'Discover', links: [
        { href: '/about', label: 'About', scene: 'bridge' },
        { href: '/contact', label: 'Contact us', scene: 'writing' },
        { href: '/careers', label: 'Careers', scene: 'lighthouse' },
        { href: '/blog', label: 'Blog', scene: 'drafting' },
      ] },
      { title: 'Resources', links: [
        { href: '/security', label: 'Security', scene: 'datacenter' },
        { href: '/events', label: 'Events', scene: 'atrium' },
        { href: '/partnerships', label: 'Partnerships', scene: 'craft' },
        { href: '/docs', label: 'Documentation', scene: 'pass' },
      ] },
    ],
  },
]
