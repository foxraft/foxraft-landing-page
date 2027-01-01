'use client'

import { Pause, Play } from 'lucide-react'
import { useAnimationFrame, useInView, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/button'

/** The picture at the front of the ring finishes the headline. */
const scenes = [
  ['port', 'ports'],
  ['surgery', 'hospitals'],
  ['factory', 'factories'],
  ['rail', 'railways'],
  ['city', 'cities'],
  ['wind', 'energy'],
  ['lab', 'laboratories'],
  ['government', 'government'],
  ['harvest', 'farms'],
  ['servers', 'data'],
] as const

const STEP = (Math.PI * 2) / scenes.length
/** The front of the ring is at the lower left, and the back at the upper right. */
const FRONT = Math.PI / 2 + 0.45
const SECONDS_EACH = 3

/** Where a picture stands, in shares of the section, so it fits every screen without measuring. Rounded, so the server and the browser agree. */
function place(index: number, turn: number) {
  const angle = FRONT + index * STEP - turn
  const x = Math.cos(angle).toFixed(4)
  const y = (Math.sin(angle) - Math.cos(angle) * 0.12).toFixed(4)
  const scale = (0.69 + 0.31 * Math.cos(angle - FRONT)).toFixed(4)
  return `translate(calc(${x} * var(--rx)), calc(${y} * var(--ry))) scale(${scale})`
}

/** Places where the work is real, turning slowly around one sentence. */
export function Ring() {
  const section = useRef<HTMLElement>(null)
  const tiles = useRef<(HTMLLIElement | null)[]>([])
  const turn = useRef(0)
  const inView = useInView(section)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [front, setFront] = useState(0)

  useAnimationFrame((_, delta) => {
    if (!inView || still || paused) return
    // A long gap between frames, after another tab for example, must not make the ring jump.
    turn.current += (Math.min(delta, 50) / 1000 / SECONDS_EACH) * STEP
    tiles.current.forEach((tile, index) => { if (tile) tile.style.transform = place(index, turn.current) })
    setFront(Math.round(turn.current / STEP) % scenes.length)
  })

  const Glyph = paused ? Play : Pause

  return (
    // The dark ground shows behind the rounded corners.
    <div className="bg-night">
      <section ref={section} aria-labelledby="ring-title" className="day relative grid min-h-(--high) place-items-center overflow-clip rounded-t-xl [--high:max(40rem,100svh)] [container-type:inline-size]">
        <ul aria-hidden="true" className="absolute left-1/2 top-1/2 [--rx:47cqw] [--ry:calc(var(--high)*0.34)] [--tile:clamp(5.25rem,min(11.5cqw,var(--high)*0.18),12rem)] md:[--rx:39cqw]">
          {scenes.map(([name], index) => (
            <li key={name} ref={(node) => { tiles.current[index] = node }} style={{ transform: place(index, 0) }} className="absolute -left-[calc(var(--tile)/2)] -top-[calc(var(--tile)/2)] size-(--tile) overflow-hidden rounded-xl bg-paper will-change-transform">
              {/* A static export has no image server. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/scenes/${name}.webp`} alt="" loading="lazy" className="size-full object-cover" />
            </li>
          ))}
        </ul>

        <div className="relative flex flex-col items-center px-5 text-center">
          <h2 id="ring-title" className="text-display">
            <span className="sr-only">Built for real ports, hospitals, factories, railways, cities and energy.</span>
            <span aria-hidden="true" className="block">Built for real</span>
            <span key={front} aria-hidden="true" className="rise"><span>{scenes[front]![1]}<span className="ml-[0.07em] inline-block size-[0.16em] bg-fox" /></span></span>
          </h2>
          <ButtonLink href="/contact" look="ink" className="mt-8 rounded-md">Get started</ButtonLink>
        </div>

        <button type="button" onClick={() => setPaused(!paused)} aria-label={`${paused ? 'Play' : 'Pause'} the turning pictures`} className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-md text-soft transition-colors hover:text-ink motion-reduce:hidden lg:left-6">
          <Glyph size={16} aria-hidden="true" />
        </button>
      </section>
    </div>
  )
}
