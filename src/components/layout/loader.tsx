'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { FOX_HEAD_PATH } from '@/components/brand/logo'

/*
 * One attribute on <html> drives the loader, and globals.css does the rest:
 *   intro  the sheets already cover the page, on a full load
 *   in     the sheets sweep in, between pages
 *   lift   the sheets sweep off, and the mark flies into the x of the header logo
 * Without scripts or with reduced motion there is no loader.
 * Everything moves by transform and opacity on whole elements, so it stays smooth while the next page is being built.
 */
const INTRO = 960
const COVERED = 500
const SHORTEST = 860
const LIFT = 780
/** Never keep anyone behind the sheets longer than this. */
const LONGEST = 8000

declare global {
  interface Window {
    foxraftLift?: () => void
  }
}

// Inline, so the intro never waits for the rest of the scripts.
const script = `(function(){
var d=document.documentElement.dataset;
window.foxraftLift=function(){
var m=document.querySelector('.loader-mark'),x=document.querySelector('header .logo-x');
if(m&&x){var a=m.getBoundingClientRect(),b=x.getBoundingClientRect();
if(b.width){m.style.setProperty('--fly','translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px) scale('+b.width/a.width+')')}}
d.loader='lift';setTimeout(function(){delete d.loader},${LIFT})};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.loader='intro';
setTimeout(function(){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',window.foxraftLift):window.foxraftLift()},${INTRO})
})()`

const trim = (path: string) => path.replace(/\/+$/, '') || '/'

export function Loader() {
  const router = useRouter()
  const pathname = usePathname()
  const started = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const root = document.documentElement.dataset
    const wait = (run: () => void, ms: number) => timers.current.push(window.setTimeout(run, ms))

    const leave = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest?.('a')
      if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return
      if (trim(link.pathname) === trim(location.pathname) || root.loader) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // Next's own links stand down once this is prevented. The page changes when the sheets cover it.
      event.preventDefault()
      const to = link.pathname + link.search + link.hash
      router.prefetch(to)
      started.current = performance.now()
      root.loader = 'in'
      wait(() => router.push(to), COVERED)
      wait(() => window.foxraftLift?.(), LONGEST)
    }
    document.addEventListener('click', leave, true)
    return () => document.removeEventListener('click', leave, true)
  }, [router])

  // The new page is in place.
  useEffect(() => {
    if (!started.current) return
    const left = SHORTEST - (performance.now() - started.current)
    started.current = 0
    timers.current.forEach(clearTimeout)
    // At least a moment for the new page to paint before the sheets move.
    timers.current = [window.setTimeout(() => window.foxraftLift?.(), Math.max(80, left))]
  }, [pathname])

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="loader" aria-hidden="true">
        <div className="loader-sheet loader-sheet-edge" />
        <div className="loader-sheet" />
        <div className="loader-mark" suppressHydrationWarning>
          <div className="loader-legs">
            <Part className="loader-leg-left" d="M-1.8 112.7 50 29.2V69.1L22.7 112.7z" />
            <Part className="loader-leg-right" d="M101.8 112.7 50 29.2V69.1L77.3 112.7z" />
            <div className="loader-signal" />
          </div>
          <Part className="loader-head" d={FOX_HEAD_PATH} />
        </div>
      </div>
    </>
  )
}

/** Each part is its own svg, because browsers only animate whole elements off the main thread. */
function Part({ className, d }: { className: string; d: string }) {
  return (
    <svg viewBox="-1.8 0 103.6 112.7" className={className}>
      <path fill="currentColor" d={d} />
    </svg>
  )
}
