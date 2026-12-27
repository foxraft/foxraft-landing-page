'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import type { MenuItem } from '@/data/menu'
import { site } from '@/data/site'

/** The label of each item is a link; the arrow beside it opens what's inside. With a mouse, hovering opens it too. */
export function Header({ menu }: { menu: MenuItem[] }) {
  const pathname = usePathname()
  // Remembering where the menu was opened closes it as soon as the page changes.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const [scrolled, setScrolled] = useState(false)
  const [panel, setPanel] = useState<string | null>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  // Closing waits a moment, so the pointer can cross from a label to its panel.
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined)
  const show = (href: string) => {
    clearTimeout(leaving.current)
    setPanel(href)
  }
  const hideSoon = () => {
    clearTimeout(leaving.current)
    leaving.current = setTimeout(() => setPanel(null), 160)
  }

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
    <header className={clsx('night sticky top-0 z-40 border-b transition-colors duration-300', scrolled || open || panel ? 'border-seam' : 'border-transparent', pathname === '/' && !scrolled && !open && !panel && 'bg-transparent')}>
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Foxraft home" className="-m-2 p-2" onClick={() => setOpenedAt(null)}>
          <Logo className={clsx('h-8 w-auto origin-left transition-transform duration-300 ease-out', scrolled && 'lg:scale-[0.88]')} />
        </Link>

        <nav
          aria-label="Main"
          className="hidden h-full lg:block"
          onPointerLeave={(event) => event.pointerType === 'mouse' && hideSoon()}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPanel(null)}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !panel) return
            document.getElementById(`more-${menu.findIndex(({ href }) => href === panel)}`)?.focus()
            setPanel(null)
          }}
        >
          <ul className="flex h-full items-stretch gap-4 xl:gap-7">
            {menu.map((item, index) => {
              const shown = panel === item.href
              const here = active(item.href)
              return (
                <li key={item.href} className="group" onPointerEnter={(event) => event.pointerType === 'mouse' && show(item.href)}>
                  <div className="relative flex h-full items-center">
                    <Link href={item.href} onClick={() => setPanel(null)} aria-current={here ? 'page' : undefined} className={clsx('flex h-full items-center whitespace-nowrap pl-2 text-[0.9375rem] transition-colors', here ? 'font-medium text-bone' : shown ? 'text-bone' : 'text-[#c4c6c7] hover:text-bone')}>
                      {item.label}
                    </Link>
                    <button id={`more-${index}`} type="button" aria-expanded={shown} aria-controls={`panel-${index}`} aria-label={`More in ${item.label}`} onClick={() => (shown ? setPanel(null) : show(item.href))} className="grid h-11 w-7 place-items-center text-ash hover:text-bone">
                      <ChevronDown size={14} aria-hidden="true" className={clsx('transition-transform duration-200', shown && 'rotate-180')} />
                    </button>
                    {here ? <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-px h-[3px] bg-fox" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} /> : <span aria-hidden="true" className={clsx('absolute inset-x-2 -bottom-px h-[3px] origin-left bg-bone transition-transform duration-300 ease-out', !shown && 'scale-x-0')} />}
                  </div>
                  <div id={`panel-${index}`} hidden={!shown} className="absolute inset-x-0 top-full border-y border-seam bg-night [&:not([hidden])]:animate-[panel_220ms_var(--ease-out)]">
                    <div className="shell grid grid-cols-12 gap-x-8 pb-10 pt-8">
                      <Link href={item.href} onClick={() => setPanel(null)} className="col-span-3 self-start text-sub font-medium decoration-fox decoration-2 underline-offset-4 hover:underline">{item.label}</Link>
                      <div className={clsx('col-span-9 grid gap-x-8 gap-y-8', item.columns.length > 2 ? 'grid-cols-3' : 'grid-cols-2')}>
                        {item.columns.map((column, at) => (
                          <div key={at}>
                            <p className="min-h-5 text-sm text-ash">{column.title}</p>
                            <ul className="mt-2">
                              {column.links.map((link) => <li key={link.href}><Link href={link.href} onClick={() => setPanel(null)} className="inline-block py-1.5 text-[0.9375rem] font-medium decoration-fox decoration-2 underline-offset-4 hover:underline">{link.label}{link.note && <span className="block font-normal text-ash">{link.note}</span>}</Link></li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" look="line" className="min-h-11 px-4 text-[0.9375rem] max-[359px]:hidden lg:min-h-10">Contact us</ButtonLink>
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
                {menu.map((item, index) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * index, duration: 0.35 }} className="border-b border-seam">
                    <div className="flex items-center">
                      <Link href={item.href} onClick={() => setOpenedAt(null)} aria-current={active(item.href) ? 'page' : undefined} className="flex flex-1 items-center gap-4 py-4 font-display text-[1.75rem] font-medium tracking-tight">
                        {item.label}
                        {active(item.href) && <span className="size-3 rounded-[2px] bg-fox" />}
                      </Link>
                      <button type="button" aria-expanded={panel === item.href} aria-controls={`sub-${index}`} aria-label={`More in ${item.label}`} onClick={() => setPanel(panel === item.href ? null : item.href)} className="-mr-2 grid size-12 place-items-center">
                        <ChevronDown size={24} aria-hidden="true" className={clsx('transition-transform duration-200', panel === item.href && 'rotate-180')} />
                      </button>
                    </div>
                    <ul id={`sub-${index}`} hidden={panel !== item.href} className="pb-4">
                      {item.columns.flatMap(({ links }) => links).map((link) => <li key={link.href}><Link href={link.href} onClick={() => { setOpenedAt(null); setPanel(null) }} className="flex min-h-11 items-center text-lead text-ash">{link.label}</Link></li>)}
                    </ul>
                  </motion.li>
                ))}
              </ul>
              <div>
                <ButtonLink href="/contact" className="w-full">Contact us</ButtonLink>
                <p className="mt-5 text-ash">{site.tagline}</p>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
