'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { GetStarted } from '@/components/kit/get-started'
import type { MenuItem } from '@/data/menu'

/** The menu on phones and tablets: the whole screen below the bar, with one group opened at a time and the button within reach of a thumb. */
export function PhoneMenu({ menu, isActive, onClose }: { menu: MenuItem[]; isActive: (item: MenuItem) => boolean; onClose: () => void }) {
  const [part, setPart] = useState(menu.find(isActive)?.label ?? null)
  return (
    <motion.nav
      id="mobile-menu"
      aria-label="Main"
      className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col bg-white lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(event) => (event.target as Element).closest('a') && onClose()}
    >
      <ul className="shell grow overflow-y-auto overscroll-contain">
        {menu.map((item, index) => {
          const open = part === item.label
          return (
            <li key={item.label} className="border-b border-line">
              <button type="button" aria-expanded={open} aria-controls={`sub-${index}`} onClick={() => setPart(open ? null : item.label)} className="flex w-full items-center justify-between py-5 text-left text-title">
                {item.label}<ChevronDown size={24} aria-hidden="true" className={clsx('transition-transform duration-200', open && 'rotate-180')} />
              </button>
              <div id={`sub-${index}`} hidden={!open} className="pb-5 [&:not([hidden])]:animate-[panel_300ms_var(--ease-out)]">
                {item.groups.map((group, i) => (
                  <div key={group.title ?? i} className="mb-3">
                    {group.title && <p className="mt-2 text-sm text-soft">{group.title}</p>}
                    <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href} className="flex min-h-11 items-center text-lead">{link.label}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
      <div className="shell border-t border-line py-4"><GetStarted className="w-full justify-between">Get started</GetStarted></div>
    </motion.nav>
  )
}
