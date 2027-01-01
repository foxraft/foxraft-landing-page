import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight, Plus } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/ui/reveal'
import { Picture, type Scene } from './picture'

/** One band of a page. `grey` tints the whole width. `titled` is the id of its heading. */
export function Block({ id, titled, grey, className, children }: { id?: string; titled?: string; grey?: boolean; className?: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={titled} className={clsx(grey && 'bg-paper', className)}><div className="shell py-16 lg:py-28">{children}</div></section>
}

/** A small label with an orange square, a large title and a short text. Centred unless `left`. */
export function Head({ id, label, title, text, left, className }: { id?: string; label?: string; title: string; text?: ReactNode; left?: boolean; className?: string }) {
  return (
    <Reveal className={clsx(!left && 'mx-auto text-center', 'max-w-[58rem]', className)}>
      {label && <p className={clsx('mb-5 flex items-center gap-2.5 text-[0.9375rem] text-soft', !left && 'justify-center')}><span aria-hidden="true" className="size-2 bg-fox" />{label}</p>}
      <h2 id={id} className="text-balance text-plate font-normal">{title}</h2>
      {text && <p className={clsx('mt-6 max-w-[54ch] text-pretty text-lead text-soft', !left && 'mx-auto')}>{text}</p>}
    </Reveal>
  )
}

export interface Feature { icon: LucideIcon; title: string; text: string }

/** Two, three or four short points side by side. With `cards`, each stands on its own grey panel. */
export function Features({ items, columns = 3, cards, className }: { items: Feature[]; columns?: 2 | 3 | 4; cards?: boolean; className?: string }) {
  return (
    <ul className={clsx('mt-12 grid lg:mt-16', cards ? 'gap-3' : 'gap-x-10 gap-y-12', 'sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3', columns === 4 && 'lg:grid-cols-4', className)}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className={clsx(cards && 'flex flex-col rounded-xl bg-paper p-6 lg:min-h-72 lg:p-8')}>
          <span className={clsx('grid size-11 place-items-center rounded-md', cards ? 'bg-white' : 'bg-paper')}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <h3 className={clsx('text-sub font-medium', cards ? 'mt-auto pt-12' : 'mt-6')}>{title}</h3>
          <p className="mt-2.5 max-w-[40ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Words on one side and something to look at on the other, changing sides from row to row. */
export function Rows({ items }: { items: { title: string; text?: string; points?: string[]; visual?: ReactNode; scene?: Scene }[] }) {
  return (
    <div className="mt-12 space-y-14 lg:mt-20 lg:space-y-24">
      {items.map(({ title, text, points, visual, scene }, i) => (
        <Reveal key={title} className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-2">
          <div className={clsx(i % 2 === 1 && 'lg:order-2')}>
            <h3 className="text-title font-normal">{title}</h3>
            {text && <p className="mt-4 max-w-[46ch] text-lead text-soft">{text}</p>}
            {points && <ul className="mt-6 max-w-[46ch] border-t border-line">{points.map((point) => <li key={point} className="flex gap-3 border-b border-line py-3"><span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-fox" />{point}</li>)}</ul>}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-paper">{scene ? <Picture scene={scene} /> : visual}</div>
        </Reveal>
      ))}
    </div>
  )
}

/** Large link cards with a picture, for related pages and posts. */
export function LinkCards({ items, className }: { items: { href: string; title: string; text?: string; label?: string; scene?: Scene }[]; className?: string }) {
  return (
    <ul className={clsx('mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16', items.length % 3 === 0 && 'lg:grid-cols-3', className)}>
      {items.map(({ href, title, text, label, scene }) => (
        <li key={href}>
          <Link href={href} className="group flex h-full flex-col rounded-xl bg-paper p-3 transition-colors hover:bg-line">
            {scene && <span className="relative block aspect-[16/10] overflow-hidden rounded-lg"><Picture scene={scene} className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" /></span>}
            <span className="flex grow flex-col p-3 pt-5">
              {label && <span className="mb-2 text-[0.9375rem] text-soft">{label}</span>}
              <span className="text-balance text-sub font-medium">{title}</span>
              {text && <span className="mt-2 text-[1.0625rem] leading-relaxed text-soft">{text}</span>}
              <ArrowRight size={20} aria-hidden="true" className="mt-auto translate-y-1 pt-0 transition-transform duration-200 group-hover:translate-x-1 max-sm:mt-6 sm:mt-10" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** A table whose rows open: a field on the left, what it covers as chips, and a few lines underneath. */
export function Portfolio({ items }: { items: { name: string; uses: string[]; text: string }[] }) {
  return (
    <div className="mt-12 border-t border-line lg:mt-16">
      {items.map(({ name, uses, text }) => (
        <details key={name} name="portfolio" className="group border-b border-line">
          <summary className="grid items-center gap-x-8 gap-y-3 py-5 pr-10 relative lg:grid-cols-[17rem_1fr] [&::-webkit-details-marker]:hidden">
            <span className="text-sub font-medium">{name}</span>
            <span className="flex flex-wrap gap-2">{uses.map((use) => <span key={use} className="rounded-md bg-paper px-3 py-1.5 text-[0.9375rem]">{use}</span>)}</span>
            <Plus size={20} aria-hidden="true" className="absolute right-1 top-6 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[62ch] pb-7 text-[1.0625rem] leading-relaxed text-soft lg:ml-[19rem]">{text}</p>
        </details>
      ))}
    </div>
  )
}

/** One strong sentence on a coloured panel, where others would put a customer's quote. */
export function Callout({ children, by, tone = 'night', visual }: { children: ReactNode; by?: string; tone?: 'night' | 'fox'; visual?: ReactNode }) {
  return (
    <div className="shell py-8 lg:py-12">
      <div className={clsx('grid gap-x-16 gap-y-10 rounded-xl p-7 sm:p-10 lg:min-h-96 lg:p-14', tone === 'fox' ? 'bg-fox' : 'night', visual && 'lg:grid-cols-[1fr_22rem]')}>
        <div className="flex flex-col justify-between gap-12">
          <p className="max-w-[24em] text-balance text-title">{children}</p>
          {by && <p className={clsx('text-[0.9375rem]', tone === 'night' && 'text-soft')}>{by}</p>}
        </div>
        {visual}
      </div>
    </div>
  )
}
