import Link from 'next/link'
import { FoxMark } from '@/components/brand/logo'
import { mainMenu } from '@/data/menu'
import { site } from '@/data/site'
import { contactEmail } from '@/lib/enquiry'

/** The same places as the main menu, one column for each item. */
const columns = mainMenu.map((item) => ({ title: item.label, links: item.groups.flatMap((group) => group.links) }))

export function Footer() {
  return (
    <footer id="footer" className="night">
      <div className="px-5 pb-8 pt-14 sm:px-8 lg:px-6 lg:pt-20">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[8.25rem_1fr]">
          <Link href="/" aria-label="Foxraft home" className="w-fit"><FoxMark className="h-10 w-auto" /></Link>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[0.9375rem] font-normal text-ash">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex items-center py-1.5 text-[0.9375rem] leading-snug decoration-fox decoration-2 underline-offset-4 hover:underline pointer-coarse:min-h-11 pointer-coarse:py-1">{link.label}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-20 max-w-[12em] text-[clamp(2.9rem,1rem+8.3vw,9.25rem)] leading-[0.98] tracking-[-0.05em] lg:mt-36">{site.tagline}</p>
        {/* The right side stays free for the button that goes back to the top. */}
        <div className="mt-14 flex flex-wrap justify-between gap-x-12 gap-y-3 border-t border-seam pr-16 pt-6 text-sm text-ash lg:mt-20">
          <p>© {new Date().getFullYear()} {site.name}{contactEmail && <> · <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">{contactEmail}</a></>}</p>
          <p className="max-w-[88ch]">Foxraft is an early-stage company. Much of what this site describes is in development. Examples, screens and figures are samples made up to show how it would work. The homepage film and some of the pictures around it are made with AI.</p>
        </div>
      </div>
    </footer>
  )
}
