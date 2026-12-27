import { Architecture } from '@/components/sections/home/architecture'
import { Capabilities } from '@/components/sections/home/capabilities'
import { Closing } from '@/components/sections/closing'
import { Delivery } from '@/components/sections/home/delivery'
import { Deployment } from '@/components/sections/home/deployment'
import { Hero } from '@/components/sections/home/hero'
import { Industries } from '@/components/sections/home/industries'
import { Problem } from '@/components/sections/home/problem'
import { NightPage } from '@/components/ui/section'
import { site } from '@/data/site'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: Enterprise intelligence platforms`, description: site.description, path: '/' })
export const viewport = nightViewport

export default function HomePage() {
  return (
    <NightPage>
      <Hero />
      <Architecture />
      <Problem />
      <Capabilities />
      <Deployment />
      <Delivery />
      <Industries />
      <Closing title="Build the intelligence infrastructure your organization needs." text="Tell us where your organization wants to go. Let’s engineer the systems that take you there." />
    </NightPage>
  )
}
