import { Closing } from '@/components/sections/landing/closing'
import { Ecosystem } from '@/components/sections/landing/ecosystem'
import { Hero } from '@/components/sections/landing/hero'
import { HowItRuns } from '@/components/sections/landing/how-it-runs'
import { OutcomeDemo } from '@/components/sections/landing/outcome-demo'
import { Results } from '@/components/sections/landing/results'
import { WhatWeDeliver } from '@/components/sections/landing/what-we-deliver'
import { site } from '@/data/site'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: ${site.tagline}`, description: site.description, path: '/' })

export default function HomePage() {
  return (
    <>
      <Hero />
      <OutcomeDemo />
      <WhatWeDeliver />
      <Ecosystem />
      <Results />
      <HowItRuns />
      <Closing />
    </>
  )
}
