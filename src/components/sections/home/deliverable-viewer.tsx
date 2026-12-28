'use client'

import clsx from 'clsx'
import { List, Maximize2, Minimize2, Printer, X } from 'lucide-react'
import { useId, useRef, useState, type UIEvent } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { Button } from '@/components/ui/button'
import type { Deliverable } from '@/data/deliverables'
import css from './deliverable.module.css'
import { DeliverablePages } from './deliverable-pages'

const tool = 'inline-flex min-h-11 whitespace-nowrap items-center gap-2.5 border border-edge bg-white px-3.5 text-[0.9375rem] font-medium transition-colors hover:border-ink'

/** A button that opens one document at reading size, over the page. The pages are only built once someone opens it. */
export function DeliverableViewer({ doc, className }: { doc: Deliverable; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const jumping = useRef(0)
  const pressedOutside = useRef(false)
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(false)
  const [listed, setListed] = useState(false)
  const [at, setAt] = useState(0)
  const title = useId()
  const parts = doc.pages.flat()

  const show = () => {
    flushSync(() => {
      setOpen(true)
      setAt(0)
      setListed(false)
    })
    dialog.current?.showModal()
    scroller.current?.focus()
  }
  const close = () => dialog.current?.close()

  /** The pages grow in proportion, so the same share of the scroll is the same place in the text. */
  const resize = () => {
    const box = scroller.current
    const share = box ? box.scrollTop / box.scrollHeight : 0
    flushSync(() => setFull(!full))
    box?.scrollTo({ top: share * box.scrollHeight, behavior: 'instant' })
  }

  const jump = (index: number, time: number) => {
    const part = scroller.current?.querySelector<HTMLElement>(`[data-part="${index}"]`)
    jumping.current = time + 900
    setAt(index)
    setListed(false)
    part?.scrollIntoView({ block: 'start' })
    part?.querySelector<HTMLElement>('h4')?.focus({ preventScroll: true })
  }
  /** Marks the part being read: the last one to pass the top, or the last of all at the end. */
  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    if (event.timeStamp < jumping.current) return
    const box = event.currentTarget
    const line = box.getBoundingClientRect().top + 120
    const tops = [...box.querySelectorAll('[data-part]')].map((part) => part.getBoundingClientRect().top)
    const ended = box.scrollTop + box.clientHeight >= box.scrollHeight - 4
    setAt(ended ? tops.length - 1 : Math.max(0, tops.findLastIndex((top) => top <= line)))
  }

  return (
    <>
      <Button ref={opener} look="ink" aria-haspopup="dialog" onClick={show} className={className}>Read the {doc.name.toLowerCase()}</Button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        onClose={() => {
          setOpen(false)
          opener.current?.focus({ preventScroll: true })
        }}
        onPointerDown={(event) => { pressedOutside.current = event.target === event.currentTarget }}
        onClick={(event) => { if (pressedOutside.current && event.target === event.currentTarget) close() }}
        className={clsx(css.viewer, 'day m-auto max-h-none max-w-none overflow-hidden p-0', 'h-dvh w-screen', !full && 'lg:h-[calc(100dvh-3rem)] lg:w-[min(76rem,calc(100vw-3rem))]')}
      >
        {open && (
          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-line bg-ground py-2.5 pl-5 pr-2.5 md:pl-6">
              <div className="mr-auto min-w-0 md:flex md:items-baseline md:gap-4">
                <h2 id={title} className="text-[1.0625rem] leading-tight md:text-sub">{doc.name}</h2>
                <p className="text-sm text-soft">Sample, fictional</p>
              </div>
              <button type="button" aria-expanded={listed} onClick={() => setListed(!listed)} className={clsx(tool, 'xl:hidden')}><List size={18} aria-hidden="true" className="max-sm:hidden" />Contents</button>
              <button type="button" onClick={() => window.print()} className={clsx(tool, 'max-md:hidden')}><Printer size={18} aria-hidden="true" />Print</button>
              <button type="button" onClick={resize} className={clsx(tool, 'max-lg:hidden')}>
                {full ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}{full ? 'Smaller' : 'Full width'}
              </button>
              <button type="button" onClick={close} className={tool}><X size={20} aria-hidden="true" /><span className="max-md:sr-only">Close</span></button>
            </div>
            <div className="relative flex min-h-0 flex-1">
              <nav aria-label="Contents" className={clsx('shrink-0 overflow-y-auto bg-ground py-3 max-xl:absolute max-xl:right-0 max-xl:top-0 max-xl:z-10 max-xl:max-h-full max-xl:w-full max-xl:border-b max-xl:border-ink md:max-xl:w-96 md:max-xl:border-l xl:w-68 xl:border-r xl:border-line xl:py-6', !listed && 'max-xl:hidden')}>
                <ol>
                  {parts.map((part, i) => (
                    <li key={part.title}>
                      <button type="button" aria-current={i === at ? 'location' : undefined} onClick={(event) => jump(i, event.timeStamp)} className={clsx('grid min-h-11 w-full grid-cols-[1.75rem_1fr] items-center border-l-[3px] py-2 pl-5 pr-4 text-left text-[0.9375rem] leading-snug transition-colors md:pl-[1.3rem]', i === at ? 'border-fox bg-white font-medium' : 'border-transparent text-soft hover:text-ink')}>
                        <span className="tabular-nums">{i + 1}</span><span>{part.title}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
              <div ref={scroller} tabIndex={0} role="region" aria-label={`${doc.name}, ${doc.pages.length} pages`} onScroll={onScroll} className="min-w-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth bg-paper focus-visible:-outline-offset-2 motion-reduce:scroll-auto md:px-5 md:py-5 lg:px-8 lg:py-8">
                <div className={clsx(css.frame, css.reader, 'mx-auto max-w-[72rem]')}><DeliverablePages doc={doc} /></div>
              </div>
            </div>
          </div>
        )}
      </dialog>
      {open && createPortal(<div className={clsx(css.print, 'day')} aria-hidden="true"><DeliverablePages doc={doc} /></div>, document.body)}
    </>
  )
}
