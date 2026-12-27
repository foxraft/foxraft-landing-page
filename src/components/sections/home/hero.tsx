import { ArrowDown, ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { HeroFilm } from './hero-film'

export function Hero() {
  return (
    <section className="relative -mt-18 overflow-hidden pt-18 lg:flex lg:min-h-[max(42rem,100svh)] lg:flex-col lg:justify-center">
      <div className="shell relative z-10 pt-12 lg:pb-20 lg:pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.08em] text-soft lg:text-[#c4c6c7]">Independent enterprise intelligence</p>
        <h1 className="mt-5 max-w-[47rem] text-mast">
          <span className="rise">
            <span>Your organization.</span>
          </span>{' '}
          <span className="rise">
            <span style={{ animationDelay: '120ms' }}>Its own intelligence system.</span>
          </span>
        </h1>
        <p className="mt-6 max-w-[27rem] text-[1.0625rem] leading-relaxed text-soft lg:text-[#c4c6c7]">A dedicated intelligence platform, engineered around your data, systems, models and operations.</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ButtonLink href="/contact">
            Discuss your requirements
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
          <a href="#platform" className="group inline-flex min-h-12 items-center gap-2 font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline">
            Explore the platform
            <ArrowDown size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
      <HeroFilm />
    </section>
  )
}
