export const incentives = [
  { id: 'licences', sells: 'Licences', headline: 'You pay for every login, used or not.', text: 'The supplier gets paid even if nobody opens the software.', bars: [9, 2] },
  { id: 'hours', sells: 'Hours', headline: 'You pay for time, whether or not the job gets done.', text: 'The longer the work takes, the more the supplier earns.', bars: [8, 4] },
  { id: 'results', sells: 'Results', headline: 'You pay only for work that’s finished.', text: 'If it isn’t done, you aren’t billed. We earn only when the job gets done.', bars: [8, 8] },
] as const

export const principles = [
  { title: 'We’ll tell you if you don’t need us', text: 'If a simple rule or a tool you already own will fix it, we’ll say so.' },
  { title: 'We start small', text: 'We test on a few of your real cases first. If it doesn’t work, we stop and tell you why.' },
  { title: 'People make the judgement calls', text: 'Software does the repeat work. Decisions that need care stay with a person.' },
  { title: 'We don’t hide mistakes', text: 'If work misses the standard, you’ll see it, and you won’t pay for it.' },
  { title: 'We’re honest about being new', text: 'If something is an example or an estimate, we say so.' },
]
