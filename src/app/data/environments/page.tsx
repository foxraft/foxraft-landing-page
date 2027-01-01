import { Band, Hero } from '@/components/kit/hero'
import { Block, Head, Rows } from '@/components/kit/sections'
import { DesktopArt, HistoryArt, LevelsArt, SnagArt, TaskRoute } from '@/components/sections/data/environment-art'
import { PracticeOffice } from '@/components/sections/data/practice-office'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'RL environments',
  description: 'Practice workplaces where AI agents learn long, multi-step work, and every step can be checked. In development at Foxraft.',
  path: '/data/environments',
})
const contact = '/contact/?about=/data/environments'

export default function EnvironmentsPage() {
  return (
    <Page>
      <Hero scene="cockpit" status="direction" title="A safe place for agents to practice" text="We’re building working copies of everyday offices, where an agent can learn a job from start to finish." action="Ask for a sample" href={contact} />
      <div className="pt-16 lg:pt-28">
        <Block titled="office" className="bg-fox">
          <Head id="office" title="Watch an agent settle a ticket" />
          <PracticeOffice />
        </Block>
      </div>
      <Block titled="tools">
        <Head id="tools" title="Learning to use tools" text="The agent works through the same records, rules and forms a new colleague would." />
        <Rows items={[
          { title: 'An office with a past', text: 'Work rarely starts from a clean page. Each office will come with its own history, so the agent has to read before it acts.', points: ['Records that refer to each other', 'Rules that changed along the way', 'No real person’s data'], visual: <HistoryArt /> },
          { title: 'Problems left in on purpose', text: 'Real systems disagree, go stale and wait for people. We plan to keep that in, because it’s where agents fail.', points: ['Missing or conflicting facts', 'Steps that need a person’s approval', 'A right moment to stop and ask'], visual: <SnagArt /> },
        ]} />
      </Block>
      <section aria-labelledby="route" className="shell">
        <div className="night rounded-xl px-5 py-14 sm:px-10 lg:py-20">
          <Head id="route" title="One request, followed to the end" />
          <TaskRoute />
        </div>
      </section>
      <Block titled="screens">
        <Head id="screens" title="Learning to use a computer" text="Some work has no tidy connection. The agent has to look at the screen, click and type." />
        <Rows items={[
          { title: 'Ordinary desktop work', text: 'Spreadsheets, mail, files and forms, used together the way people use them.', points: ['Tasks that cross several windows', 'The finished file is what gets checked'], visual: <DesktopArt /> },
          { title: 'Harder by design', text: 'Every task will come in several levels, so you can see where an agent stops coping, not only that it did.', points: ['More steps and more windows', 'Changes halfway through'], visual: <LevelsArt /> },
        ]} />
      </Block>
      <Band scene="code" title="Which job should your agent learn first?" text="Describe it, and we’ll talk through what a practice version would need." action="Ask for a sample" href={contact} />
    </Page>
  )
}
