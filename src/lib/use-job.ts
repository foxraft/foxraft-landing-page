import type { Job } from '@/content/jobs'
import { editBrief, useBrief } from './brief'
import { announce } from './news'

/** Puts an example job in the brief: the work, and what counts as done. */
export function useJobInBrief(job: Job) {
  const brief = useBrief()
  const added = brief.work === job.one
  const add = () => {
    editBrief({ work: job.one, done: job.counts })
    announce('Added to your brief')
  }
  return { added, add }
}
