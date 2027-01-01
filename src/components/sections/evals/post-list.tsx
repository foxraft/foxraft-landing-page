'use client'

import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Picture } from '@/components/kit/picture'
import type { Post } from '@/data/posts'

/** Posts as rows. On wide screens one picture stands beside them, and follows the row you point at or tab to. */
export function PostList({ posts }: { posts: Pick<Post, 'slug' | 'title' | 'summary' | 'topic' | 'date' | 'scene'>[] }) {
  const [at, setAt] = useState(0)
  return (
    <div className="grid gap-x-16 lg:grid-cols-[3fr_2fr]">
      <ul className="border-t border-ink">
        {posts.map(({ slug, title, summary, topic, date, scene }, i) => (
          <li key={slug} className="border-b border-line">
            <Link href={`/blog/${slug}/`} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="group block py-7 lg:py-10">
              <span className="relative mb-6 block aspect-[16/10] overflow-hidden rounded-xl lg:hidden"><Picture scene={scene} /></span>
              <span className="flex gap-5 text-[0.9375rem] text-soft"><span>{topic}</span><span>{date}</span></span>
              <h2 className="mt-3 max-w-[22em] text-head font-medium">{title}</h2>
              <span className="mt-3 flex items-end justify-between gap-6"><span className="max-w-[46ch] text-lead text-soft">{summary}</span><ArrowRight size={22} aria-hidden="true" className="mb-1 shrink-0 transition-transform duration-200 group-hover:translate-x-1" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="sticky top-28 aspect-[4/5] self-start overflow-hidden rounded-xl bg-paper max-lg:hidden">
        {posts.map(({ slug, scene }, i) => <Picture key={slug} scene={scene} className={clsx('absolute inset-0 size-full transition-opacity duration-500', i !== at && 'opacity-0')} />)}
      </div>
    </div>
  )
}
