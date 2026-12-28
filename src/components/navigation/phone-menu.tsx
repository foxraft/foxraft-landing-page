'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { Status } from '@/components/ui/status'
import type { MenuItem, MenuLink, MenuPanel } from '@/data/menu'
import { site } from '@/data/site'
import { ProductLine } from './product-line'

/** The menu on phones and tablets: the whole screen below the bar, with one item opened at a time and the button within reach of a thumb. */
export function PhoneMenu({ menu, isActive, onClose }: { menu: MenuItem[]; isActive: (href: string) => boolean; onClose: () => void }) {
  const [part, setPart] = useState(menu.find((item) => item.panel && isActive(item.href))?.href ?? null)
  return (
    <motion.nav
      id="mobile-menu"
      aria-label="Main"
      className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col bg-night lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(event) => (event.target as Element).closest('a') && onClose()}
    >
      <div className="flex grow flex-col overflow-y-auto overscroll-contain">
        <ul className="shell">
          {menu.map((item, index) => {
            const open = part === item.href
            return (
              <motion.li key={item.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * index, duration: 0.35 }} className="border-b border-seam">
                <div className="flex items-center">
                  <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className="flex flex-1 items-center gap-4 py-5 text-title font-medium">
                    {item.label}
                    {isActive(item.href) && <span className="size-3 bg-fox" />}
                  </Link>
                  {item.panel && (
                    <button type="button" aria-expanded={open} aria-controls={`sub-${index}`} aria-label={`More in ${item.label}`} onClick={() => setPart(open ? null : item.href)} className="-mr-3 grid size-12 place-items-center text-ash">
                      <ChevronDown size={24} aria-hidden="true" className={clsx('transition-transform duration-200', open && 'rotate-180')} />
                    </button>
                  )}
                </div>
                {item.panel && <div id={`sub-${index}`} hidden={!open} className="pb-5 [&:not([hidden])]:animate-[panel_300ms_var(--ease-out)]"><Part panel={item.panel} /></div>}
              </motion.li>
            )
          })}
        </ul>
        <p className="shell mt-auto pb-7 pt-12 text-sub text-ash">{site.tagline}</p>
      </div>
      <div className="shell border-t border-seam py-4"><ButtonLink href="/contact" className="w-full">Start a conversation</ButtonLink></div>
    </motion.nav>
  )
}

function Part({ panel }: { panel: MenuPanel }) {
  return (
    <>
      {panel.look === 'products' ? (
        <ul>
          {panel.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="grid grid-cols-[1fr_7rem] items-center gap-x-5 py-3 sm:grid-cols-[1fr_10rem]">
                <span>
                  <span className="block text-sub font-medium">{link.label} <span className="text-ash">{link.verb}</span></span>
                  <span className="mt-1 block max-w-[34ch] text-[0.9375rem] leading-snug text-ash">{link.note}</span>
                </span>
                <ProductLine id={link.id} className="w-full [stroke-width:3]" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Links links={panel.links} />
      )}
      <Links links={panel.more} quiet>{panel.look === 'products' && <li><Status id="direction" label="In development" className="min-h-11" /></li>}</Links>
    </>
  )
}

function Links({ links, quiet, children }: { links: MenuLink[]; quiet?: boolean; children?: ReactNode }) {
  return (
    <ul className={clsx('grid grid-cols-2 gap-x-5', quiet && 'mt-2 text-ash')}>
      {children}
      {links.map((link) => <li key={link.href}><Link href={link.href} className="flex min-h-11 items-center text-base leading-snug">{link.label}</Link></li>)}
    </ul>
  )
}
