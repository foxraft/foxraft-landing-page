import clsx from 'clsx'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import css from './statement.module.css'

const claims = ['infrastructure', 'models', 'control']

/** One picture for each claim, and the points marked on it, in the picture's own 400 by 400. */
const scenes = [
  { src: 'servers', marks: [[370, 144], [370, 291], [276, 86], [92, 268]] },
  { src: 'factory', marks: [[200, 190], [338, 208], [168, 346], [62, 146]] },
  { src: 'port', marks: [[178, 52], [176, 152], [188, 342], [284, 226]] },
]
const step = (i: number) => ({ '--i': i }) as CSSProperties

/** Who controls it: one sentence in three parts, read out by scrolling, with a picture for each. */
export function Statement() {
  return (
    <section id="deployment" aria-labelledby="statement-title" className={clsx('night px-2 pb-2 pt-4 sm:px-4 sm:pb-4', css.section)}>
      <div className="grid gap-2 sm:gap-4 lg:min-h-[min(54rem,calc(100svh-6rem))] lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]">
        <div aria-hidden="true" className="relative aspect-[4/3] self-end overflow-hidden rounded-xl sm:aspect-[2/1] lg:aspect-square">
          {scenes.map(({ src, marks }, i) => (
            <div key={src} className={clsx('absolute inset-0', css.scene)} style={step(i * 2)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a static export has no image server */}
              <img src={`/scenes/${src}.webp`} alt="" width="640" height="640" loading="lazy" className="size-full object-cover" />
              <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 size-full stroke-bone [stroke-width:1.25]">
                <path d={`M${marks.map((at) => at.join(' ')).join('L')}`} className="opacity-45" />
                {marks.map(([x, y], n) => <rect key={n} x={x! - 11} y={y! - 11} width="22" height="22" className={n ? undefined : 'stroke-fox [stroke-width:2]'} />)}
              </svg>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-16 rounded-xl bg-raised p-6 pb-7 sm:p-10 lg:p-14">
          <h2 id="statement-title" className="text-[clamp(2.3rem,1rem+6vw,7rem)] leading-none tracking-[-0.05em]">
            {claims.map((claim, i) => (
              <span key={claim} className="block">
                <span className={css.word} style={step(i * 2)}>Your</span>{' '}
                <span className={clsx(css.word, i === 2 && 'text-fox')} style={step(i * 2 + 1)}>{claim}.</span>
              </span>
            ))}
          </h2>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <p className="max-w-[34ch] text-lead text-soft">Where it runs and who holds what is agreed in each engagement.</p>
            <Link href="/security" className="textlink inline-flex min-h-11 items-center">How we think about security</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
