import clsx from 'clsx'
import { CornerDownLeft, Search } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useEffect, useId, useRef, useState } from 'react'
import { jobs } from '@/content/jobs'
import { products } from '@/content/products'
import { questions } from '@/content/questions'
import { alsoCalled, score } from '@/lib/match'
import { useRouter } from '@/lib/router'
import { Mark } from './mark'

interface Hit {
  kind: string
  title: string
  text: string
  href: string
  words: string
}

const start: Hit[] = [
  { kind: 'Page', title: 'Services', text: 'Three ways to buy a result', href: '/services.html', words: 'service buy way outcome custom build' },
  { kind: 'Page', title: 'Products', text: 'Try the ideas we plan to build', href: '/products.html', words: 'product demo software app' },
  { kind: 'Tool', title: 'Is this job a fit for AI?', text: 'Six quick questions', href: '/tools.html#fit', words: 'tool fit check suitable automate' },
  { kind: 'Tool', title: 'What does each one cost you now?', text: 'Your numbers, worked out per piece', href: '/tools.html#cost', words: 'tool cost price calculator save saving' },
  { kind: 'Tool', title: 'How many should you check?', text: 'The smallest sample that’s enough', href: '/tools.html#sample', words: 'tool sample check quality random audit' },
  { kind: 'Page', title: 'Start a job', text: 'Write and send your brief', href: '/contact.html', words: 'contact start brief email talk hire quote message' },
]

const all: Hit[] = [
  ...start,
  { kind: 'Page', title: 'How a job runs', text: 'From one sentence to finished work', href: '/#how', words: 'how process step home work' },
  ...products.map(({ id, name, line }) => ({ kind: 'Demo', title: name, text: line, href: `/products.html#${id}`, words: 'product demo' })),
  ...jobs.map(({ id, name, one, team }) => ({ kind: 'Job', title: name, text: one, href: `/services.html#job-${id}`, words: `${team} ${alsoCalled[id] ?? ''}` })),
  ...questions.map(({ q, a, words }, i) => ({ kind: 'Answer', title: q, text: a, href: `/#answer-${i}`, words })),
]

const isTyping = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/** Find any page, job, tool or answer. Opens with / or Cmd+K. */
export function Finder() {
  const id = useId()
  const { go } = useRouter()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [active, setActive] = useState(0)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      const command = event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)
      if (!command && (event.key !== '/' || isTyping(event.target) || event.metaKey || event.ctrlKey || event.altKey)) return
      event.preventDefault()
      setOpen(true)
    }
    addEventListener('keydown', keys)
    return () => removeEventListener('keydown', keys)
  }, [])

  const hits = search.trim()
    ? all.map((hit) => ({ hit, points: score(search, hit.title) * 3 + score(search, `${hit.words} ${hit.text}`) })).filter(({ points }) => points > 0).sort((a, b) => b.points - a.points).slice(0, 7).map(({ hit }) => hit)
    : start
  const at = Math.min(active, hits.length - 1)

  const visit = (hit: Hit | undefined) => {
    if (!hit) return
    setOpen(false)
    go(hit.href)
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { setOpen(next); if (next) { setSearch(''); setActive(0) } }}>
      <Dialog.Trigger className="flex items-center gap-3 px-3 transition-colors hover:bg-tint max-[21rem]:hidden sm:px-5" aria-label="Find a page, job, tool or answer">
        <Search className="size-5" aria-hidden="true" />
        <kbd aria-hidden="true" className="grid size-6 place-items-center border border-line font-sans text-small text-soft max-lg:hidden">/</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 transition-opacity duration-200 starting:opacity-0" />
        <Dialog.Content
          data-tone="white" aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-50 mx-auto max-h-svh w-full max-w-3xl overflow-y-auto border-black bg-bg text-fg outline-none transition-[translate,opacity] duration-250 ease-out sm:top-[12svh] sm:max-h-[80svh] starting:-translate-y-5 starting:opacity-0"
        >
          <Dialog.Title className="sr-only">Find</Dialog.Title>
          <div className="sticky top-0 z-10 flex items-center gap-4 border-b-2 border-black bg-bg px-5 sm:px-7">
            <Search className="size-6 shrink-0" aria-hidden="true" />
            <input
              role="combobox" aria-expanded={hits.length > 0} aria-controls={hits.length ? id : undefined} aria-activedescendant={hits.length ? `${id}-${at}` : undefined} aria-label="Find a page, job, tool or answer"
              value={search} placeholder="Search the site" autoComplete="off" spellCheck={false}
              onChange={(event) => { setSearch(event.target.value); setActive(0) }}
              onKeyDown={(event) => {
                const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
                if (event.key === 'Enter') visit(hits[at])
                if (!step || !hits.length) return
                event.preventDefault()
                const next = (at + step + hits.length) % hits.length
                setActive(next)
                list.current?.children[next]?.scrollIntoView({ block: 'nearest' })
              }}
              className="h-18 w-full min-w-0 bg-transparent text-head font-medium outline-none"
            />
            <Dialog.Close className="shrink-0 px-2 py-2 text-soft hover:text-fg">Close</Dialog.Close>
          </div>
          <p role="status" className="sr-only">{hits.length} found</p>
          {hits.length ? (
            <ul ref={list} id={id} role="listbox" aria-label="Results">
              {hits.map((hit, i) => (
                <li
                  key={hit.href} id={`${id}-${i}`} role="option" aria-selected={i === at} onClick={() => visit(hit)} onPointerMove={() => setActive(i)}
                  className={clsx('flex cursor-pointer items-center gap-5 border-b border-line px-5 py-4 last:border-b-0 sm:px-7', i === at && 'bg-black text-white [--soft:rgb(255_255_255/0.7)]')}
                >
                  <Mark done={i === at} className={clsx('w-7', i !== at && 'opacity-25')} />
                  <span className="min-w-0 grow">
                    <span className="block text-lead font-semibold">{hit.title}</span>
                    <span className="block truncate text-soft">{hit.text}</span>
                  </span>
                  <span className="shrink-0 text-soft">{hit.kind}</span>
                  <CornerDownLeft className={clsx('size-5 shrink-0 max-sm:hidden', i !== at && 'invisible')} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-8 sm:px-7">
              <p className="text-head font-semibold">Nothing matches “{search}”.</p>
              <button type="button" onClick={() => { setOpen(false); go('/contact.html') }} className="link mt-2 text-lead">Ask us about it instead</button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
