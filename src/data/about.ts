export const incentives = [
  { id: 'licences', sells: 'Licences', earns: 'more people have a login', risk: 'You’ve paid whether or not anyone uses it.', bars: [9, 2] },
  { id: 'hours', sells: 'Hours', earns: 'the work takes longer', risk: 'You’ve paid whether or not it’s finished.', bars: [8, 4] },
  { id: 'results', sells: 'Results', earns: 'more of your work gets finished', risk: 'If it isn’t done, it isn’t billed.', bars: [8, 8] },
] as const

export const principles = [
  { title: 'Problem first', text: 'We don’t arrive with a product and look for somewhere to put it. Sometimes the best answer is a rule, not a model.' },
  { title: 'The simplest mix that works', text: 'Use what you own, automate what repeats, add AI where it’s reliable and keep people where judgement matters.' },
  { title: 'Agree how we’ll be judged', text: 'We write down what counts before we begin. It’s uncomfortable, and it saves everyone a lot of time.' },
  { title: 'Show the working', text: 'You can see what software did, what a person did and how the sample scored.' },
]

export type ExperimentStage = 'idea' | 'testing' | 'keep' | 'stop'

export const experimentStages: { id: ExperimentStage; name: string; text: string }[] = [
  { id: 'idea', name: 'Idea', text: 'Worth a conversation' },
  { id: 'testing', name: 'Test', text: 'Small, cheap and real' },
  { id: 'keep', name: 'Keep', text: 'It delivers, so we grow it' },
  { id: 'stop', name: 'Stop', text: 'It doesn’t, so we write down why' },
]

/** Example experiments. They show how we decide and aren't a record of past work. */
export const experiments: { id: string; name: string; question: string; keepIf: string; stopIf: string }[] = [
  { id: 'freight', name: 'Freight paperwork, per shipment', question: 'Can we clear a shipment’s documents for less than it costs in-house?', keepIf: '95 in 100 clear without a call.', stopIf: 'Every carrier needs its own setup.' },
  { id: 'clinic', name: 'Clinic referrals, same day', question: 'Can every referral be sorted on the day it arrives?', keepIf: 'Staff trust the sorting after two weeks.', stopIf: 'People still have to read each one.' },
  { id: 'catalogue', name: 'Product listings, per live item', question: 'Can we publish listings that pass a store’s checks first time?', keepIf: '9 in 10 pass without edits.', stopIf: 'Photos are the real bottleneck.' },
]
