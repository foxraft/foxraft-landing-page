import Link from 'next/link'
import { FoxMark } from '@/components/brand/logo'
import { ExperimentBoard } from '@/components/sections/about/experiment-board'
import { Incentives } from '@/components/sections/about/incentives'
import { FinalCta } from '@/components/sections/final-cta'
import { Reveal } from '@/components/ui/reveal'
import { principles } from '@/data/about'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'About',
  description: 'Foxraft is an early-stage technology and business innovation company. We’re exploring what happens when a company sells outcomes instead of software.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <section className="shell grid items-center gap-x-16 gap-y-12 pb-16 pt-14 lg:grid-cols-12 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-8">
          <h1 className="text-title lg:text-hero">Software was a promise. We want to keep it.</h1>
          <div className="mt-8 max-w-[58ch] space-y-4 text-lead text-soft">
            <p>Foxraft is a young technology and business innovation company. We combine products, automation, AI and people, and we take responsibility for what comes out at the end.</p>
            <p>We’re early. There are no trophies on this page, only what we believe and how we plan to test it.</p>
          </div>
        </div>
        <FoxMark className="mx-auto w-48 lg:col-span-4 lg:w-full lg:max-w-[22rem]" />
      </section>

      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 className="text-title lg:col-span-7">Why Results as a Service</h2>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">What a supplier sells decides what they work towards. Pick one and see who carries the risk.</p>
          </div>
          <div className="mt-12"><Incentives /></div>
          <Link href="/#raas" className="textlink mt-8 inline-block">Compare product, service and results</Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell band grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-4">How we approach a problem</h2>
          <div className="lg:col-span-8">
            {principles.map((principle) => (
              <Reveal key={principle.title}>
                <div className="grid gap-x-10 gap-y-2 border-t border-ink/15 py-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                  <h3 className="text-head">{principle.title}</h3>
                  <p className="text-lead text-soft">{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell band">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 className="text-title lg:col-span-7">We’d rather test an idea than defend it</h2>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">We’re open to any industry, so we need a quick way to tell what works. These are made-up examples. Go ahead and make the calls.</p>
          </div>
          <div className="mt-12"><ExperimentBoard /></div>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="shell band grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-4">Where this goes</h2>
          <div className="space-y-6 lg:col-span-8">
            <p className="font-display text-title font-medium">One day, buying a result should be as normal as buying a licence is now.</p>
            <p className="max-w-[60ch] text-lead text-soft">We want to grow a set of outcomes that any business can order, with a clear standard and a clear price. Some will come from our own products and some from other people’s tools. The industries will follow the evidence.</p>
          </div>
        </div>
      </section>
      <FinalCta title="Bring us something hard to fix" />
    </>
  )
}
