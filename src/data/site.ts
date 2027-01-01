import { mainMenu } from './menu'

export const site = {
  name: 'Foxraft',
  url: 'https://foxraft.com',
  tagline: 'Intelligence that moves businesses forward.',
  description: 'Foxraft builds reliable AI systems around the decisions an organization runs on: the data behind them, the applications that carry them, and the tests that show they work.',
}

/** Every page with its own address, for the sitemap. Blog posts add themselves in sitemap.ts. */
export const pages = [...new Set(mainMenu.flatMap((item) => item.groups.flatMap((group) => group.links.map((link) => link.href))))]
