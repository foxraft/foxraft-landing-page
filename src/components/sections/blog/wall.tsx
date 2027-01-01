import clsx from 'clsx'
import Link from 'next/link'
import { Picture } from '@/components/kit/picture'
import type { Entry } from './explorer'

/** Two columns that break at different heights: words over a picture on the left, a picture over two small cards on the right. */
const places = [
  { at: 'sm:col-span-2 lg:row-span-4', look: 'paper', size: 'text-title' },
  { at: 'lg:col-span-2 lg:row-span-5', look: 'picture', size: 'text-head' },
  { at: 'lg:col-span-2 lg:col-start-1 lg:row-span-5 lg:row-start-5', look: 'picture', size: 'text-head' },
  { at: 'lg:col-start-3 lg:row-span-4 lg:row-start-6', look: 'fox', size: 'text-sub' },
  { at: 'lg:col-start-4 lg:row-span-4 lg:row-start-6', look: 'picture', size: 'text-sub' },
] as const

export function Wall({ entries }: { entries: Entry[] }) {
  return (
    <section aria-labelledby="wall-title" className="shell pt-12 lg:pt-20">
      <h2 id="wall-title" className="sr-only">Featured articles</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:auto-rows-[4.25rem] lg:grid-cols-4">
        {entries.map((entry, i) => {
          const { at, look, size } = places[i]!
          return (
            <li key={entry.slug} className={at}>
              <Link href={`/blog/${entry.slug}`} className={clsx('group relative flex h-full min-h-72 flex-col justify-between gap-10 overflow-hidden rounded-xl p-6 lg:min-h-0', look === 'picture' && 'night', look === 'fox' && 'bg-fox', look === 'paper' && 'bg-paper transition-colors hover:bg-line')}>
                {look === 'picture' && (
                  <>
                    {/* Enlarged from the top left, so the mark in the lower right corner of the made pictures falls outside. */}
                    <Picture scene={entry.scene} first={i === 1} className="absolute inset-0 size-full origin-top-left scale-[1.12] transition-transform duration-700 ease-out group-hover:scale-[1.15]" />
                    <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 via-coal/35 to-coal/45" />
                  </>
                )}
                <span className="relative flex items-center gap-2.5 text-[0.9375rem]"><span aria-hidden="true" className={clsx('size-2', look === 'fox' ? 'bg-coal' : 'bg-fox')} />{entry.topic}</span>
                <span className={clsx('relative max-w-[20em] text-balance decoration-2 underline-offset-4 group-hover:underline', size)}>{entry.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
