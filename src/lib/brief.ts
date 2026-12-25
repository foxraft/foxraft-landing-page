import { useSyncExternalStore } from 'react'

export type Way = 'results' | 'outcomes' | 'build' | 'unsure'

/** What the visitor has told us so far. It follows them from page to page. */
export interface Brief {
  work: string
  volume: number | null
  done: string[]
  way: Way | null
  /** Things picked up from the tools, such as "Costs us $4.10 each today". */
  notes: string[]
}

export const ways: Record<Way, string> = {
  results: 'Per result',
  outcomes: 'Per outcome',
  build: 'Custom build',
  unsure: 'Not sure yet',
}

const KEY = 'foxraft.brief'
const empty: Brief = { work: '', volume: null, done: [], way: null, notes: [] }
let brief = empty
let loaded = false
const listeners = new Set<() => void>()

const texts = (value: unknown) => (Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [])

function read(): Brief {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Brief> | null
    if (!saved || typeof saved !== 'object') return empty
    return {
      work: typeof saved.work === 'string' ? saved.work : '',
      volume: typeof saved.volume === 'number' && saved.volume > 0 ? saved.volume : null,
      done: texts(saved.done),
      way: saved.way && saved.way in ways ? saved.way : null,
      notes: texts(saved.notes),
    }
  } catch {
    return empty // Storage is blocked or damaged: start fresh.
  }
}

function set(next: Brief) {
  brief = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private windows can refuse storage. The brief still works until the tab closes.
  }
  listeners.forEach((tell) => tell())
}

const fromOtherTab = (event: StorageEvent) => {
  if (event.key !== KEY && event.key !== null) return
  brief = read()
  listeners.forEach((tell) => tell())
}

function subscribe(tell: () => void) {
  if (!listeners.size) addEventListener('storage', fromOtherTab)
  listeners.add(tell)
  return () => {
    listeners.delete(tell)
    if (!listeners.size) removeEventListener('storage', fromOtherTab)
  }
}

function snapshot() {
  if (!loaded) {
    brief = read()
    loaded = true
  }
  return brief
}

export const useBrief = () => useSyncExternalStore(subscribe, snapshot, () => empty)
export const editBrief = (change: Partial<Brief>) => set({ ...snapshot(), ...change })
export const clearBrief = () => set(empty)

/** Adds a note, replacing an earlier one of the same kind ("Costs us …"). */
export function addNote(kind: string, text: string) {
  editBrief({ notes: [...snapshot().notes.filter((note) => !note.startsWith(kind)), `${kind}${text}`] })
}

/** The four things a brief needs, and which of them are filled in. */
export const parts = (b: Brief) => [
  { id: 'work', label: 'The work', filled: b.work.trim() !== '' },
  { id: 'volume', label: 'How much', filled: b.volume !== null },
  { id: 'done', label: 'What counts as done', filled: b.done.length > 0 },
  { id: 'way', label: 'How to pay', filled: b.way !== null },
] as const

export const filledCount = (b: Brief) => parts(b).filter((part) => part.filled).length

export function briefText(b: Brief) {
  return [
    `The work: ${b.work.trim() || 'not said yet'}`,
    `How much: ${b.volume ? `about ${b.volume.toLocaleString('en-US')} a month` : 'not said yet'}`,
    b.done.length ? `It counts as done when:\n${b.done.map((rule) => `- ${rule}`).join('\n')}` : 'It counts as done when: not said yet',
    `How to pay: ${b.way ? ways[b.way] : 'not said yet'}`,
    ...(b.notes.length ? [`Notes:\n${b.notes.map((note) => `- ${note}`).join('\n')}`] : []),
  ].join('\n\n')
}
