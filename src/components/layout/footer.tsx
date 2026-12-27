import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { industries } from '@/data/industries'
import { products } from '@/data/products'
import { site } from '@/data/site'

const columns = [
  { title: 'Platform', links: [{ href: '/#platform', label: 'Overview' }, { href: '/#deployment', label: 'Deployment' }, { href: '/how-we-work/#foundation', label: 'Shared engineering' }, { href: '/how-we-work/#outcome', label: 'Define “done”' }] },
  { title: 'Products', links: [...products.map((p) => ({ href: `/products/${p.id}`, label: p.name })), { href: '/products', label: 'All products' }] },
  { title: 'Industries', links: [...industries.slice(0, 5).map((i) => ({ href: `/industries/?industry=${i.id}`, label: i.name })), { href: '/industries', label: 'All industries' }] },
  { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/how-we-work', label: 'How we work' }, { href: '/how-we-work#questions', label: 'Questions' }, { href: '/contact', label: 'Contact' }] },
]

export function Footer() {
  return (
    <footer id="footer" className="night border-t border-seam">
      <div className="shell pb-8 pt-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-base font-medium">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-[0.9375rem] leading-snug text-ash transition-colors hover:text-bone">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-seam pt-6 text-sm text-ash lg:flex-row lg:items-baseline lg:justify-between lg:gap-12">
          <p className="shrink-0">
            © {new Date().getFullYear()} {site.name}. {site.tagline}
          </p>
          <p className="max-w-[70ch] lg:text-right">
            Foxraft is an early-stage company. The platform and products on this site are concepts, the examples are fictional, and the figures are illustrative.
          </p>
        </div>

        <Link href="/" aria-label="Foxraft home" className="mt-14 block lg:mt-16">
          <Logo className="h-auto w-full" />
        </Link>
      </div>
    </footer>
  )
}
