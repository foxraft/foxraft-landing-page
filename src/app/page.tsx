import { Control } from '@/components/sections/home/control'
import { Deliverables } from '@/components/sections/home/deliverables'
import { Engagement } from '@/components/sections/home/engagement'
import { Hero } from '@/components/sections/home/hero'
import { Industries } from '@/components/sections/home/industries'
import { Platform } from '@/components/sections/home/platform'
import { Problem } from '@/components/sections/home/problem'
import { Products } from '@/components/sections/home/products'
import { QuestionsContact } from '@/components/sections/home/questions-contact'
import { NightPage } from '@/components/ui/section'
import { site } from '@/data/site'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: Intelligence that moves your business forward`, description: site.description, path: '/' })
export const viewport = nightViewport

/** One story: a problem, its answer, how the answer is made, who controls it, how it's delivered, and where it applies. */
export default function HomePage() {
  return (
    <NightPage>
      <Hero />
      <Problem />
      <Products />
      <Platform />
      <Control />
      <Engagement />
      <Deliverables />
      <Industries />
      <QuestionsContact />
    </NightPage>
  )
}
