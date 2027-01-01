import { Explorer } from '@/components/sections/blog/explorer'
import { Page } from '@/components/ui/section'
import { minutesToRead, posts } from '@/data/posts'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Blog',
  description: 'Essays from Foxraft on putting AI to work: why pilots stall, how to test a system, where people belong, and what to ask before buying.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <Page>
      <Explorer entries={posts.map((post) => ({ ...post, minutes: minutesToRead(post) }))} />
    </Page>
  )
}
