'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { MenuPicture } from './menu-picture'
import type { MenuItem } from '@/data/menu'

/** The menu on wide screens. Each label opens a panel under the bar, on hover or on click, and the other labels step back while it's open. Pointing at a link shows that page's picture. */
export function MainNav({ menu, shown, onShow, isActive }: { menu: MenuItem[]; shown: string | null; onShow: (next: string | null) => void; isActive: (item: MenuItem) => boolean }) {
  const nav = useRef<HTMLElement>(null)
  const hovering = useRef(false)
  const [pointed, setPointed] = useState<string | null>(null)
  // Opening and closing both wait a moment, so the pointer can cross other labels on its way to a panel.
  const waiting = useRef<ReturnType<typeof setTimeout>>(undefined)
  const turnTo = (label: string | null) => {
    clearTimeout(waiting.current)
    onShow(label)
  }
  const soon = (label: string | null, ms: number) => {
    clearTimeout(waiting.current)
    waiting.current = setTimeout(() => onShow(label), ms)
  }

  useEffect(() => {
    if (!shown) return
    const onPointer = (event: PointerEvent) => !nav.current?.contains(event.target as Node) && onShow(null)
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [shown, onShow])

  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !shown) return
    nav.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
    turnTo(null)
  }
  // Hovering has already opened it, so a click of the mouse keeps it open.
  const press = (event: MouseEvent, label: string) => turnTo(shown === label && !(hovering.current && event.detail > 0) ? null : label)

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="hidden h-full lg:block"
      onKeyDown={onKey}
      onPointerEnter={(event) => { hovering.current = event.pointerType === 'mouse' }}
      onPointerLeave={(event) => {
        hovering.current = false
        if (event.pointerType === 'mouse') soon(null, 200)
      }}
      onBlur={(event) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && turnTo(null)}
      onClick={(event) => (event.target as Element).closest('a') && turnTo(null)}
    >
      <ul className="flex h-full items-stretch">
        {menu.map((item, index) => {
          const open = shown === item.label
          return (
            <li
              key={item.label}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'mouse') return
                setPointed(null)
                soon(item.label, shown ? 90 : 60)
              }}
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`panel-${index}`}
                onClick={(event) => press(event, item.label)}
                className={clsx('flex h-full items-center whitespace-nowrap px-3.5 text-[0.9375rem] transition-colors duration-200 xl:px-4', shown && !open ? 'text-soft' : 'text-ink', isActive(item) && 'font-medium')}
              >
                {item.label}
              </button>
              <div id={`panel-${index}`} className={clsx('absolute inset-x-0 top-full border-b border-line bg-white transition-[opacity,visibility] duration-200 ease-out', open ? 'visible opacity-100' : 'invisible opacity-0')}>
                <div className={clsx('grid min-h-88 grid-cols-12 gap-x-8 px-5 pb-12 pt-8 lg:px-6', open && 'animate-[panel_350ms_var(--ease-out)]')}>
                  <div className="col-span-6 flex gap-x-16 pl-[8.25rem]">
                    {item.groups.map((group, i) => (
                      <div key={group.title ?? i}>
                        {group.title ? <p className="mb-2 text-sm text-soft">{group.title}</p> : null}
                        <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href} onPointerEnter={() => setPointed(link.href)} onFocus={() => setPointed(link.href)} className="flex min-h-9 items-center whitespace-nowrap text-[1.0625rem] decoration-fox decoration-2 underline-offset-[6px] hover:underline pointer-coarse:min-h-11">{link.label}</Link></li>)}</ul>
                      </div>
                    ))}
                  </div>
                  <MenuPicture links={item.groups.flatMap(({ links }) => links)} pointed={pointed} open={open} />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
