import { ButtonLink } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'

export function Closing() {
  return (
    <section className="bg-ink text-white selection:text-ink" aria-labelledby="closing-title">
      <div className="shell flex min-h-[34rem] flex-col justify-between gap-16 py-20 lg:min-h-[min(46rem,86vh)] lg:py-28">
        <Reveal><h2 id="closing-title" className="max-w-[12ch] text-[clamp(3rem,1rem+7.4vw,8rem)] leading-[0.95] tracking-[-0.058em]">Have a challenge? Let’s turn it into a result.</h2></Reveal>
        <div className="flex flex-col gap-7 md:ml-[33.4%]">
          <p className="max-w-[40ch] text-lead text-white/75">Tell us what you’re trying to accomplish. We’ll figure out the execution.</p>
          <ButtonLink href="/contact" className="min-h-14 self-start px-8 text-lg focus-visible:outline-white">Start a project</ButtonLink>
        </div>
      </div>
    </section>
  )
}
