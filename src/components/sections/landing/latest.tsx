import clsx from 'clsx'
import Link from 'next/link'
import { Picture } from '@/components/kit/picture'
import { Block, Head } from '@/components/kit/sections'
import { posts } from '@/data/posts'

/** Where each card stands on wide screens, and the two that are plain colour instead of a picture. */
const places = [
  { at: 'lg:col-span-3 lg:row-span-2', look: 'picture' }, { at: 'lg:col-span-3', look: 'fox' }, { at: 'lg:col-span-3', look: 'picture' },
  { at: 'lg:col-span-2', look: 'picture' }, { at: 'lg:col-span-2', look: 'night' }, { at: 'lg:col-span-2', look: 'picture' },
]

/** The newest writing, as a wall of cards in different sizes. */
export function Latest() {
  return (
    <Block titled="latest-title" className="-mt-16">
      <Head id="latest-title" title="From the workbench. The latest from Foxraft." />
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:auto-rows-[19rem]">
        {posts.slice(0, 6).map((post, i) => {
          const { at, look } = places[i]!
          const picture = look === 'picture'
          return (
            <li key={post.slug} className={at}>
              <Link href={`/blog/${post.slug}`} className={clsx('group relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-xl p-6', look === 'fox' ? 'bg-fox' : 'night')}>
                {picture && <><Picture scene={post.scene} className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" /><span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 via-coal/35 to-coal/45" /></>}
                <span className="relative flex items-center gap-2.5 text-[0.9375rem]"><span aria-hidden="true" className={clsx('size-2', look === 'fox' ? 'bg-coal' : 'bg-fox')} />{post.topic}</span>
                <span className={clsx('relative max-w-[24em] text-balance font-medium decoration-2 underline-offset-4 group-hover:underline', i === 0 ? 'text-title' : 'text-sub')}>{post.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
