'use client'

import clsx from 'clsx'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/logo'
import type { MenuItem } from '@/data/menu'
import { MainNav } from './main-nav'
import { PhoneMenu } from './phone-menu'

/** The bar at the top of every page: white, and out of the way while you scroll down. */
export function Header({ menu }: { menu: MenuItem[] }) {
  const pathname = usePathname()
  // Remembering where the menu was opened closes it as soon as the page changes.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const [scrolled, setScrolled] = useState(false)
  const [shown, setShown] = useState<string | null>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  const [away, setAway] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 8)
    const moved = y - (scrollY.getPrevious() ?? 0)
    if (y < 80 || moved < -2) setAway(false)
    else if (moved > 2) setAway(true)
  })

  const raised = scrolled || open || shown !== null
  const isActive = (item: MenuItem) => item.groups.some((group) => group.links.some(({ href }) => pathname === href || pathname.startsWith(`${href}/`)))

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
    <header className={clsx('on-white sticky top-0 z-40 bg-transparent transition-transform duration-300 ease-out focus-within:translate-y-0', away && !open && shown === null && '-translate-y-full')}>
      {/* The ground is its own layer, so it can fade in under the words without touching them. */}
      <span aria-hidden="true" className={clsx('absolute inset-0 -z-10 border-b bg-ground transition-[opacity,border-color] duration-500 ease-out', raised ? 'border-line' : 'border-transparent')} />
      <div className="flex h-18 items-center px-5 lg:px-6">
        <Link href="/" aria-label="Foxraft home" className="-m-2 flex w-fit shrink-0 p-2 lg:mr-5 lg:w-32" onClick={() => setOpenedAt(null)}>
          <Logo className="h-7 w-auto sm:h-8" />
        </Link>

        <MainNav menu={menu} shown={shown} onShow={setShown} isActive={isActive} />

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link href="/contact" className={clsx('inline-flex min-h-11 items-center whitespace-nowrap rounded-md bg-coal px-5 text-[0.9375rem] font-medium text-[#ffffff] transition hover:bg-coal/85 active:scale-[0.98]', open && 'invisible')}>Get started</Link>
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
              <motion.span className="absolute left-0 top-0 h-0.5 w-6 bg-ink" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25 }} />
              <motion.span className="absolute bottom-0 left-0 h-0.5 w-6 bg-ink" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25 }} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>{open && <PhoneMenu menu={menu} isActive={isActive} onClose={() => setOpenedAt(null)} />}</AnimatePresence>
    </header>
  )
}
