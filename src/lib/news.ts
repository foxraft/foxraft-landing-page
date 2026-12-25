import { useSyncExternalStore } from 'react'

/** A short message shown under the brief button, such as "Added to your brief". */
let news: { id: number; text: string } | null = null
let timer: ReturnType<typeof setTimeout>
const listeners = new Set<() => void>()
const tell = () => listeners.forEach((listener) => listener())

export function announce(text: string) {
  clearTimeout(timer)
  news = { id: (news?.id ?? 0) + 1, text }
  tell()
  timer = setTimeout(() => {
    news = null
    tell()
  }, 2800)
}

export const useNews = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => news,
    () => null,
  )
