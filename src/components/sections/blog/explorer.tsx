'use client'

import clsx from 'clsx'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { Post, Topic } from '@/data/posts'
import { Marked } from './marked'
import { search, wordsOf } from './search'
import { Wall } from './wall'

export type Entry = Post & { minutes: number }

/** The blog's title, topics and search, with the articles under them. */
export function Explorer({ entries }: { entries: Entry[] }) {
  const [topic, setTopic] = useState<Topic | null>(null)
  const [query, setQuery] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const topics = [...new Set(entries.map((entry) => entry.topic))]
  const words = wordsOf(query)
  const narrowed = topic !== null || words.length > 0
  const found = search(topic ? entries.filter((entry) => entry.topic === topic) : entries, words)

  useEffect(() => {
    const jump = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return
      event.preventDefault()
      field.current?.focus()
    }
    window.addEventListener('keydown', jump)
    return () => window.removeEventListener('keydown', jump)
  }, [])

  const clearQuery = () => {
    setQuery('')
    field.current?.focus()
  }
  const clearAll = () => {
    setTopic(null)
    clearQuery()
  }

  return (
    <>
      <section className="shell pt-14 lg:pt-24">
        <h1 className="text-display font-normal">Blog</h1>
        <p className="mt-6 max-w-[46ch] text-lead text-soft">Plain essays on putting AI to work, and on knowing whether it did.</p>
        <div className="mt-10 flex flex-col gap-x-10 gap-y-5 lg:mt-14 lg:flex-row lg:items-start lg:justify-between">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {[null, ...topics].map((name) => (
              <button key={name ?? 'all'} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)} className={clsx('min-h-11 rounded-full px-4 text-[0.9375rem] transition-colors', topic === name ? 'bg-ink text-white' : 'bg-paper hover:bg-line')}>
                {name ?? 'All'}
              </button>
            ))}
          </div>
          <form role="search" onSubmit={(event) => event.preventDefault()} className="relative w-full shrink-0 sm:max-w-80">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              ref={field}
              type="search"
              aria-label="Search articles"
              aria-keyshortcuts="Meta+K Control+K"
              placeholder="Search articles"
              value={query}
              maxLength={80}
              autoComplete="off"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
              className="h-12 w-full rounded-md border border-edge bg-white pl-11 pr-12 outline-none transition-colors placeholder:text-soft focus:border-ink focus:outline-1 focus:outline-ink [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={clearQuery} className="absolute right-0.5 top-0.5 grid size-11 place-items-center rounded-md hover:bg-paper">
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
        <p role="status" className="sr-only">{narrowed && (found.length ? `${found.length} ${found.length === 1 ? 'article' : 'articles'} found` : 'No articles found')}</p>
      </section>

      {!narrowed && <Wall entries={entries.slice(0, 5)} />}

      <section aria-labelledby="list-title" className="shell pb-20 pt-14 lg:pb-32 lg:pt-20">
        <h2 id="list-title" className="text-[0.9375rem] text-soft">{narrowed ? `${found.length} of ${entries.length} articles` : 'All articles, newest first'}</h2>
        {found.length > 0 ? (
          <ul className="mt-4 border-t border-line">
            {found.map(({ entry, quote }) => (
              <li key={entry.slug} className="border-b border-line">
                <Link href={`/blog/${entry.slug}`} className="group flex flex-wrap gap-x-5 gap-y-3 py-7 lg:grid lg:gap-x-8-cols-[8rem_1fr_9rem] lg:py-9">
                  <span className="text-[0.9375rem] text-soft lg:pt-1.5">{entry.date}</span>
                  <span className="max-lg:order-first max-lg:w-full">
                    <span className="block max-w-[32em] text-balance text-head decoration-fox decoration-2 underline-offset-6 group-hover:underline"><Marked text={entry.title} words={words} /></span>
                    <span className="mt-2.5 block max-w-[62ch] text-[1.0625rem] leading-relaxed text-soft"><Marked text={quote ?? entry.summary} words={words} /></span>
                  </span>
                  <span className="text-[0.9375rem] text-soft lg:pt-1.5 lg:text-right">{entry.topic}<span className="lg:hidden">, </span><span className="lg:block">{entry.minutes} min read</span></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-xl bg-paper p-7 sm:p-10 lg:p-14">
            <p className="max-w-[20em] text-balance text-title [overflow-wrap:anywhere]">Nothing on “{query.trim()}”{topic ? ` in ${topic}` : ''} yet.</p>
            <p className="mt-4 max-w-[46ch] text-lead text-soft">Try a shorter word, or look through everything. There are only {entries.length} articles so far.</p>
            <Button look="ink" onClick={clearAll} className="mt-7">Show all articles</Button>
          </div>
        )}
      </section>
    </>
  )
}
