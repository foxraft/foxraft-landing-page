import { FinalCta } from '@/components/sections/final-cta'
import { CaseStudies } from '@/components/sections/home/case-studies'
import { Featured } from '@/components/sections/home/featured'
import { Hero } from '@/components/sections/home/hero'
import { Impact } from '@/components/sections/home/impact'
import { OfferStack } from '@/components/sections/home/offer-stack'
import { ProcessPanels } from '@/components/sections/home/process-panels'
import { Raas } from '@/components/sections/home/raas'
import { Statement } from '@/components/sections/home/statement'
import { Questions } from '@/components/sections/questions'
import { site } from '@/data/site'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: ${site.tagline}`, description: site.description, path: '/' })

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <OfferStack />
      <Raas />
      <Featured />
      <ProcessPanels />
      <Impact />
      <CaseStudies />
      <Questions />
      <FinalCta />
    </>
  )
}
