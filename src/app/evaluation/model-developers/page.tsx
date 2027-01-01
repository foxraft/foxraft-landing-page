import { Copy, EyeOff, GitCompare, ListChecks, Repeat, Scale, Search, Shuffle } from 'lucide-react'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Callout, Features, Head, LinkCards } from '@/components/kit/sections'
import { TesterGrid, Versions } from '@/components/sections/evals/developer-visuals'
import { RiskSwitcher } from '@/components/sections/evals/risk-switcher'
import { Page } from '@/components/ui/section'
import { posts } from '@/data/posts'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Evaluation for model developers',
  description: 'Private tests and expert testers that show what a new model version gained, what it lost and how it can fail.',
  path: '/evaluation/model-developers',
})
const contact = '/contact/?about=/evaluation/model-developers'

export default function ModelDevelopersPage() {
  return (
    <Page>
      <Hero title="Find out what your model can’t do" text="Private tests for teams that train models, from everyday skill to deliberate attack." scene="wires" status="direction" href={contact} />
      <Block titled="why-title">
        <Head id="why-title" label="The difficulty" title="A high score can hide a lot" />
        <Features items={[
          { icon: Copy, title: 'The test has been seen', text: 'Public questions end up in training data. After that, a score measures memory.' },
          { icon: Shuffle, title: 'The tests don’t match', text: 'Two teams, two setups, two prompts. Their numbers sit side by side and mean different things.' },
          { icon: Search, title: 'The task isn’t real', text: 'Multiple choice is easy to mark. Little of the work people need done looks like it.' },
        ]} />
      </Block>
      <Block titled="versions-title" grey>
        <Head id="versions-title" label="Version by version" title="See what changed, skill by skill" text="Every new version takes the same private test, under the same conditions as the last." />
        <div className="mt-12 lg:mt-16"><Versions /></div>
        <Features columns={4} className="lg:mt-14 [&>li>span]:bg-white" items={[
          { icon: EyeOff, title: 'Kept private', text: 'The questions stay out of public view and both versions get the same ones.' },
          { icon: ListChecks, title: 'Marked by rules', text: 'Graders follow a written guide, so two of them can agree.' },
          { icon: GitCompare, title: 'Broken down', text: 'Results by skill, subject and language, down to one answer.' },
          { icon: Repeat, title: 'Repeatable', text: 'Same settings and several tries, with the spread shown.' },
        ]} />
      </Block>
      <Block titled="risks-title">
        <Head id="risks-title" label="Risks" title="Six ways a model goes wrong" text="Pick one to see it happen, and how we’d look for it." />
        <RiskSwitcher />
      </Block>
      <Block titled="testers-title" className="[&>div]:pt-4 lg:[&>div]:pt-8">
        <Head id="testers-title" label="Testers" title="Attacked by people who know the subject" text="The plan is a group of testers from many trades, each trying to break the model in the way they know best." />
        <TesterGrid />
      </Block>
      <Callout tone="fox" by="How we think about testing" visual={<Scale size={200} strokeWidth={0.6} aria-hidden="true" className="self-end justify-self-end max-lg:hidden" />}>A test you wrote, ran and passed yourself is practice. It starts to count when someone else holds the questions.</Callout>
      <Block titled="reading-title">
        <Head id="reading-title" label="Reading" title="More on testing models" />
        <LinkCards items={posts.filter(({ research }) => research).slice(0, 3).map(({ slug, title, topic, scene }) => ({ href: `/blog/${slug}/`, title, label: topic, scene }))} />
      </Block>
      <Band title="Put your next version through it" scene="facade" href={contact} />
    </Page>
  )
}
