import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { Live } from '@/components/drawing/live'
import { GetStarted } from '@/components/kit/get-started'
import { Status } from '@/components/ui/status'

interface Spot { src: string; name: string; x: number; y: number; size: number }
interface Plan { width: number; height: number; spots: Spot[]; joins: [number, number][] }

/** Wide screens: one loose ring around the words. */
const ring: Plan = {
  width: 1440, height: 760,
  spots: [
    { src: 'port', name: 'Ports', x: 50, y: 90, size: 172 },
    { src: 'wind', name: 'Energy', x: 348, y: 34, size: 104 },
    { src: 'factory', name: 'Factories', x: 962, y: 14, size: 118 },
    { src: 'rail', name: 'Rail', x: 1206, y: 104, size: 168 },
    { src: 'harvest', name: 'Farming', x: 1112, y: 372, size: 104 },
    { src: 'surgery', name: 'Hospitals', x: 1240, y: 548, size: 140 },
    { src: 'servers', name: 'Data', x: 236, y: 372, size: 100 },
    { src: 'lab', name: 'Laboratories', x: 66, y: 540, size: 148 },
  ],
  joins: [[0, 1], [0, 6], [6, 7], [2, 3], [3, 4], [4, 5], [1, 2], [3, 5]],
}
/** Phones and tablets: half of it above the words, and half below. */
const above: Plan = {
  width: 390, height: 176,
  spots: [
    { src: 'port', name: 'Ports', x: 18, y: 26, size: 92 },
    { src: 'wind', name: 'Energy', x: 156, y: 8, size: 60 },
    { src: 'rail', name: 'Rail', x: 270, y: 44, size: 100 },
  ],
  joins: [[0, 1], [1, 2]],
}
const below: Plan = {
  width: 390, height: 176,
  spots: [
    { src: 'lab', name: 'Laboratories', x: 24, y: 40, size: 100 },
    { src: 'harvest', name: 'Farming', x: 172, y: 84, size: 60 },
    { src: 'surgery', name: 'Hospitals', x: 280, y: 14, size: 92 },
  ],
  joins: [[0, 1], [1, 2]],
}

function Drawing({ plan, className }: { plan: Plan; className?: string }) {
  const { width, height, spots, joins } = plan
  const middle = ({ x, y, size }: Spot) => `${x + size / 2} ${y + size / 2}`
  const path = ([a, b]: [number, number]) => `M${middle(spots[a]!)}L${middle(spots[b]!)}`
  const share = (value: number, of: number) => `${((value / of) * 100).toFixed(2)}%`
  return (
    <div aria-hidden="true" className={clsx('w-full', className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <svg viewBox={`0 0 ${width} ${height}`} fill="none" className="absolute inset-0 size-full">
        <path d={joins.map(path).join('')} className="stroke-edge/60" />
        {joins.map((join, i) => <path key={i} d={path(join)} pathLength={100} strokeWidth="2.5" className="pulse stroke-fox" style={{ animationDelay: `${i * -0.9}s` }} />)}
      </svg>
      {spots.map((spot) => (
        <div key={spot.name} className="absolute" style={{ left: share(spot.x, width), top: share(spot.y, height), width: share(spot.size, width) } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a static export has no image server */}
          <img src={`/scenes/${spot.src}.webp`} alt="" width="640" height="640" loading="lazy" className="aspect-square w-full rounded-lg object-cover lg:rounded-xl" />
          <span className="mt-1.5 inline-block bg-white pr-1.5 text-sm text-soft">{spot.name}</span>
        </div>
      ))}
    </div>
  )
}

/** The opening of Enterprise: words in the middle of a loose ring of workplaces, with signals running between them. */
export function Opening({ title, text, href }: { title: string; text: string; href: string }) {
  return (
    <section className="lg:px-3">
      <Live className="relative mx-auto max-w-[110rem] lg:grid lg:min-h-[38rem] lg:place-items-center">
        <Drawing plan={above} className="relative lg:hidden" />
        <Drawing plan={ring} className="relative hidden [grid-area:1/1] lg:block" />
        <div className="relative z-10 flex flex-col items-center px-5 py-14 text-center [grid-area:1/1] lg:max-w-[46%] lg:px-0 lg:pb-4 lg:pt-16">
          <h1 className="text-display font-normal">{title}</h1>
          <p className="mt-6 max-w-[38ch] text-lead text-soft">{text}</p>
          <GetStarted href={href} className="mt-8" />
          <Status id="engagement" className="mt-3 min-h-11" />
        </div>
        <Drawing plan={below} className="relative lg:hidden" />
      </Live>
      <p className="px-5 pb-4 pt-6 text-right text-sm text-soft">Some pictures made with AI</p>
    </section>
  )
}
