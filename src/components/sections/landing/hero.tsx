import { ButtonLink } from '@/components/ui/button'
import { Crossing } from './crossing'

export function Hero() {
  return (
    <section className="flex flex-col lg:min-h-[calc(100svh-4.5rem)] overflow-x-clip">
      <div className="shell pt-8 lg:pt-[min(4rem,6vh)]">
        <h1 className="text-giant">
          <span className="block text-mute">
            <Rise>Don’t buy </Rise>
            <Rise delay={80}>more tools.</Rise>
          </span>
          <span className="block md:text-right">
            <Rise delay={200}>Get more </Rise>
            <Rise delay={280}>
              <span className="relative inline-block">
                results.
                <span aria-hidden="true" className="absolute bottom-[-0.005em] left-[0.04em] right-[0.21em] h-[0.055em] origin-left animate-[draw_700ms_900ms_var(--ease-out)_backwards] bg-fox" />
              </span>
            </Rise>
          </span>
        </h1>
        <div className="mt-8 md:ml-[calc(100%-6.83*var(--text-giant))] lg:mt-[min(2.5rem,4vh)]">
          <p className="max-w-[47ch] text-lead text-soft">We combine products, automation, AI and human expertise to turn business problems into measurable outcomes.</p>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            <ButtonLink href="/solutions" className="max-sm:px-4">Explore our solutions</ButtonLink>
            <ButtonLink href="/how-we-work" look="secondary" className="max-sm:px-4">How we work</ButtonLink>
          </div>
        </div>
      </div>
      <Crossing />
    </section>
  )
}

function Rise({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="rise md:inline-block md:align-bottom">
      <span className="whitespace-pre" style={{ animationDelay: `${delay}ms` }}>{children}</span>
    </span>
  )
}
