'use client'

import { useLayoutEffect, useRef } from 'react'

/**
 * Keeps a pressed button where it is when opening one panel closes another above it.
 * Call the returned function with the button, right before changing `open`.
 */
export function useSteady(open: unknown) {
  const pressed = useRef<{ button: HTMLElement; top: number } | null>(null)
  useLayoutEffect(() => {
    if (!pressed.current) return
    const { button, top } = pressed.current
    pressed.current = null
    const moved = button.getBoundingClientRect().top - top
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' })
  }, [open])
  return (button: HTMLElement) => {
    pressed.current = { button, top: button.getBoundingClientRect().top }
  }
}
