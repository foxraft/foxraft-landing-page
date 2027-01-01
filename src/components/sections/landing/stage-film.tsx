'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useState, type RefObject } from 'react'

/** The film inside the frame. The first frame is an ordinary picture, and the film itself waits until the rest of the page has loaded. */
export function StageFilm({ film, still, onPlaying }: { film: RefObject<HTMLVideoElement | null>; still: boolean; onPlaying: (playing: boolean) => void }) {
  const [source, setSource] = useState<'stage' | 'stage-phone' | null>(null)

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saving || still) return
    const start = () => setSource(window.matchMedia('(min-width: 48rem)').matches ? 'stage' : 'stage-phone')
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [still])

  // Out of sight, it waits. Someone who paused it stays in charge.
  useEffect(() => {
    const video = film.current
    if (!video) return
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry!.isIntersecting) video.pause()
      else if (!video.hasAttribute('data-held')) video.play().catch(() => {})
    })
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [film, source])

  return (
    <>
      <picture>
        <source media="(min-width: 48rem)" srcSet="/hero/stage.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element -- a static export has no image server */}
        <img src="/hero/stage-phone.webp" alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
      {source && !still && (
        <video ref={film} muted loop playsInline preload="auto" tabIndex={-1} className="absolute inset-0 size-full object-cover" onPlay={() => onPlaying(true)} onPause={() => onPlaying(false)}>
          <source src={`/hero/${source}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
          <source src={`/hero/${source}.mp4`} type="video/mp4" />
        </video>
      )}
    </>
  )
}

export function FilmButton({ film, playing }: { film: RefObject<HTMLVideoElement | null>; playing: boolean }) {
  const press = () => {
    const video = film.current
    if (!video) return
    if (playing) {
      video.setAttribute('data-held', '')
      video.pause()
    } else {
      video.removeAttribute('data-held')
      video.play().catch(() => {})
    }
  }
  const Glyph = playing ? Pause : Play
  return (
    <button type="button" onClick={press} aria-label={`${playing ? 'Pause' : 'Play'} the background film`} className="grid size-11 place-items-center rounded-md border border-bone/50 text-bone transition-colors hover:bg-bone hover:text-coal">
      <Glyph size={16} aria-hidden="true" />
    </button>
  )
}
