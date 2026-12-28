'use client'

import clsx from 'clsx'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import type { MenuItem } from '@/data/menu'
import { MainNav, type Shown } from './main-nav'
import { PhoneMenu } from './phone-menu'

/** The bar at the top of every page: see-through over the homepage's film, solid as soon as there's anything under it to cover. */
export function Header({ menu }: { menu: MenuItem[] }) {
  const pathname = usePathname()
  // Remembering where the menu was opened closes it as soon as the page changes.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const [scrolled, setScrolled] = useState(false)
  const [shown, setShown] = useState<Shown>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  const raised = scrolled || open || shown !== null
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    if (!open) return
    const outside = document.querySelectorAll<HTMLElement>('#top, #main, #footer')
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
    <header className="night sticky top-0 z-40 bg-transparent">
      {/* The ground is its own layer, so it can fade in under the words without touching them. */}
      <span aria-hidden="true" className={clsx('absolute inset-0 -z-10 border-b bg-night transition-[opacity,border-color] duration-500 ease-out', raised ? 'border-seam' : 'border-transparent', pathname === '/' && !raised && 'opacity-0')} />
      <div className="shell flex h-18 items-center">
        {/* As wide as the first three columns of a panel, so the menu starts where its panels do. */}
        <div className="lg:w-[calc(25%+0.5rem)]">
          <Link href="/" aria-label="Foxraft home" className="-m-2 flex w-fit p-2" onClick={() => setOpenedAt(null)}>
            <Logo className={clsx('h-7 w-auto origin-left transition-transform duration-300 ease-out sm:h-8', scrolled && 'lg:scale-[0.88]')} />
          </Link>
        </div>

        <MainNav menu={menu} shown={shown} onShow={setShown} isActive={isActive} />

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ButtonLink href="/contact" look="line" className={clsx('max-lg:min-h-11 max-sm:px-3 max-sm:text-sm max-[359px]:hidden sm:px-4 sm:text-[0.9375rem] lg:min-h-10', open && 'invisible')}>Start a conversation</ButtonLink>
          <button
            ref={toggle}
            type="button"
            className="-mr-3 grid size-12 place-items-center lg:hidden"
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

      <AnimatePresence>{open && <PhoneMenu menu={menu} isActive={isActive} onClose={() => setOpenedAt(null)} />}</AnimatePresence>
    </header>
  )
}
