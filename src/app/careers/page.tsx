import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Band, Hero } from '@/components/kit/hero'
import { Picture, type Scene } from '@/components/kit/picture'
import { Block, Head } from '@/components/kit/sections'
import { Hello } from '@/components/sections/company/hello'
import { Page } from '@/components/ui/section'
import { posts } from '@/data/posts'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Careers',
  description: 'Foxraft has no open roles yet. Read what we value, how we’d like to work, and say hello if it sounds like you.',
  path: '/careers',
})

const tones = ['bg-fox', 'night', 'night', 'bg-paper']

const values: { title: string; text: string; icon: ReactNode }[] = [
  { title: 'Go and look', text: 'Ten minutes beside the person doing the work beats a week of guessing about it.', icon: <><circle cx="21" cy="21" r="13" /><path d="M30.5 30.5 43 43M21 14v14M14 21h14" /></> },
  { title: 'Write it down', text: 'If a decision matters, it goes on a page where the next person can find it and argue with it.', icon: <><path d="M10 5h20l9 9v29H10Z" /><path d="M30 5v9h9M17 22h15M17 29h15M17 36h8" /></> },
  { title: 'Finish the small thing', text: 'One part that works in real use is worth more than five that nearly do.', icon: <><path d="M5 30h12v13H5ZM18 30h12v13H18ZM31 30h12v13H31ZM11.5 17h12v13h-12ZM24.5 17h12v13h-12Z" /><path d="M18 4h12v13H18Z" /></> },
  { title: 'Try to break it', text: 'We look hardest for faults in our own work, and we’re glad when someone finds one.', icon: <><path d="M5 15V5h10M33 5h10v10M43 33v10H33M15 43H5V33" /><path d="m27 11-9 14h11l-8 13" /></> },
  { title: 'Say the awkward part', text: 'Bad news gets shared on the day we learn it, along with what we’d do about it.', icon: <><path d="M5 8h38v26H24l-10 9v-9H5Z" /><path d="M24 14v9M24 27.5v1" /></> },
  { title: 'Leave it simpler', text: 'Good work removes steps, screens and code. Adding is the easy part.', icon: <><path d="M5 10h38M10 20h28M16 30h16M21 40h6" /></> },
]

const ways: { scene: Scene; title: string; text: string }[] = [
  { scene: 'craft', title: 'Close to the work', text: 'Builders should meet the people who will use what they build, early and often, and not hear about them through a ticket.' },
  { scene: 'library', title: 'Long quiet stretches', text: 'Few meetings, clear notes, and enough unbroken time to do something difficult well.' },
  { scene: 'drafting', title: 'One problem, whole', text: 'A small group takes a problem from the first conversation to the running system, instead of passing it along a line.' },
  { scene: 'tools', title: 'Time to get better', text: 'Room to read, to try things that may fail, and to go back and repair what we rushed.' },
]

export default function CareersPage() {
  return (
    <Page>
      <Hero title="Small for now. Careful from the start." text="We’re not hiring yet. This is what we care about, so you can tell whether you’d like it here when we are." scene="lighthouse" action="Say hello" href="#hello" />

      <Block titled="read-title">
        <Head id="read-title" label="From the blog" title="Get to know how we think" />
        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:mt-16">
          {posts.slice(0, 4).map((post, i) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className={`group flex h-full min-h-64 flex-col justify-between gap-10 rounded-xl p-7 lg:min-h-72 lg:p-10 ${tones[i]}`}>
                <span className="max-w-[22em] text-balance text-head">{post.title}</span>
                <span className="inline-flex min-h-11 items-center gap-6 self-start rounded-md border border-current px-4 font-medium">Read it <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <Block titled="why-title">
        <Head id="why-title" label="Why we’re here" title="The point of it" />
        <div className="mt-12 grid gap-x-16 gap-y-8 border-t border-line pt-8 lg:mt-16 lg:grid-cols-2">
          <p className="max-w-[26ch] text-title">We want AI that people can rely on when the decision counts.</p>
          <div className="max-w-[56ch] space-y-5 text-lead text-soft">
            <p>Plenty of AI works in a demo and stops at the first strange case. The gap is made of ordinary things: messy data, unwritten rules, nobody sure who owns the answer.</p>
            <p>We work on that gap with <Link href="/data/environments" className="textlink text-ink">data</Link>, <Link href="/solutions/enterprise" className="textlink text-ink">applications</Link> and <Link href="/evaluation/enterprise" className="textlink text-ink">evaluation</Link>, treated as one job.</p>
          </div>
        </div>
      </Block>

      <Block titled="values-title">
        <Head id="values-title" label="Our values" title="Six habits we hold each other to" text="They’re meant to settle arguments, so each one is something you can see a person do." />
        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:mt-16">
          {values.map(({ title, text, icon }) => (
            <li key={title} className="rounded-xl bg-paper p-7 lg:p-10">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className="size-14" aria-hidden="true">{icon}</svg>
              <h3 className="mt-8 text-head font-medium">{title}</h3>
              <p className="mt-2.5 max-w-[50ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block titled="ways-title">
        <Head id="ways-title" label="How we’d like to work" title="Conditions for good work" text="We’re still small enough to choose these on purpose. They’re intentions, not a list of benefits." />
        <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-y-16">
          {ways.map(({ scene, title, text }) => (
            <li key={title}>
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-paper"><Picture scene={scene} /></div>
              <h3 className="mt-6 text-head font-medium">{title}</h3>
              <p className="mt-2.5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="hello" titled="hello-title">
        <Head id="hello-title" label="Open roles: none right now" title="Say hello anyway" text="There’s nothing to apply for, and we won’t pretend there is. If this page sounds like you, we’d still like to know you exist." />
        <Hello />
      </Block>

      <Band title="More interested in the research side?" scene="pipette" action="See research careers" href="/research/careers" />
    </Page>
  )
}
