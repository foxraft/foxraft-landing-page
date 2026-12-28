'use client'

import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type State = 'waiting' | 'playing' | 'paused' | 'ended'
const WIDE = '(min-width: 64rem)'
const picture = 'absolute inset-0 size-full object-cover'

/**
 * Ten places where organizations do real work, from a city to a port at night. It plays once and rests on the port.
 * The first frame is an ordinary picture, so the page never waits for the film. With reduced motion or
 * data saving on, only the last frame shows, and the film never downloads.
 */
export function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null)
  const [shape, setShape] = useState<'wide' | 'square' | null>(null)
  const [state, setState] = useState<State>('waiting')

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

  const press = () => {
    const video = film.current!
    held.current = state === 'playing'
    if (held.current) video.pause()
    else video.play().catch(() => {})
  }
  const [Glyph, label] = { waiting: [Play, 'Play'] as const, playing: [Pause, 'Pause'] as const, paused: [Play, 'Play'] as const, ended: [RotateCcw, 'Replay'] as const }[state]

  return (
    // Full width on phones, out of the page margins of `shell`. On wide screens it fills the whole section.
    <div className="relative max-lg:-mx-[clamp(1.25rem,4vw,3rem)] max-lg:mt-10 lg:absolute lg:inset-0">
      <div aria-hidden="true" className="film relative overflow-hidden max-lg:aspect-square max-lg:max-h-[80svh] max-lg:w-full sm:max-lg:aspect-[4/3] lg:absolute lg:inset-0">
        <picture>
          <source media={`(prefers-reduced-motion: reduce) and ${WIDE}`} srcSet="/hero/wide-end.webp" />
          <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/square-end.webp" />
          <source media={WIDE} srcSet="/hero/wide-start.webp" />
          {/* A static export has no image server, and this needs a different crop per screen. */}
          <img src="/hero/square-start.webp" alt="" fetchPriority="high" className={picture} />
        </picture>
        {shape && (
          <video
            key={shape}
            ref={film}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className={picture}
            onPlay={() => setState('playing')}
            onPause={(event) => !event.currentTarget.ended && setState('paused')}
            onEnded={() => setState('ended')}
          >
            <source src={`/hero/${shape}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
            <source src={`/hero/${shape}.mp4`} type="video/mp4" />
          </video>
        )}
      </div>
      {shape && (
        // In the corner of the picture on phones. On wide screens, on the page grid under the words.
        <div className="shell pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-end lg:bottom-6 lg:top-auto">
          <button type="button" onClick={press} aria-label={`${label} the background film`} className="pointer-events-auto grid size-11 place-items-center bg-night/60 text-ink/85 transition-colors hover:bg-night hover:text-ink lg:-mr-3.5 lg:bg-transparent">
            <Glyph size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
