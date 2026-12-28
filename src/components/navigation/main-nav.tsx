'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, type MouseEvent } from 'react'
import type { MenuItem } from '@/data/menu'
import { MenuPanel } from './menu-panel'

/** The open panel. `swapped` means it took over from another one, so only its contents move. */
export type Shown = { href: string; swapped: boolean } | null

/** The menu on wide screens. The label of an item is a link; the arrow beside it opens its panel. With a mouse, hovering opens it too. */
export function MainNav({ menu, shown, onShow, isActive }: { menu: MenuItem[]; shown: Shown; onShow: (next: Shown) => void; isActive: (href: string) => boolean }) {
  const nav = useRef<HTMLElement>(null)
  const hovering = useRef(false)

  // Opening and closing both wait a moment, so the pointer can cross other labels on its way to a panel.
  const waiting = useRef<ReturnType<typeof setTimeout>>(undefined)
  const soon = (next: string | null, ms: number) => {
    clearTimeout(waiting.current)
    waiting.current = setTimeout(() => turnTo(next), ms)
  }
  const turnTo = (href: string | null) => {
    clearTimeout(waiting.current)
    if (href !== (shown?.href ?? null)) onShow(href ? { href, swapped: shown !== null } : null)
  }

  useEffect(() => {
    if (!shown) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (nav.current?.contains(document.activeElement)) nav.current.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      onShow(null)
    }
    const onPointer = (event: PointerEvent) => !nav.current?.contains(event.target as Node) && onShow(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [shown, onShow])

  const arrow = (event: MouseEvent, item: MenuItem, open: boolean) => {
    // Hovering has already opened it, so a click of the mouse keeps it open.
    if (open && !(hovering.current && event.detail > 0)) turnTo(null)
    else turnTo(item.href)
  }

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="-ml-2 hidden h-full lg:block"
      onPointerEnter={(event) => { hovering.current = event.pointerType === 'mouse' }}
      onPointerLeave={(event) => {
        hovering.current = false
        if (event.pointerType === 'mouse') soon(null, 200)
      }}
      onClick={(event) => (event.target as Element).closest('a') && turnTo(null)}
    >
      <ul className="flex h-full items-stretch gap-3 xl:gap-6">
        {menu.map((item, index) => {
          const open = shown?.href === item.href
          const here = isActive(item.href)
          return (
            <li
              key={item.href}
              onPointerEnter={(event) => event.pointerType === 'mouse' && soon(item.panel ? item.href : null, shown ? 120 : 60)}
              onBlur={(event) => open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && turnTo(null)}
            >
              <div className="relative flex h-full items-center">
                <Link href={item.href} aria-current={here ? 'page' : undefined} className={clsx('flex h-full items-center whitespace-nowrap pl-2 text-[0.9375rem] transition-colors', !item.panel && 'pr-2', here || open ? 'text-bone' : 'text-[#c4c6c7] hover:text-bone', here && 'font-medium')}>
                  {item.label}
                </Link>
                {item.panel && (
                  <button type="button" aria-expanded={open} aria-controls={`panel-${index}`} aria-label={`More in ${item.label}`} onClick={(event) => arrow(event, item, open)} className="grid h-11 w-7 place-items-center text-ash hover:text-bone pointer-coarse:w-11">
                    <ChevronDown size={14} aria-hidden="true" className={clsx('transition-transform duration-200', open && 'rotate-180')} />
                  </button>
                )}
                {here ? <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-px h-[3px] bg-fox" transition={{ type: 'spring', bounce: 0, duration: 0.5 }} /> : <span aria-hidden="true" className={clsx('absolute inset-x-2 -bottom-px h-[3px] origin-left bg-bone transition-transform duration-300 ease-out', !open && 'scale-x-0')} />}
              </div>
              {item.panel && (
                <div
                  id={`panel-${index}`}
                  className={clsx(
                    'absolute inset-x-0 top-full border-b border-seam bg-night transition-[opacity,visibility] ease-out',
                    open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0',
                    // From one panel to the next there's nothing to fade: the ground stays, and only what's on it changes.
                    (open ? shown.swapped : shown) ? 'duration-0' : 'duration-250',
                  )}
                >
                  <div className={clsx(open && 'animate-[panel_350ms_var(--ease-out)]')}><MenuPanel panel={item.panel} /></div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
