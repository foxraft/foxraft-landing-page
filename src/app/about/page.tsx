import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { CardRow } from '@/components/kit/card-row'
import { Band, Hero } from '@/components/kit/hero'
import { Picture } from '@/components/kit/picture'
import { Block, Head } from '@/components/kit/sections'
import { Lit } from '@/components/sections/company/lit'
import { StageLayer, type LayerId } from '@/components/sections/landing/stage-layer'
import { Page } from '@/components/ui/section'
import { phases } from '@/data/engagement'
import { statuses } from '@/data/status'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'About',
  description: 'Foxraft is an early-stage company building AI systems around the decisions an organization runs on. What we do, where we are and how we think.',
  path: '/about',
})

const work: { id: LayerId; href: string; title: string; text: string }[] = [
  { id: 'data', href: '/data/environments', title: 'Data', text: 'The examples, the expert judgment and the practice environments a system learns from.' },
  { id: 'applications', href: '/solutions/enterprise', title: 'Applications', text: 'Software built around one decision, connected to the systems where the work already happens.' },
  { id: 'evals', href: '/evaluation/enterprise', title: 'Evaluation', text: 'Tests on cases you already know the answer to, before launch and for as long as it runs.' },
]

const glance = [
  { figure: 'Early', title: 'is where we are', text: 'Most of what this site shows is still being built, and it says so.' },
  { figure: '3', title: 'parts of the work', text: 'Data, applications and evaluation. You can start with any one of them.' },
  { figure: String(phases.length), title: 'phases in an engagement', text: 'Each ends with a question, and you decide whether to go on.' },
  { figure: String(statuses.length), title: 'labels for what’s real', text: 'Available today, built per engagement, or a direction we’re heading in.' },
  { figure: '1', title: 'definition of done', text: 'One page, agreed by both sides before anything is built. Every company in a sample is invented, and marked.' },
]

const beliefs = [
  { title: 'Start with the decision', text: 'A system is worth building when someone can say which decision it improves, and how they’d know.' },
  { title: 'Learn the work first', text: 'The written process and the real one are rarely the same. We build for the real one.' },
  { title: 'Test on what you know', text: 'Your past cases already have answers. They make a fairer exam than any demo.' },
  { title: 'Leave judgment to people', text: 'Automate the routine part. Hand over the rest early, with everything a person needs to decide.' },
  { title: 'Keep a way back', text: 'Anything that gets switched on should be easy to pause, undo and explain.' },
  { title: 'Say what isn’t ready', text: 'A plain “not yet” costs less than a promise that turns out to be one.' },
]

export default function AboutPage() {
  return (
    <Page>
      <Hero title="About" scene="city" action={null} />

      <Block titled="mission-title">
        <div className="mx-auto max-w-[60rem] text-center">
          <h2 id="mission-title" className="mb-8 text-lead text-soft">Our mission</h2>
          <Lit className="text-balance text-plate" text="Make AI dependable enough to carry the decisions an organization lives by." />
          <p className="mx-auto mt-8 max-w-[54ch] text-lead text-soft">We build the data, the software and the tests as one piece of work, shaped around how the organization already runs.</p>
        </div>
        <div className="relative mt-16 aspect-[4/3] overflow-hidden rounded-xl bg-paper sm:aspect-[16/8] lg:mt-28"><Picture scene="skyline" /></div>
      </Block>

      <Block titled="work-title" className="-mt-16 lg:-mt-20">
        <Head left id="work-title" title="What we do" />
        <ul className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-3">
          {work.map(({ id, href, title, text }) => (
            <li key={id}>
              <Link href={href} className="group flex h-full flex-col rounded-xl bg-paper p-3 transition-colors hover:bg-line">
                <span className="night relative block aspect-[16/10] overflow-hidden rounded-lg [&_svg]:text-fox"><StageLayer id={id} /></span>
                <span className="flex grow items-end justify-between gap-6 p-3 pt-7">
                  <span>
                    <span className="block text-head font-medium">{title}</span>
                    <span className="mt-2 block max-w-[38ch] text-[1.0625rem] leading-relaxed text-soft">{text}</span>
                  </span>
                  <ArrowRight size={22} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <section aria-labelledby="glance-title" className="night">
        <div className="shell py-16 lg:py-28">
          <h2 id="glance-title" className="text-plate font-normal">Foxraft at a glance</h2>
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6">
            {glance.map(({ figure, title, text }, i) => (
              <div key={title} className={`flex flex-col border-t border-line py-7 lg:pb-14 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 0 ? 'sm:max-lg:col-span-2' : ''}`}>
                <dt className="order-2 mt-4 text-sub font-medium">{title}</dt>
                <dd className="order-1 text-[clamp(3.5rem,2.5rem+4.5vw,7rem)] leading-none tracking-[-0.05em]">{figure}</dd>
                <dd className="order-3 mt-2 max-w-[40ch] text-[1.0625rem] leading-relaxed text-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 lg:py-28">
        <CardRow name="principles" heading={<h2 className="text-plate font-normal">How we think</h2>}>
          {beliefs.map(({ title, text }, i) => (
            <li key={title} className={`flex min-h-88 w-[min(21rem,80vw)] shrink-0 snap-start flex-col justify-between rounded-xl p-6 lg:min-h-104 lg:w-[25rem] lg:p-8 ${i % 3 === 0 ? 'bg-fox' : i % 3 === 1 ? 'bg-paper' : 'night'}`}>
              <h3 className="max-w-[10em] text-title font-normal">{title}</h3>
              <p className={`text-[1.0625rem] leading-relaxed ${i % 3 === 0 ? '' : 'text-soft'}`}>{text}</p>
            </li>
          ))}
        </CardRow>
      </section>

      <Band title="Come and build it with us." scene="harvest" action="See careers" href="/careers" />
    </Page>
  )
}
