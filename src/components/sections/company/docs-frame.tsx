'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { docGroups } from '@/data/docs'
import { DocsSearch } from './docs-search'

const sections = docGroups.flatMap((group) => group.sections)
const ids = sections.flatMap(({ id, subs = [] }) => [id, ...subs.map((sub) => sub.id)])

/** The heading being read: the last one that has passed the upper part of the screen. */
function useReading() {
  const [at, setAt] = useState(ids[0]!)
  useEffect(() => {
    let frame = 0
    const look = () => {
      frame = 0
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 180)
      setAt(atEnd ? ids.at(-1)! : (passed.at(-1) ?? ids[0]!))
    }
    const ask = () => { frame ||= requestAnimationFrame(look) }
    ask()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [])
  return at
}

/** The documentation's frame: sections on the left, the text, and the headings of the section you're in on the right. */
export function DocsFrame({ children }: { children: ReactNode }) {
  const at = useReading()
  const phone = useRef<HTMLDetailsElement>(null)
  const section = sections.find(({ id, subs }) => id === at || subs?.some((sub) => sub.id === at))!

  const list = (
    <>
      {docGroups.map((group) => (
        <div key={group.title} className="mt-7 first:mt-0">
          <p className="px-3 font-medium">{group.title}</p>
          <ul className="mt-1.5">
            {group.sections.map(({ id, title }) => {
              const on = id === section.id
              return <li key={id}><a href={`#${id}`} aria-current={on ? 'location' : undefined} onClick={() => { if (phone.current) phone.current.open = false }} className={clsx('flex min-h-10 items-center gap-2.5 rounded-md px-3 text-[0.9375rem] transition-colors max-lg:min-h-11', on ? 'bg-paper font-medium text-ink' : 'text-soft hover:text-ink')}>{on && <span aria-hidden="true" className="size-2 bg-fox" />}{title}</a></li>
            })}
          </ul>
        </div>
      ))}
    </>
  )

  return (
    <div className="shell grid pb-20 pt-6 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-x-12 lg:pb-32 lg:pt-10 xl:grid-cols-[14.5rem_minmax(0,1fr)_12rem] xl:gap-x-16">
      <div className="max-lg:mb-10 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start">
        <DocsSearch />
        <details ref={phone} className="group mt-2 rounded-md bg-paper lg:hidden">
          <summary className="flex min-h-12 items-center justify-between px-4 font-medium [&::-webkit-details-marker]:hidden">Contents <ChevronDown size={18} aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180" /></summary>
          <nav aria-label="Contents" className="px-1 pb-4 pt-2 [&_a]:bg-transparent">{list}</nav>
        </details>
        <nav aria-label="Documentation" className="-mx-3 mt-6 overflow-y-auto px-0 pb-4 max-lg:hidden lg:max-h-[calc(100svh-12rem)]">{list}</nav>
      </div>
      <div className="min-w-0">{children}</div>
      <nav aria-label="On this page" className="sticky top-24 hidden self-start xl:block">
        <p className="font-medium">On this page</p>
        <ul className="mt-3 border-l border-line">
          {[section, ...(section.subs ?? [])].map(({ id, title }) => (
            <li key={id}><a href={`#${id}`} aria-current={id === at ? 'location' : undefined} className={clsx('-ml-px block border-l-2 py-1.5 pl-4 text-[0.9375rem] transition-colors', id === at ? 'border-fox font-medium text-ink' : 'border-transparent text-soft hover:text-ink')}>{title}</a></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
