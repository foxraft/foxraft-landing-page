'use client'

import clsx from 'clsx'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import { mainNav, site } from '@/data/site'

export function Header() {
  const pathname = usePathname()
  // Remembering where the menu was opened closes it as soon as the page changes.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    if (!open) return
    const outside = document.querySelectorAll<HTMLElement>('#main, #footer')
    outside.forEach((node) => (node.inert = true))
    document.documentElement.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenedAt(null)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpenedAt(null)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      outside.forEach((node) => (node.inert = false))
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={clsx('night sticky top-0 z-40 border-b transition-colors duration-300', scrolled || open ? 'border-seam' : 'border-transparent', pathname === '/' && !scrolled && !open && 'bg-transparent')}>
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Foxraft home" className="-m-2 p-2" onClick={() => setOpenedAt(null)}>
          <Logo className={clsx('h-8 w-auto origin-left transition-transform duration-300 ease-out', scrolled && 'lg:scale-[0.88]')} />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-1">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? 'page' : undefined}
                  className={clsx('flex h-full items-center whitespace-nowrap px-2.5 text-[0.9375rem] transition-colors xl:px-3 xl:text-base', active(item.href) ? 'font-medium text-bone' : 'text-ash hover:text-bone')}
                >
                  {item.label}
                </Link>
                {!active(item.href) && <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-px xl:inset-x-3 h-[3px] origin-left scale-x-0 bg-bone transition-transform duration-300 ease-out group-hover:scale-x-100" />}
                {active(item.href) && <motion.span layoutId="nav-active" className="absolute inset-x-2.5 -bottom-px xl:inset-x-3 h-[3px] bg-fox" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" look="ink" className="min-h-11 max-sm:hidden">
            Start a conversation
          </ButtonLink>
          <button
            ref={toggle}
            type="button"
            className="-mr-2 grid size-12 place-items-center rounded-md lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenedAt(open ? null : pathname)}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-6">
              <motion.span className="absolute left-0 top-0 h-0.5 w-6 bg-bone" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25 }} />
              <motion.span className="absolute bottom-0 left-0 h-0.5 w-6 bg-bone" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25 }} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-night lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 pb-8 pt-4">
              <ul>
                {mainNav.map((item, index) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * index, duration: 0.35 }} className="border-b border-seam">
                    <Link
                      href={item.href}
                      onClick={() => setOpenedAt(null)}
                      aria-current={active(item.href) ? 'page' : undefined}
                      className="flex items-center justify-between py-4 font-display text-[1.75rem] font-medium tracking-tight"
                    >
                      {item.label}
                      {active(item.href) && <span className="size-3 rounded-[2px] bg-fox" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div>
                <ButtonLink href="/contact" className="w-full">Start a conversation</ButtonLink>
                <p className="mt-5 text-ash">{site.tagline}</p>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
