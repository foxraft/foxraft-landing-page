'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { FOX_HEAD_PATH } from '@/components/brand/logo'
import { offerLayers, type OfferLayer } from '@/data/home'

const HALF = 205
const THICK = 24
const GAP = 92
const CX = 230

/** Four slabs, each resting on the ones it uses. */
export function OfferStack() {
  const [active, setActive] = useState(3)
  const list = [...offerLayers].reverse()

  return (
    <section className="shell band">
      <h2 className="max-w-[16ch] text-title">Each layer does more of the work for you</h2>
      <div className="mt-12 grid items-center gap-x-20 gap-y-10 lg:mt-16 lg:grid-cols-2">
        <svg viewBox="0 0 460 560" className="mx-auto w-full max-w-[21rem] sm:max-w-[27rem] lg:max-w-[34rem]" aria-hidden="true">
          {offerLayers.map((layer, index) => (
            <Slab key={layer.id} layer={layer} index={index} active={active} onSelect={() => setActive(index)} />
          ))}
        </svg>

        <div className="border-t border-ink/15">
          {list.map((layer) => {
            const index = offerLayers.indexOf(layer)
            const open = index === active
            return (
              <div key={layer.id} className="border-b border-ink/15">
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`layer-${layer.id}`} onClick={() => setActive(index)} className="flex w-full flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 text-left">
                    <span className={clsx('font-display text-head font-medium transition-colors', open ? 'text-ink' : 'text-mute')}>{layer.name}</span>
                    <span className="font-sans text-base font-normal text-soft">{layer.line}</span>
                  </button>
                </h3>
                <motion.div
                  id={`layer-${layer.id}`}
                  initial={false}
                  animate={open ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                  transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-7">
                    <p className="max-w-[48ch] text-lead text-soft">{layer.text}</p>
                    <Link href={layer.href} className="textlink mt-5 inline-block">{layer.link}</Link>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Slab({ layer, index, active, onSelect }: { layer: OfferLayer; index: number; active: number; onSelect: () => void }) {
  const cy = 430 - index * GAP
  const h = HALF / 2
  const selected = index === active
  const used = index < active
  const top = `M${CX} ${cy - h}L${CX + HALF} ${cy}L${CX} ${cy + h}L${CX - HALF} ${cy}Z`
  const left = `M${CX - HALF} ${cy}L${CX} ${cy + h}V${cy + h + THICK}L${CX - HALF} ${cy + THICK}Z`
  const right = `M${CX + HALF} ${cy}L${CX} ${cy + h}V${cy + h + THICK}L${CX + HALF} ${cy + THICK}Z`
  const ghost = !selected && !used

  return (
    <motion.g
      onClick={onSelect}
      className="cursor-pointer"
      initial={false}
      animate={{ y: selected ? -10 : ghost ? -18 : 0, opacity: ghost ? 0.45 : 1 }}
      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
      strokeLinejoin="round"
      stroke="#171717"
      strokeWidth="1.5"
      strokeDasharray={ghost ? '4 5' : undefined}
    >
      <path d={left} className={clsx('transition-[fill] duration-300', selected ? 'fill-ember' : 'fill-paper')} />
      <path d={right} className={clsx('transition-[fill] duration-300', selected ? 'fill-ember' : 'fill-line')} />
      <path d={top} className={clsx('transition-[fill] duration-300', selected ? 'fill-fox' : 'fill-white')} />
      <g transform={`matrix(${HALF / 100} ${h / 100} ${-HALF / 100} ${h / 100} ${CX} ${cy - h})`} fill="none" strokeDasharray="none">
        <Pattern id={layer.id} lit={selected} />
      </g>
    </motion.g>
  )
}

/** Drawn on a 100 × 100 square, then laid flat on the slab. */
function Pattern({ id, lit }: { id: OfferLayer['id']; lit: boolean }) {
  if (id === 'tools')
    return [0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3].map((col) => <rect key={`${row}${col}`} x={12 + col * 21} y={12 + row * 21} width="13" height="13" rx="2" strokeWidth="0.8" className="fill-white" />))
  if (id === 'products')
    return [0, 1].flatMap((row) => [0, 1].map((col) => (
      <g key={`${row}${col}`} strokeWidth="0.8">
        <rect x={12 + col * 41} y={12 + row * 41} width="35" height="35" rx="3" className="fill-white" />
        <path d={`M${12 + col * 41} ${21 + row * 41}h35`} />
      </g>
    )))
  if (id === 'services')
    return (
      <g strokeWidth="0.8">
        <path d="M24 24H76V76H24Z" />
        {[[24, 24], [76, 24], [76, 76], [24, 76]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="12" className="fill-white" />)}
      </g>
    )
  return (
    <g transform="translate(50 50) rotate(-45) scale(0.62) translate(-50 -45)" stroke="none">
      <path d={FOX_HEAD_PATH} className={lit ? 'fill-ink' : 'fill-fox'} />
    </g>
  )
}
