import type { ReactNode } from 'react'
import { Sim } from '@/components/ui/sim'
import type { Story } from '@/data/stories'

/** A full story in the place of a worked example: the problem, the drawing with its detail, and where it could end. */
export function StoryFrame({ story, children }: { story: Story; children: ReactNode }) {
  return (
    <div className="overflow-clip border border-line bg-paper">
      <div className="px-5 pb-9 pt-7 sm:px-8 sm:pt-9">
        <h3 className="max-w-[24ch] text-title">{story.title}</h3>
        <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-relaxed text-soft">{story.problem}</p>
      </div>
      {children}
      <div className="mt-9 border-t border-line px-5 py-8 sm:px-8">
        <p className="max-w-[34ch] text-head font-medium">{story.outcome}</p>
        <Sim className="mt-4">{story.note}</Sim>
      </div>
    </div>
  )
}
