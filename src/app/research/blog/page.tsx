import Link from 'next/link'
import { PlainHero } from '@/components/kit/hero'
import { PostList } from '@/components/sections/evals/post-list'
import { Page } from '@/components/ui/section'
import { posts } from '@/data/posts'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Research blog',
  description: 'Notes from Foxraft on testing AI, training agents and keeping people in the loop.',
  path: '/research/blog',
})

// Only what a row needs, so the articles themselves aren't sent along.
const list = posts.filter(({ research }) => research).map(({ slug, title, summary, topic, date, scene }) => ({ slug, title, summary, topic, date, scene }))

export default function ResearchBlogPage() {
  return (
    <Page>
      <PlainHero left title="Notes from the lab" text="What we’re learning about data, testing and the people who work with both." />
      <div className="shell pb-20 lg:pb-32">
        <PostList posts={list} />
        <p className="mt-12 text-lead text-soft">Looking for company news or work in industry? <Link href="/blog/" className="textlink text-ink">Read the main blog</Link></p>
      </div>
    </Page>
  )
}
