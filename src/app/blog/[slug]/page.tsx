import { Band, Hero } from '@/components/kit/hero'
import type { Scene } from '@/components/kit/picture'
import { Block, Head, LinkCards } from '@/components/kit/sections'
import { Contents } from '@/components/sections/blog/contents'
import { figures } from '@/components/sections/blog/figures'
import { Page } from '@/components/ui/section'
import { minutesToRead, postBySlug, posts } from '@/data/posts'
import { pageMeta } from '@/lib/metadata'

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const { title, summary } = postBySlug(slug)
  return pageMeta({ title, description: summary, path: `/blog/${slug}` })
}

/** The closing picture of each article, in the order of `posts`. Never one that an article opens with. */
const endings: Scene[] = ['harvest', 'skyline', 'lab']

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = postBySlug(slug)
  const at = posts.indexOf(post)
  const next = [1, 2, 3].map((step) => posts[(at + step) % posts.length]!)
  const headings = post.body.flatMap(({ heading }) => (heading ? [{ id: idOf(heading), heading }] : []))
  const figure = figures[slug]
  return (
    <Page>
      <article>
        <Hero title={post.title} text={post.summary} scene={post.scene} action={null}>
          <p className="text-[0.9375rem]">{post.topic}</p>
          <p className="text-[0.9375rem]">{post.date}</p>
          <p className="text-[0.9375rem]">{minutesToRead(post)} min read</p>
        </Hero>
        <div className="shell grid grid-cols-[minmax(0,1fr)] gap-x-16 py-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-28 xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
          <Contents items={headings} />
          <div className="mx-auto w-full max-w-[36rem] text-[1.1875rem] leading-[1.7]">
            {post.body.map(({ heading, text }, i) => (
              <section key={heading ?? 'opening'} aria-labelledby={heading && idOf(heading)} className="not-first:mt-14">
                {heading && <h2 id={idOf(heading)} className="mb-5 scroll-mt-28 text-head">{heading}</h2>}
                <div className={heading ? 'space-y-5' : 'space-y-5 text-[1.3125rem] leading-[1.6]'}>{text.map((part) => <p key={part}>{part}</p>)}</div>
                {figure?.after === i && figure.art}
              </section>
            ))}
          </div>
        </div>
      </article>
      <Block titled="next-title" grey>
        <Head id="next-title" left title="Keep reading" />
        {/* Enlarged from the top left, so the mark in the lower right corner of the made pictures falls outside. */}
        <LinkCards items={next.map((entry) => ({ href: `/blog/${entry.slug}`, title: entry.title, label: entry.topic, scene: entry.scene }))} className="[&_a]:bg-white [&_img]:origin-top-left [&_img]:scale-[1.12]" />
      </Block>
      <div className="pt-16 lg:pt-28"><Band title="Have a problem like one of these?" text="Tell us how the work happens today. A few honest sentences are enough." scene={endings[at % endings.length]!} action="Start a conversation" href="/contact/?about=/blog" /></div>
    </Page>
  )
}
