'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { UserRound } from 'lucide-react'
import { useState } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { Live } from '@/components/drawing/live'
import { Choices } from '@/components/ui/choices'
import { Sim } from '@/components/ui/sim'
import { productById } from '@/data/products'
import type { Industry, ProductId } from '@/types'

/** What the person does with the choice, and what the product does with their answer. */
const roles: Record<ProductId, { person: string; answer: string }> = {
  span: { person: 'decides', answer: 'What Span does next' },
  bearing: { person: 'decides', answer: 'What that would mean' },
  den: { person: 'approves', answer: 'What Den does next' },
}

/** The data holds one short text for each option. Each sentence gets its own line. */
const sentences = (text: string) => text.replace(/\. /g, '.\n').split('\n')

/** What four systems know, what it adds up to, and the person who decides. Mount it afresh for each example. */
export function WorkedExample({ example }: { example: Industry['example'] }) {
  const [pick, setPick] = useState(example.options[0]!.id)
  const count = example.signals.length
  const role = roles[example.product]
  const title = `${example.who} ${role.person}`
  return (
    <div className="border border-line bg-paper">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-5 py-2.5 text-[0.9375rem] sm:px-8">
        <ProductMark id={example.product} className="size-5" />
        <span className="font-medium">{productById(example.product).name}</span>
        <span className="text-soft">{example.place}</span>
        <Sim className="sm:ml-auto">Invented example</Sim>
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
              <p className="text-balance text-head font-medium">{example.finding}</p>
            </motion.div>
          </div>
        </div>

        <Live className="mt-10 grid gap-x-16 gap-y-7 border-t border-line pt-7 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2.5 font-medium"><UserRound size={19} aria-hidden="true" className="text-fox" />{title}</p>
            <Choices label={title} options={example.options} value={pick} onChange={setPick} nudge className="mt-4" />
          </div>
          <div aria-live="polite">
            <p className="text-soft">{role.answer}</p>
            {/* Every option lies in the same place, so the longest one sets the height and nothing moves. */}
            <div className="mt-3 grid">
              {example.options.map(({ id, then }) => (
                <ul key={id} className={clsx('col-start-1 row-start-1 border-t border-line transition-opacity duration-300', id === pick ? 'opacity-100' : 'invisible opacity-0')}>
                  {sentences(then).map((line) => (
                    <li key={line} className="flex gap-3 border-b border-line py-2.5 leading-snug"><span aria-hidden="true" className="mt-[0.45em] size-1.5 shrink-0 bg-fox" /><span className="text-balance">{line}</span></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </Live>
      </div>
    </div>
  )
}
