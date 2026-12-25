import { jobs, type Job } from '@/content/jobs'

const common = new Set('a an and are as at be by can do does for from get have how i if in into is it its me my need of on or our should so that the their them there they this to us want we what when where which who will with would you your'.split(' '))

const stem = (word: string) => word.replace(/(ing|ers|er|ies|es|ed|s)$/, '')

export const wordsIn = (text: string) =>
  (text.toLowerCase().replace(/[’']/g, '').match(/[a-z]{2,}/g) ?? []).filter((word) => !common.has(word)).map(stem).filter((word) => word.length > 1)

/** How well a search fits some text. Whole words count most, beginnings count a little. */
export function score(search: string, text: string) {
  const have = wordsIn(text)
  return wordsIn(search).reduce((sum, word) => sum + (have.includes(word) ? 3 : word.length > 2 && have.some((other) => other.startsWith(word)) ? 1 : 0), 0)
}

/** Other words people use for each job. */
export const alsoCalled: Record<string, string> = {
  invoices: 'invoice supplier bill payable purchase order accounts', expenses: 'expense receipt claim travel', late: 'overdue debt collect reminder unpaid receivable',
  bank: 'bank reconcile statement ledger transaction', support: 'support email customer ticket reply answer chat refund', sort: 'triage route tag ticket inbox',
  help: 'faq article guide knowledge documentation', leads: 'lead prospect enquiry qualify inbound', accounts: 'account prospect company brief list',
  records: 'crm duplicate record contact data clean', proposals: 'proposal quote tender bid', orders: 'order entry data type', contracts: 'contract clause agreement legal lease',
  documents: 'document form application check compliance', reports: 'report weekly dashboard summary number', listings: 'listing product description copy catalogue shop',
  tags: 'tag category attribute catalogue label', market: 'market competitor research trend survey',
}

/** The example job closest to what someone typed, if any is close. */
export function closestJob(text: string): Job | null {
  let best: Job | null = null
  let top = 2
  for (const job of jobs) {
    const points = score(text, `${job.name} ${alsoCalled[job.id] ?? ''}`)
    if (points > top) [best, top] = [job, points]
  }
  return best
}

export function searchJobs(search: string, list: Job[]) {
  if (!search.trim()) return list
  return list
    .map((job) => ({ job, points: score(search, `${job.name} ${job.one} ${job.team} ${alsoCalled[job.id] ?? ''}`) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points)
    .map(({ job }) => job)
}

const perMonth: Record<string, number> = { day: 21, week: 4.33, month: 1, quarter: 1 / 3, year: 1 / 12 }

/** Picks "about 400 a month" out of a sentence. */
export function volumeIn(text: string): number | null {
  const found = text.match(/(\d[\d,.]*)\s*(k\b)?[^\d.;]{0,60}?\b(?:a|an|per|each|every)\s+(day|week|month|quarter|year)\b/i)
  if (!found) return null
  const amount = Number(found[1]!.replace(/,/g, '').replace(/\.$/, '')) * (found[2] ? 1000 : 1)
  const monthly = Math.round(amount * perMonth[found[3]!.toLowerCase()]!)
  return Number.isFinite(monthly) && monthly > 0 ? monthly : null
}
