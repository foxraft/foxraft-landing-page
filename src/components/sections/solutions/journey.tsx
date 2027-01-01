'use client'

import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { Picture } from '@/components/kit/picture'
import { StageLayer, type LayerId } from '@/components/sections/landing/stage-layer'

const steps: { title: string; text: string; layer?: LayerId }[] = [
  { title: 'Find the decision', text: 'We look for the one that is made often, costs the most when it goes wrong, and keeps people waiting.' },
  { title: 'Join the facts behind it', text: 'Orders, emails, sensor readings and the notes people keep to themselves are brought together, each with its source.', layer: 'data' },
  { title: 'Test it on your past', text: 'The system works through cases you have already closed. You compare its answers with what really happened.', layer: 'evals' },
  { title: 'Put it into the working day', text: 'It prepares the decision inside the tools your team has open. A person signs, and the reason is kept.', layer: 'applications' },
]

/** From a busy place to a working system, in four steps. The picture stays while the words scroll, and each step draws its own lines on it. */
export function Journey() {
  const [at, setAt] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    // Only the step that crosses the middle of the screen counts.
    const watcher = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) setAt([...list.current!.children].indexOf(target))
    }, { rootMargin: '-60% 0px -39% 0px' })
    for (const step of list.current!.children) watcher.observe(step)
    return () => watcher.disconnect()
  }, [])
  return (
    <section aria-labelledby="journey-title" className="night">
      <div className="shell py-20 lg:py-32">
        <h2 id="journey-title" className="mx-auto max-w-[16em] text-center text-plate font-normal">From a busy floor to a system you can question.</h2>
        <div className="mt-12 grid gap-x-16 lg:mt-20 lg:grid-cols-[3fr_2fr]">
          <div className="sticky top-0 z-10 self-start bg-night py-4 lg:top-[calc(50svh-15rem)] lg:py-0">
            <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden rounded-xl text-fox">
              <Picture scene="train" />
              <div className="absolute inset-0 bg-coal/45" />
              {steps.map(({ layer }, i) => layer && <div key={layer} className={clsx('absolute inset-0 transition-opacity duration-500', i === at ? 'opacity-100' : 'opacity-0')}><StageLayer id={layer} /></div>)}
            </div>
            <div aria-hidden="true" className="mt-4 flex gap-1.5">{steps.map(({ title }, i) => <span key={title} className={clsx('h-1 grow rounded-sm transition-colors duration-300', i <= at ? 'bg-fox' : 'bg-line')} />)}</div>
          </div>
          <ol ref={list}>
            {steps.map(({ title, text }, i) => (
              <li key={title} className="flex min-h-[46svh] flex-col justify-center border-b border-line py-10 last:border-0 lg:min-h-[32rem]">
                <h3 className={clsx('text-title font-normal transition-colors duration-300', i !== at && 'text-soft')}>{title}</h3>
                <p className="mt-4 max-w-[36ch] text-lead text-soft">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
