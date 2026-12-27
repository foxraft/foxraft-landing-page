'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { sheets, type SheetKind } from '@/data/landing'
import { STILL, useMedia } from '@/lib/use-media'

const COUNT = 18
const PITCH = 196
const WIDTH = 156
const LOOP = COUNT * PITCH
const SPEED = 34

/** The same "random" mess on every visit, so the server and the browser agree. */
const wobble = (index: number, salt: number) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return (value - Math.floor(value)) * 2 - 1
}
const clamp = (value: number) => Math.max(0, Math.min(1, value))

/**
 * Work drifts in from the left as a mess and leaves on the right finished.
 * The line where that happens follows the pointer.
 */
export function Crossing() {
  const root = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLDivElement | null)[]>([])
  const still = useMedia(STILL)
  const [playing, setPlaying] = useState(true)
  const playingRef = useRef(true)
  const offset = useRef(60)

  useEffect(() => {
    const box = root.current!
    let width = box.clientWidth
    const home = () => width * (width < 768 ? 0.46 : 0.4)
    let edge = home()
    let goal = edge
    let frame = 0
    let last = 0
    let visible = false

    const draw = () => {
      line.current!.style.transform = `translate3d(${edge}px,0,0)`
      items.current.forEach((node, index) => {
        if (!node) return
        const base = ((index * PITCH + offset.current) % LOOP) - PITCH
        if (base > width + PITCH) {
          node.style.visibility = 'hidden'
          return
        }
        const mess = clamp((edge - base - WIDTH * 0.35) / 330)
        const x = base + wobble(index, 1) * 62 * mess
        const y = wobble(index, 2) * 58 * mess
        const cut = clamp((edge - x) / WIDTH) * 100
        node.style.visibility = 'visible'
        node.style.zIndex = String(mess > 0 ? index % 5 : 6)
        node.style.transform = `translate3d(${x}px,${y}px,0) rotate(${wobble(index, 3) * 24 * mess}deg)`
        node.style.setProperty('--cut', `${cut}%`)
      })
    }
    const tick = (now: number) => {
      const passed = Math.min(50, last ? now - last : 16)
      last = now
      if (playingRef.current && !still) offset.current = (offset.current + (passed / 1000) * SPEED) % LOOP
      edge += (goal - edge) * (still ? 1 : 1 - Math.exp(-passed / 130))
      draw()
      frame = visible ? requestAnimationFrame(tick) : 0
    }

    const onMove = (event: PointerEvent) => {
      const from = box.getBoundingClientRect()
      goal = Math.max(40, Math.min(width - 40, event.clientX - from.left))
    }
    const onLeave = () => (goal = home())
    const onResize = () => {
      width = box.clientWidth
      goal = home()
    }
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting
      if (visible && !frame) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    })
    watcher.observe(box)
    box.addEventListener('pointermove', onMove)
    box.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      box.removeEventListener('pointermove', onMove)
      box.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [still])

  return (
    <div className="relative mt-auto pt-10">
      <p className="sr-only">Messy invoices, emails and forms move across the page. As they cross an orange line, they become finished, checked work.</p>
      <div ref={root} aria-hidden="true" className="relative h-[19.5rem] touch-pan-y overflow-hidden border-b border-line">
        {Array.from({ length: COUNT }, (_, index) => {
          const sheet = sheets[index % sheets.length]!
          return (
            <div key={index} ref={(node) => void (items.current[index] = node)} className="invisible absolute left-0 top-[3.75rem] h-48 w-39 will-change-transform">
              <div className="absolute inset-0 rounded-sm bg-paper ring-1 ring-inset ring-ink/12" style={{ clipPath: 'inset(-1px calc(100% - var(--cut, 100%)) -1px -1px)' }}>
                <Scrawl kind={sheet.kind} />
              </div>
              <div className="absolute inset-0 flex flex-col rounded-sm bg-white p-4 ring-1 ring-inset ring-ink/20" style={{ clipPath: 'inset(-1px -1px -1px var(--cut, 100%))' }}>
                <p className="text-[0.875rem] text-soft">{sheet.title}</p>
                <p className="mt-0.5 text-[1.3rem] font-medium leading-tight tracking-tight">{sheet.value}</p>
                <p className="mt-auto border-t border-line py-1.5 text-[0.875rem]">{sheet.lines[0]}</p>
                <p className="flex items-center justify-between border-t border-line pt-1.5 text-[0.875rem]">
                  {sheet.lines[1]}
                  <FoxHead className="h-3 w-auto fill-fox" />
                </p>
              </div>
            </div>
          )
        })}
        <div ref={line} className="absolute inset-y-0 left-0 z-10 w-0">
          <div className="absolute -left-px bottom-0 top-4 w-0.5 bg-fox" />
          <FoxHead className="absolute -left-[17px] top-0 h-[29px] w-[34px] fill-fox" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          playingRef.current = !playing
          setPlaying(!playing)
        }}
        aria-label={playing ? 'Pause the moving work' : 'Play the moving work'}
        className="absolute bottom-3 right-3 z-20 grid size-11 place-items-center rounded-md bg-white ring-1 ring-inset ring-ink/15 transition hover:ring-ink motion-reduce:hidden"
      >
        {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
    </div>
  )
}

/** What the same sheet looks like before anyone has dealt with it. */
function Scrawl({ kind }: { kind: SheetKind }) {
  return (
    <svg viewBox="0 0 156 192" className="size-full" fill="none" stroke="#8d8d89" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'invoice' && <><path d="M16 26c14-8 20 8 34-2s14 6 26-1M16 58h70M18 72l52 3M16 88h82M20 103l40-2" /><path d="M92 128l46-5 3 26-47 4z" /><path d="M100 142c6-9 10 4 16-4s8 6 16-3" stroke="#171717" /></>}
      {kind === 'email' && <><path d="M16 24h36M16 40h96" /><path d="M16 66l14 9v74M30 84l14 9v56M44 102l12 8v39" /><path d="M40 72h84M54 90h76M66 108h60M66 122h70M66 136h34" /><path d="M118 20l20 14M138 20l-20 14" stroke="#171717" /></>}
      {kind === 'form' && <><path d="M18 24h14v14H18zM18 56h14v14H18zM18 88h14v14H18zM18 120h14v14H18z" /><path d="M16 32c8 10 10-14 22-16M20 98c4 8 8-10 18-14" stroke="#171717" /><path d="M46 32c10-8 16 8 26-1s18 5 24-2M46 64h70M46 96c14-9 20 9 36-2M46 128h50M20 164c30-14 70 10 112-6" /></>}
      {kind === 'table' && <><path d="M14 28h126M14 54h118M20 80h122M12 106h120M16 132h126M40 18v128M74 24v116M108 16v134" /><path d="M46 42l20 2M80 68h20M46 94l22-3M114 119h18M80 122l20-4" stroke="#171717" /></>}
      {kind === 'contract' && <><path d="M18 22h120M18 34h112M18 46h120M18 58h96M18 78h120M18 90h108M18 102h118M18 114h72" /><path d="M60 158c8-26 18-22 12-4s12 4 16-8 6 16 14 4 16-4 30-2" stroke="#171717" /><path d="M54 166h84" /></>}
      {kind === 'card' && <><path d="M26 54l100-14 8 58-100 14z" /><path d="M42 68l40-6M44 80l58-8M46 92l30-4" /><path d="M20 140c20-10 24 12 44 0s26 8 40-3M22 160h50" stroke="#171717" /></>}
    </svg>
  )
}
