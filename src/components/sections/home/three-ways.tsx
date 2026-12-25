'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import { chain, deliveryModels } from '@/data/delivery'
import type { DeliveryModelId } from '@/types'

/** Product, Service and Results as a Service, compared by who carries each part of the job. */
export function ThreeWays() {
  const [active, setActive] = useState<DeliveryModelId>('results')
  const model = deliveryModels.find((entry) => entry.id === active)!

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-fox" /> Foxraft carries it</span>
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm border border-ink/40 bg-white" /> You carry it</span>
      </div>

      <div className="mt-8 grid grid-cols-5 gap-1 lg:ml-[17rem] lg:gap-1.5">
        {chain.map((link) => (
          <div key={link.name} className="pr-1 lg:pr-4">
            <p className="text-[0.75rem] font-medium leading-tight sm:text-base">{link.name}</p>
            <p className="mt-1 hidden text-sm leading-snug text-soft md:block">{link.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-5" role="radiogroup" aria-label="Ways to buy">
        {deliveryModels.map((entry) => {
          const selected = entry.id === active
          return (
            <label
              key={entry.id}
              className={clsx(
                'group block border-t py-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center',
                'border-ink/15',
              )}
            >
              <input type="radio" name="delivery" className="sr-only" checked={selected} onChange={() => setActive(entry.id)} />
              <span className="flex items-center gap-3 max-lg:mb-3">
                <span className={clsx('grid size-5 shrink-0 place-items-center rounded-full border', selected ? 'border-ink' : 'border-edge group-hover:border-ink')}>
                  {selected && <motion.span layoutId="way-dot" className="size-2.5 rounded-full bg-ink" />}
                </span>
                <span className={clsx('font-display text-sub font-medium transition-colors', !selected && 'text-soft group-hover:text-ink')}>{entry.name}</span>
              </span>
              <motion.span className="grid grid-cols-5 gap-1 lg:gap-1.5" initial="empty" whileInView="full" viewport={{ once: true, amount: 0.8 }}>
                {chain.map((link, index) => {
                  const ours = index < entry.carries
                  const last = index === chain.length - 1
                  return (
                    <span
                      key={link.name}
                      className={clsx(
                        'relative flex h-13 items-center justify-center overflow-hidden rounded-sm text-[0.75rem] font-medium transition-[height] duration-300 sm:text-[0.9375rem] lg:justify-start lg:px-4',
                        !ours && 'border border-ink/25 text-soft',
                        selected ? 'lg:h-20' : 'lg:h-13',
                      )}
                    >
                      {ours && (
                        <motion.span
                          className={clsx('absolute inset-0 origin-left bg-fox transition-opacity duration-300', !selected && 'opacity-45 group-hover:opacity-70')}
                          variants={{ empty: { scaleX: 0 }, full: { scaleX: 1, transition: { duration: 0.4, delay: index * 0.12, ease: 'easeOut' } } }}
                        />
                      )}
                      <span className="relative flex items-center gap-2">
                        {ours && last && <FoxHead className="hidden h-4 w-auto fill-ink sm:block" />}
                        {ours ? 'Foxraft' : 'You'}
                      </span>
                    </span>
                  )
                })}
              </motion.span>
            </label>
          )
        })}
      </div>

      <div className="rounded-lg border border-line bg-paper p-6 lg:p-9" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={model.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <p className="font-display text-head font-medium">{model.summary}</p>
            <dl className="grid gap-6 sm:grid-cols-3">
              {[['You buy', model.youBuy], ['You pay for', model.youPayFor], ['It suits you when', model.bestWhen]].map(([term, text]) => (
                <div key={term}>
                  <dt className="text-[0.9375rem] text-soft">{term}</dt>
                  <dd className="mt-1.5 text-[1.0625rem] font-medium leading-snug">{text}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
        <ButtonLink href={`/solutions/?delivery=${model.id}`} look="secondary" className="mt-8">
          See solutions sold this way
        </ButtonLink>
      </div>
    </div>
  )
}
