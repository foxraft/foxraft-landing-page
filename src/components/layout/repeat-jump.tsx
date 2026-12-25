'use client'

import { useEffect } from 'react'

/** Next's Link does nothing when the address already ends in the same #hash. This scrolls there again. */
export function RepeatJump() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (!link?.hash || link.href !== window.location.href) return
      document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
