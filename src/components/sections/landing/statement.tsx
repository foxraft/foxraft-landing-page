import clsx from 'clsx'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Picture } from '@/components/kit/picture'
import css from './statement.module.css'

const claims = ['infrastructure', 'models', 'control']
const step = (i: number) => ({ '--i': i }) as CSSProperties

/** Who controls it: one sentence in three parts, read out by scrolling, over the room where it would run. */
export function Statement() {
  return (
    <section id="deployment" aria-labelledby="statement-title" className={clsx('night px-2 pb-2 pt-4 sm:px-4 sm:pb-4', css.section)}>
      <div className="relative flex min-h-[min(46rem,calc(100svh-6rem))] flex-col justify-between gap-20 overflow-hidden rounded-xl bg-coal p-6 pb-7 sm:p-10 lg:min-h-[min(54rem,calc(100svh-6rem))] lg:p-14">
        <Picture scene="datacenter" drift />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-coal/85 to-coal/65 lg:via-coal/70 lg:to-coal/40" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 to-transparent to-55%" />
        <h2 id="statement-title" className="relative text-[clamp(2.3rem,1rem+6.6vw,8.5rem)] leading-none tracking-[-0.05em]">
          {claims.map((claim, i) => (
            <span key={claim} className="block">
              <span className={css.word} style={step(i * 2)}>Your</span>{' '}
              <span className={clsx(css.word, i === 2 && 'text-fox')} style={step(i * 2 + 1)}>{claim}.</span>
            </span>
          ))}
        </h2>
        <div className="relative flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:pr-16">
          <p className="max-w-[34ch] text-lead text-bone">Where it runs and who holds what is agreed in each engagement.</p>
          <Link href="/security" className="textlink inline-flex min-h-11 items-center">How we think about security</Link>
        </div>
      </div>
    </section>
  )
}
