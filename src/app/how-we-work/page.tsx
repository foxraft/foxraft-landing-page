import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { DefinitionBuilder } from '@/components/sections/method/definition-builder'
import { MethodScroll } from '@/components/sections/method/method-scroll'
import { Questions } from '@/components/sections/questions'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'How we work',
  description: 'Discover, design, build, operate, measure. How Foxraft goes from a business problem to an outcome you can check.',
  path: '/how-we-work',
})

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero title="Five steps from “this is a mess” to “this is done”">
        <p>We begin with your problem and end with a result you can measure. Timings are typical estimates, not promises.</p>
      </PageHero>
      <MethodScroll />
      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 className="text-title lg:col-span-7">Everything rests on one sentence. Try writing it.</h2>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">We call it the definition of done. It says exactly when a result counts, so there’s nothing to argue about later.</p>
          </div>
          <div className="mt-12"><DefinitionBuilder /></div>
        </div>
      </section>
      <Questions />
      <FinalCta title="Step one is a conversation" text="Tell us what’s going wrong. We’ll take it from there." />
    </>
  )
}
