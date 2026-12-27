'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/ui/icon'
import { Reveal } from '@/components/ui/reveal'
import { handovers } from '@/data/landing'
import { products } from '@/data/products'
import { tools } from '@/data/tools'

/** Boxes on a shelf: height and finish for each product, in order. */
const boxes = ['h-[86%] bg-ink text-white', 'h-full bg-fox', 'h-[72%] bg-white ring-1 ring-inset ring-ink', 'h-[92%] bg-peach', 'h-[78%] bg-ink text-white']

export function Ecosystem() {
  const [tool, setTool] = useState(1)
  const picked = tools[tool]!

  return (
    <section id="raas" className="border-t border-line" aria-labelledby="ecosystem-title">
      <div className="shell pb-24 pt-24 lg:pb-40 lg:pt-36">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-16">
          <Reveal className="lg:col-span-9"><h2 id="ecosystem-title" className="max-w-[15ch] text-display">One partner. Multiple ways to get things done.</h2></Reveal>
        </div>

        <div className="mt-16 grid gap-x-16 gap-y-24 lg:mt-24 lg:grid-cols-12 lg:gap-y-32">
          {/* Products: something you take off a shelf */}
          <div className="lg:col-span-7">
            <div className="flex h-72 items-end gap-1.5 border-b-2 border-ink sm:gap-2.5 lg:h-[25rem]">
              {products.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products#${product.id}`}
                  aria-label={product.name}
                  className={clsx('group relative flex flex-1 origin-bottom flex-col justify-between rounded-t-sm p-2.5 transition-transform duration-300 ease-out hover:-translate-y-3 focus-visible:-translate-y-3 sm:p-4', boxes[index])}
                >
                  <Icon name={product.icon} size={22} />
                  <span className="[writing-mode:vertical-rl] rotate-180 self-start text-[clamp(1.3rem,0.9rem+1.7vw,2.4rem)] font-medium leading-none tracking-[-0.04em]">{product.name.replace('Foxraft ', '')}</span>
                </Link>
              ))}
            </div>
            <div className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-[auto_minmax(0,1fr)]">
              <h3 className="text-title">Products</h3>
              <div className="sm:pt-2">
                <p className="max-w-[38ch] text-lead">Ready-to-use solutions for specific business challenges.</p>
                <p className="mt-2 max-w-[42ch] text-[1.0625rem] text-soft">Your team runs it, and you pay for access.</p>
                <Link href="/products" className="textlink mt-5 inline-block">Explore products</Link>
              </div>
            </div>
          </div>

          {/* Services: a list that gets crossed off */}
          <div className="lg:col-span-5 lg:pt-36">
            <motion.ul initial="open" whileInView="done" viewport={{ once: true, amount: 0.6 }} className="border-l-2 border-fox pl-6">
              {handovers.map((job, index) => (
                <li key={job} className="py-1.5 text-head font-medium">
                  <span className="relative inline-block">
                    <motion.span variants={{ open: { opacity: 1 }, done: { opacity: 0.5, transition: { delay: 0.35 + index * 0.32 } } }} className="block">{job}</motion.span>
                    <motion.span aria-hidden="true" variants={{ open: { scaleX: 0 }, done: { scaleX: 1, transition: { duration: 0.35, delay: 0.3 + index * 0.32, ease: 'easeOut' } } }} className="absolute -inset-x-1 top-[54%] h-[3px] origin-left bg-fox" />
                  </span>
                </li>
              ))}
            </motion.ul>
            <h3 className="mt-10 text-title">Services</h3>
            <p className="mt-3 max-w-[38ch] text-lead">We take ownership of execution and deliver the required outcome.</p>
            <p className="mt-2 max-w-[42ch] text-[1.0625rem] text-soft">We call it Results as a Service. You pay for each result that meets the standard we agreed.</p>
            <Link href="/solutions/?delivery=results" className="textlink mt-5 inline-block">Explore services</Link>
          </div>

          {/* Tools: a pegboard */}
          <div className="grid gap-x-16 gap-y-8 lg:col-span-12 lg:grid-cols-12 lg:items-end">
            <div className="max-lg:order-2 lg:col-span-4">
              <h3 className="text-title">Tools</h3>
              <p className="mt-3 max-w-[34ch] text-lead">Purpose-built utilities that make business operations more efficient.</p>
              <p className="mt-2 text-[1.0625rem] text-soft">Each does one job. Use one, or join several.</p>
              <Link href="/tools" className="textlink mt-5 inline-block">Explore all {tools.length} tools</Link>
            </div>
            <div className="lg:col-span-8">
              <div className="flex min-h-[6.75rem] flex-col justify-end pb-5 sm:min-h-[4.5rem]" aria-live="polite">
                <p className="text-lead"><span className="font-medium">{picked.name}.</span> <span className="text-soft">{picked.does}</span></p>
              </div>
              <ul className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12">
                {tools.map((entry, index) => (
                  <li key={entry.id} className="relative grid aspect-square place-items-center before:absolute before:-left-[3px] before:-top-[3px] before:size-1.5 before:rounded-full before:bg-ink/20 after:absolute after:-bottom-[3px] after:-right-[3px] after:size-1.5 after:rounded-full after:bg-ink/20">
                    <button
                      type="button"
                      aria-label={entry.name}
                      aria-pressed={index === tool}
                      onClick={() => setTool(index)}
                      onFocus={() => setTool(index)}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && setTool(index)}
                      className={clsx('grid size-[74%] place-items-center rounded-md transition duration-200', index === tool ? '-rotate-6 scale-110 bg-fox' : 'bg-white ring-1 ring-inset ring-ink/20')}
                    >
                      <Icon name={entry.icon} size={22} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
