'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/icon'
import { products } from '@/data/products'

/** Follows the reader down the page and marks the product on screen. */
export function ProductNav() {
  const [active, setActive] = useState<string>(products[0]!.id)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-35% 0px -60% 0px' })
    products.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) watcher.observe(section)
    })
    return () => watcher.disconnect()
  }, [])

  // On small screens the bar scrolls sideways, so keep the active name in view.
  useEffect(() => {
    const row = list.current
    const item = row?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (row && item) row.scrollTo({ left: item.offsetLeft - 20, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label="Products on this page" className="sticky top-18 z-30 border-y border-line bg-white">
      <ul ref={list} className="shell relative flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {products.map((product) => {
          const on = product.id === active
          return (
            <li key={product.id} data-id={product.id} className="relative shrink-0 lg:flex-1">
              <a href={`#${product.id}`} aria-current={on ? 'true' : undefined} className={clsx('flex min-h-14 items-center gap-2.5 px-3 font-medium outline-offset-[-3px] transition-colors lg:justify-center', on ? 'text-ink' : 'text-soft hover:text-ink')}>
                <Icon name={product.icon} size={18} />
                {product.name.replace('Foxraft ', '')}
              </a>
              {on && <motion.span layoutId="product-active" className="absolute inset-x-0 bottom-0 h-[3px] bg-fox" transition={{ type: 'spring', bounce: 0.12, duration: 0.5 }} />}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
