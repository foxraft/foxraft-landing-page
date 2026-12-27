import { Closing } from '@/components/sections/closing'
import { Deployment } from '@/components/sections/home/deployment'
import { Hero } from '@/components/sections/home/hero'
import { Industries } from '@/components/sections/home/industries'
import { Platform } from '@/components/sections/home/platform'
import { Products } from '@/components/sections/home/products'
import { NightPage } from '@/components/ui/section'
import { site } from '@/data/site'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: Enterprise intelligence platforms`, description: site.description, path: '/' })
export const viewport = nightViewport

export default function HomePage() {
  return (
    <NightPage>
      <Hero />
      <Platform />
      <Products />
      <Deployment />
      <Industries />
      <Closing title="Build the intelligence infrastructure your organization needs." text="Tell us where your organization wants to go. Let’s engineer the systems that take you there." />
    </NightPage>
  )
}
