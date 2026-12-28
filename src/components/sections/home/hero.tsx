import { ArrowDown } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { HeroFilm } from './hero-film'

/** Word by word, so the headline can break wherever the screen needs it to and still rise from behind an edge. */
const headline = 'Intelligence that moves your business forward.'.split(' ')

/** The words, and the film behind them on wide screens or below them on phones. */
export function Hero() {
  return (
    <section id="hero" className="relative isolate -mt-18 overflow-hidden pt-18 lg:flex lg:min-h-[max(42rem,100svh)] lg:flex-col lg:justify-center">
      <div className="shell lg:py-6">
        <div className="relative z-10 pt-10 lg:pb-6 lg:pt-0">
          <h1 className="max-w-[47rem] text-plate lg:text-mast">
            {headline.map((word, index) => (
              <span key={word}>
                {/* The extra width keeps the tight letter spacing from clipping the last letter. */}
                <span className="rise -mr-[0.08em] inline-block pr-[0.08em] align-top">
                  <span style={{ animationDelay: `${index * 45}ms` }}>{word}</span>
                </span>{' '}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[35rem] text-lead text-soft lg:mt-7 lg:text-ink/85">An intelligence and execution layer engineered around the complexity of your business. From connected data to confident decisions and coordinated action.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 lg:mt-10">
            <ButtonLink href="#products">
              Explore capabilities
              <ArrowDown size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </ButtonLink>
            <a href="#problem" className="inline-flex min-h-12 items-center font-medium underline decoration-ink/40 decoration-1 underline-offset-[7px] transition-colors hover:decoration-fox">
              See intelligence in action
            </a>
          </div>
        </div>
        <HeroFilm />
      </div>
    </section>
  )
}
