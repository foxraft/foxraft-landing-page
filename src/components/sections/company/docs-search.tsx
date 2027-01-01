'use client'

import clsx from 'clsx'
import { Search } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { docIndex, type DocHit } from '@/data/docs'

// Typed and curly punctuation, and plain and non-breaking hyphens, count as the same.
const plain = (text: string) => text.toLowerCase().replace(/[‘’]/g, "'").replace(/\u2011/g, '-')

/** Headings that hold every word typed. Matches in the heading itself come first. */
function find(query: string): DocHit[] {
  const words = plain(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const inTitle = (hit: DocHit) => words.every((word) => plain(hit.title).includes(word))
  return docIndex.filter((hit) => words.every((word) => plain(`${hit.title} ${hit.within} ${hit.also}`).includes(word))).sort((a, b) => Number(inTitle(b)) - Number(inTitle(a))).slice(0, 7)
}

export function DocsSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const hits = find(query)
  const shown = open && query.trim() !== ''

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      input.current?.focus()
      input.current?.select()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (hit: DocHit) => {
    let target = document.getElementById(hit.id)
    if (hit.question) {
      const answer = [...(target?.querySelectorAll('details') ?? [])].find((node) => node.querySelector('h3')?.textContent === hit.title)
      if (answer) {
        answer.open = true
        target = answer
      }
    }
    setOpen(false)
    setQuery('')
    history.replaceState(history.state, '', `#${hit.id}`)
    target?.scrollIntoView()
    // The keyboard carries on from the heading, not from the search box.
    const next = target?.querySelector<HTMLElement>('summary, h2, h3') ?? target
    if (next && next.tagName !== 'SUMMARY') next.tabIndex = -1
    next?.focus({ preventScroll: true })
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') return setOpen(false)
    if (!shown || !hits.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setAt((now) => (now + (event.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      go(hits[at]!)
    }
  }

  return (
    <div className="relative w-full" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}>
      <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
      <input
        ref={input} type="text" role="combobox" aria-label="Search the documentation" aria-expanded={shown} aria-controls="docs-hits" aria-autocomplete="list" aria-activedescendant={shown && hits.length ? `docs-hit-${at}` : undefined}
        placeholder="Search" autoComplete="off" spellCheck={false} value={query}
        onChange={(event) => { setQuery(event.target.value); setAt(0); setOpen(true) }} onFocus={() => setOpen(true)} onKeyDown={onKeyDown}
        className="h-12 w-full rounded-md border border-edge bg-white pl-11 pr-16 text-[1.0625rem] outline-none transition-colors placeholder:text-soft focus:border-ink focus:outline-1 focus:outline-ink"
      />
      <kbd aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 font-sans text-sm text-soft lg:block">⌘K</kbd>
      <div className={clsx('absolute left-0 top-full z-30 w-full lg:w-96 mt-2 overflow-hidden rounded-lg border border-edge bg-white p-1.5', !shown && 'hidden')}>
        <ul id="docs-hits" role="listbox" aria-label="Results">
          {hits.map((hit, i) => (
            // The box keeps the focus, so a press must not take it away before the click lands.
            <li key={`${hit.id}-${hit.title}`} id={`docs-hit-${i}`} role="option" aria-selected={i === at} onMouseDown={(event) => event.preventDefault()} onClick={() => go(hit)} onMouseMove={() => setAt(i)} className={clsx('cursor-pointer rounded-md px-3 py-2.5', i === at && 'bg-paper')}>
              <span className="block font-medium">{hit.title}</span>
              <span className="block text-[0.9375rem] text-soft">{hit.within}</span>
            </li>
          ))}
        </ul>
        {!hits.length && <p className="px-3 py-2.5">No heading matches “{query.trim()}”.</p>}
      </div>
      <p role="status" className="sr-only">{shown ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}` : ''}</p>
    </div>
  )
}
