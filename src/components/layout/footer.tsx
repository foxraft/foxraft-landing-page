import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { mainMenu, type MenuLink } from '@/data/menu'
import { site } from '@/data/site'
import { contactEmail } from '@/lib/enquiry'

const [platform, industries] = mainMenu.map((item) => item.panel!)

/** The places in the main menu, taken from it so the two can't drift apart, and the pages that are only linked from here and the text. */
const columns: { title: string; links: MenuLink[] }[] = [
  { title: 'Platform', links: [...platform!.links, ...platform!.more] },
  { title: 'Industries', links: [...industries!.links.slice(0, 5), ...industries!.more] },
  { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/how-we-work', label: 'How we work' }, { href: '/how-we-work/#questions', label: 'Questions' }, { href: '/contact', label: 'Contact' }, ...(contactEmail ? [{ href: `mailto:${contactEmail}`, label: contactEmail }] : [])] },
]

export function Footer() {
  return (
    <footer id="footer" className="night">
      <div className="shell pb-8 pt-14 lg:pt-20">
        <Link href="/" aria-label="Foxraft home" className="block">
          <Logo className="h-auto w-full" />
        </Link>

        <div className="mt-14 grid gap-x-8 gap-y-14 lg:mt-20 xl:grid-cols-12">
          <p className="text-balance text-title font-medium max-sm:max-w-[14ch] xl:col-span-4 xl:max-w-[14ch]">{site.tagline}</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3 xl:col-span-8">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-base font-medium">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex items-center py-1.5 text-[0.9375rem] leading-snug [overflow-wrap:anywhere] text-ash transition-colors hover:text-bone pointer-coarse:min-h-11 pointer-coarse:py-1">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* The right side stays free for the button that goes back to the top. */}
        <div className="mt-14 grid gap-x-8 gap-y-3 border-t border-seam pr-16 pt-6 text-sm text-ash lg:mt-20 xl:grid-cols-12 xl:pr-0">
          <p className="xl:col-span-4">© {new Date().getFullYear()} {site.name}</p>
          <p className="max-w-[80ch] xl:col-span-8">Foxraft is an early-stage company. The platform and products on this site are concepts, the examples are fictional, and the figures are illustrative.</p>
        </div>
      </div>
    </footer>
  )
}
