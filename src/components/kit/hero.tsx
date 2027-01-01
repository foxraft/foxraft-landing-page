import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Status } from '@/components/ui/status'
import type { StatusId } from '@/data/status'
import { GetStarted } from './get-started'
import { madeWithAi, Picture, type Scene } from './picture'

/** The dark foot of a picture, so white words on it always read. */
const shade = <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 via-coal/35 to-coal/20" />

/** The opening of an inner page: a picture in the cut frame, with the title in its lower left corner. */
export function Hero({ title, text, scene, status, action = 'Get started', href = '/contact', children }: {
  title: string; text?: ReactNode; scene: Scene; /** How real the offer on this page is. */ status?: StatusId; /** `null` for a page with nothing to ask for. */ action?: string | null; href?: string; children?: ReactNode
}) {
  return (
    <section className="px-2 pb-2 lg:px-3 lg:pb-3">
      <div className="cut night relative flex min-h-(--tall) flex-col justify-end overflow-hidden rounded-xl bg-coal [--tall:min(40rem,calc(100svh-6rem))] lg:[--tall:min(52rem,calc(100svh-5.25rem))]">
        <Picture scene={scene} first />
        {shade}
        <div className="relative px-5 pb-16 pt-28 md:pr-[30%] sm:px-8 sm:pb-9 lg:px-11 lg:pb-11">
          <h1 className="max-w-[17em] text-display font-normal">{title}</h1>
          {text && <p className="mt-5 max-w-[46ch] text-lead text-bone/90">{text}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 empty:hidden">
            {action && <GetStarted light href={href}>{action}</GetStarted>}
            {status && <Status id={status} label={status === 'direction' ? 'In development' : undefined} className="min-h-11" />}
            {children}
          </div>
        </div>
      </div>
      {madeWithAi(scene) && <p className="relative z-10 -mt-9 pr-5 text-right text-sm text-bone md:text-coal">Picture made with AI</p>}
    </section>
  )
}

/** The end of a page: another picture, one line, and the way in. */
export function Band({ title, scene, text, action = 'Get started', href = '/contact' }: { title: string; scene: Scene; text?: string; action?: string; href?: string }) {
  return (
    <section aria-labelledby="band-title" className="shell pb-16 pt-8 lg:pb-28">
      <div className="night relative flex min-h-[min(34rem,70svh)] flex-col justify-end overflow-hidden rounded-xl bg-coal">
        <Picture scene={scene} />
        {shade}
        <div className="relative px-5 pb-7 pt-24 sm:px-9 sm:pb-9 lg:px-12 lg:pb-12">
          <h2 id="band-title" className="max-w-[16em] text-plate font-normal">{title}</h2>
          {text && <p className="mt-4 max-w-[46ch] text-lead text-bone/90">{text}</p>}
          <GetStarted light href={href} className="mt-7">{action}</GetStarted>
        </div>
      </div>
    </section>
  )
}

/** A page that opens with words only, such as Blog or Contact. */
export function PlainHero({ title, text, left, children }: { title: string; text?: ReactNode; left?: boolean; children?: ReactNode }) {
  return (
    <section className={clsx('shell pb-10 pt-14 lg:pb-14 lg:pt-24', !left && 'text-center')}>
      <h1 className="text-display font-normal">{title}</h1>
      {text && <p className={clsx('mt-6 max-w-[52ch] text-lead text-soft', !left && 'mx-auto')}>{text}</p>}
      {children}
    </section>
  )
}
