'use client'

import { motion } from 'motion/react'
import { UserRound } from 'lucide-react'
import { useState } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { Choices } from '@/components/ui/choices'
import { productById } from '@/data/products'
import type { Industry } from '@/types'

/** What four systems know, what it adds up to, and the person who decides. Mount it afresh for each example. */
export function WorkedExample({ example }: { example: Industry['example'] }) {
  const [pick, setPick] = useState(example.options[0]!.id)
  const count = example.signals.length
  return (
    <div className="border border-line bg-paper">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-5 py-2.5 text-[0.9375rem] sm:px-8">
        <ProductMark id={example.product} className="size-5" />
        <span className="font-medium">{productById(example.product).name}</span>
        <span className="text-soft">{example.place}</span>
        <span className="text-sm text-soft sm:ml-auto">Invented example</span>
      </div>

      <div className="px-5 pb-8 pt-7 sm:px-8 sm:pt-9">
        <h3 className="max-w-[26ch] text-title">{example.name}</h3>

        <div className="mt-8 grid md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]">
          <div>
            <p className="pb-3 text-soft">What the systems know</p>
            <ul className="grid border-t border-line md:auto-rows-fr">
              {example.signals.map(({ source, says }) => (
                <li key={source} className="flex flex-col justify-center border-b border-line py-3 md:min-h-[4.75rem]">
                  <span className="text-[0.9375rem] text-soft">{source}</span>
                  <span className="mt-0.5 font-medium leading-snug">{says}</span>
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="flex flex-col max-md:hidden">
            <p className="invisible pb-3">.</p>
            <svg viewBox="0 0 64 100" preserveAspectRatio="none" fill="none" className="min-h-0 w-full flex-1 stroke-fox">
              {example.signals.map(({ source }, i) => (
                <motion.path key={source} d={`M6 ${((i + 0.5) * 100) / count}H32V50H64`} vectorEffect="non-scaling-stroke" strokeWidth="1.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.35 }} />
              ))}
            </svg>
          </div>
          <span aria-hidden="true" className="ml-5 block h-8 w-px bg-fox md:hidden" />

          <div className="flex flex-col">
            <p className="pb-3 text-soft max-md:sr-only">What it adds up to</p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }} className="flex flex-1 items-center border-2 border-fox bg-night p-6">
              <p className="text-head font-medium">{example.finding}</p>
            </motion.div>
          </div>
        </div>

        <div className="mt-10 grid gap-x-16 gap-y-5 border-t border-line pt-7 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2.5 font-medium"><UserRound size={19} aria-hidden="true" className="text-fox" />{example.who} decides</p>
            <Choices label={`${example.who} decides`} options={example.options} value={pick} onChange={setPick} nudge className="mt-4" />
          </div>
          <div aria-live="polite">
            <p className="text-soft">What happens next</p>
            <motion.p key={pick} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="mt-2 max-w-[42ch] text-[1.0625rem] leading-relaxed md:min-h-[5.2rem]">{example.options.find(({ id }) => id === pick)!.then}</motion.p>
          </div>
        </div>
      </div>
    </div>
  )
}
