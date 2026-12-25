import { ButtonLink } from '@/components/ui/button'
import { HeroConsole } from './hero-console'

export function Hero() {
  return (
    <section className="shell pb-16 pt-12 lg:pb-24 lg:pt-16">
      <h1 className="text-hero">
        <span className="block text-mute">Don’t buy more tools.</span>
        <span className="block">Get more results.</span>
      </h1>
      <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[46ch] text-lead text-soft">We combine products, automation, AI, and human expertise to turn business problems into measurable outcomes.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/solutions">Explore our solutions</ButtonLink>
          <ButtonLink href="/how-we-work" look="secondary">How we work</ButtonLink>
        </div>
      </div>
      <HeroConsole />
    </section>
  )
}
