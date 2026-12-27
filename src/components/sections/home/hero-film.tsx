'use client'

import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type State = 'waiting' | 'playing' | 'paused' | 'ended'
const WIDE = '(min-width: 64rem)'

/** What each scene shows, and the second it ends. They name the picture; they never claim anything is live. */
const scenes: [until: number, label: string][] = [
  [2, 'Infrastructure / Urban'],
  [4, 'Healthcare / Surgery'],
  [6, 'Manufacturing / Production'],
  [7.83, 'Data systems / Compute'],
  [9.66, 'Infrastructure / Rail'],
  [11.5, 'Public sector / Administration'],
  [13.33, 'Research / Laboratory'],
  [15.16, 'Agriculture / Harvest'],
  [17, 'Energy / Generation'],
  [Infinity, 'Infrastructure / Logistics'],
]

/**
 * Ten places where organizations do real work, from a city to a port at night. It plays once and rests on the port.
 * The first frame is an ordinary picture, so the page never waits for the film. With reduced motion or
 * data saving on, only the last frame shows, and the film never downloads.
 */
export function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null)
  const [shape, setShape] = useState<'wide' | 'square' | null>(null)
  const [state, setState] = useState<State>('waiting')
  const [scene, setScene] = useState(0)

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saving || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const wide = window.matchMedia(WIDE)
    const pick = () => setShape(wide.matches ? 'wide' : 'square')
    // Everything else on the page comes first.
    const start = () => {
      pick()
      wide.addEventListener('change', pick)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      wide.removeEventListener('change', pick)
    }
  }, [])

  // Out of sight, it waits. Someone who paused it stays in charge.
  const held = useRef(false)
  useEffect(() => {
    const video = film.current
    if (!video) return
    const root = document.documentElement
    let inView = false
    // The loader covers the first second, so the film starts as the loader leaves.
    const play = () => {
      const covered = root.dataset.loader && root.dataset.loader !== 'lift'
      if (inView && !covered && !held.current && !video.ended) video.play().catch(() => {})
    }
    const watcher = new IntersectionObserver(([entry]) => {
      inView = entry!.isIntersecting
      if (inView) play()
      else video.pause()
    }, { threshold: 0.15 })
    watcher.observe(video)
    const loader = new MutationObserver(play)
    loader.observe(root, { attributeFilter: ['data-loader'] })
    return () => {
      watcher.disconnect()
      loader.disconnect()
    }
  }, [shape])

  // The caption changes on the cut. The film's own time event is up to a quarter of a second late.
  useEffect(() => {
    if (state !== 'playing') return
    let frame = requestAnimationFrame(function look() {
      const time = film.current?.currentTime ?? 0
      setScene(scenes.findIndex(([until]) => time < until))
      frame = requestAnimationFrame(look)
    })
    return () => cancelAnimationFrame(frame)
  }, [state])

  const press = () => {
    const video = film.current!
    held.current = state === 'playing'
    if (held.current) video.pause()
    else video.play().catch(() => {})
  }
  const [Glyph, label] = { waiting: [Play, 'Play'] as const, playing: [Pause, 'Pause'] as const, paused: [Play, 'Play'] as const, ended: [RotateCcw, 'Replay'] as const }[state]

  return (
    <div className="relative max-lg:mt-10 lg:absolute lg:inset-0">
      <div aria-hidden="true" className="film relative overflow-hidden max-lg:aspect-square max-lg:max-h-[80svh] max-lg:w-full lg:absolute lg:inset-0">
        <picture>
          <source media={`(prefers-reduced-motion: reduce) and ${WIDE}`} srcSet="/hero/wide-end.webp" />
          <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/square-end.webp" />
          <source media={WIDE} srcSet="/hero/wide-start.webp" />
          {/* A static export has no image server, and this needs a different crop per screen. */}
          <img src="/hero/square-start.webp" alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        {shape && (
          <video
            key={shape}
            ref={film}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover"
            onPlay={() => setState('playing')}
            onPause={(event) => !event.currentTarget.ended && setState('paused')}
            onEnded={() => {
              setState('ended')
              setScene(scenes.length - 1)
            }}
          >
            <source src={`/hero/${shape}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
            <source src={`/hero/${shape}.mp4`} type="video/mp4" />
          </video>
        )}
      </div>
      {shape && (
        // On the page grid, level with the buttons in the hero.
        <div className="shell pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-end lg:bottom-[5.125rem]">
          <p aria-hidden="true" className="flex items-center bg-night/60 pl-4 pr-1 text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[#d5d6d6] lg:max-xl:hidden">{scenes[scene]![1]}</p>
          <button type="button" onClick={press} aria-label={`${label} the background film`} className="pointer-events-auto grid size-11 place-items-center bg-night/60 text-[#d5d6d6] transition-colors hover:bg-night/85 hover:text-ink">
            <Glyph size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
