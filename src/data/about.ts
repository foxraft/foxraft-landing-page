export const belief =
  'For decades, organizations have bought software and then rearranged themselves to fit it. Every new tool arrived with its own data, its own login and its own idea of how work should go. Adding AI to that pile only makes it taller. We think the order should be reversed. The organization comes first, and the intelligence is engineered around it.'

export const philosophy = [
  { title: 'Fit the organization, not the market', text: 'We don’t ask you to work like everyone else who bought the same product. The platform takes its shape from how you already decide and deliver.' },
  { title: 'Independence is the default', text: 'We design each platform around a single organization, with its own knowledge, rules and environment. Working with us should be a choice you keep making.' },
  { title: 'Engineer it once, properly', text: 'When we solve something twice, it becomes a component. The next organization starts from there.' },
  { title: 'People keep the judgment', text: 'Software carries the routine. A decision that needs care stays with someone who can explain it.' },
  { title: 'Say what’s real', text: 'We’re early. When something is a concept, an example or an estimate, we say so.' },
]

/** What a supplier is paid for, and what that makes it work towards. Each row is a label and a count out of nine. */
export const incentives = [
  { id: 'licences', sells: 'Licenses', headline: 'You pay for every login, used or not.', text: 'The supplier gets paid even if nobody opens the software.', rows: [['Logins you pay for', 9], ['Logins in use', 2]] },
  { id: 'hours', sells: 'Hours', headline: 'You pay for time, whether or not the job gets done.', text: 'The longer the work takes, the more the supplier earns.', rows: [['Hours you pay for', 8], ['Hours that finished something', 4]] },
  { id: 'results', sells: 'Outcomes', headline: 'You agree the deliverables and the cost first.', text: 'Every phase has clearly defined deliverables and agreed costs. Payments are tied to the milestones and terms established before work begins.', rows: [['Milestones agreed upfront', 5], ['Milestones with a defined deliverable', 5]] },
] as const

export const horizon = [
  { when: 'Now', title: 'One organization at a time', text: 'We’re designing the core components and looking to partner with a select group of organizations.' },
  { when: 'Next', title: 'A foundation that repeats', text: 'What the first deployments have in common becomes standard. Each new one needs less that’s new.' },
  { when: 'In the long run', title: 'Infrastructure', text: 'Intelligence and execution become something an organization runs on, as ordinary and as dependable as its databases are today.' },
]
