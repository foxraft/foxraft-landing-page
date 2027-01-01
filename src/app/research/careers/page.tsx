import { FlaskConical, MessageCircleQuestion, PencilLine } from 'lucide-react'
import { Band, PlainHero } from '@/components/kit/hero'
import { Block, Features, Head } from '@/components/kit/sections'
import { Exercise } from '@/components/sections/evals/exercise'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Research careers',
  description: 'Foxraft has no open research roles right now. Here’s what we’d look for, and how to say hello.',
  path: '/research/careers',
})
const contact = '/contact/?about=/research/careers'

export default function ResearchCareersPage() {
  return (
    <Page>
      <PlainHero left title="Careful people, hard questions" text="We have no open research roles right now. We still like to hear from people who care about the same problems." />
      <section aria-labelledby="roles-title" className="shell pb-10">
        <div className="flex items-baseline justify-between gap-6 border-b border-ink pb-3"><h2 id="roles-title" className="font-medium">Open roles</h2><p className="text-soft">0</p></div>
        <p className="border-b border-line py-8 text-lead text-soft">None today. When there’s one, it’ll be listed here with the work, the place and how we choose.</p>
      </section>
      <Block titled="look-title">
        <Head id="look-title" left title="What we’d look for" />
        <Features items={[
          { icon: MessageCircleQuestion, title: 'You doubt good news', text: 'When a result looks too good, you check the test before you celebrate.' },
          { icon: PencilLine, title: 'You write plainly', text: 'You can explain a method to the person whose work it will change.' },
          { icon: FlaskConical, title: 'You build to find out', text: 'You’d rather run a small, rough experiment today than argue about a large one.' },
        ]} />
      </Block>
      <Block titled="taste-title" grey>
        <Head id="taste-title" left title="A taste of the work" text="Much of research is choosing what to look at next." />
        <Exercise />
      </Block>
      <Block titled="hello-title">
        <Head id="hello-title" left title="How to say hello" text="Use the contact form, and skip the cover letter. Three things help us." />
        <ol className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-3">
          {[['A question', 'One that you can’t stop thinking about.'], ['Something you made', 'A test, a tool, a dataset or a write-up. Unfinished is fine.'], ['Something you got wrong', 'And what you did when you found out.']].map(([title, text], i) => <li key={title} className="flex flex-col rounded-xl border border-line p-7 lg:min-h-64"><span aria-hidden="true" className="grid size-9 place-items-center rounded-sm bg-fox">{i + 1}</span><h3 className="mt-auto pt-12 text-sub font-medium">{title}</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}
        </ol>
      </Block>
      <Band title="Tell us what you’d like to find out" scene="forest" action="Say hello" href={contact} />
    </Page>
  )
}
