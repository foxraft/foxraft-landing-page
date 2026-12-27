import { ButtonLink } from '@/components/ui/button'
import { PlatformSite } from './platform-site'

export function Hero() {
  return (
    <section className="relative -mt-18 overflow-hidden pt-18">
      <div className="shell relative z-10 pt-10 lg:pt-[min(4.5rem,7vh)]">
        <p className="text-[0.9375rem] font-medium uppercase tracking-[0.05em] text-soft">Enterprise intelligence platform</p>
        <h1 className="mt-5 text-mast">
          <span className="rise">
            <span>Intelligence built</span>
          </span>{' '}
          <span className="rise">
            <span style={{ animationDelay: '120ms' }}>around your organization.</span>
          </span>
        </h1>
        <div className="mt-7 max-w-[31rem] lg:mt-9">
          <p className="text-lead text-soft">
            We engineer and deploy independent intelligence platforms that unify your data, infrastructure, models and operations into systems built for how your organization works.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Discuss your requirements</ButtonLink>
            <ButtonLink href="#platform" look="secondary">Explore the platform</ButtonLink>
          </div>
        </div>
      </div>
      <PlatformSite />
    </section>
  )
}
