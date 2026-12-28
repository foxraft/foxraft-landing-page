import type { Faq } from '@/types'

/** How we work: the five phases, the plan drawn from them, and the questions. Timings are indicative and say so on the page. */
export interface Phase {
  id: string
  name: string
  length: string
  text: string
  youGet: string[]
  weNeed: string
  /** The question both sides answer before going on. */
  gate: string
}

export const phases: Phase[] = [
  {
    id: 'understand', name: 'Understand', length: '2 to 4 weeks',
    text: 'We learn how the organization actually works: its systems, its decisions, its rules, and the places where work stops.',
    youGet: ['A map of systems, data and decisions', 'Target outcomes in measurable terms', 'A list of what isn’t worth building'],
    weNeed: 'Time with the people who do the work, and read-only access to look around', gate: 'Is this worth building?',
  },
  {
    id: 'engineer', name: 'Engineer', length: '4 to 8 weeks',
    text: 'We choose components from the shared foundation, adapt them to your data and build what’s missing. Your own past cases are the test.',
    youGet: ['A working platform in a test environment', 'Results on cases you already know the answer to', 'A written definition of “done”'],
    weNeed: 'Sample cases, and one person who can decide', gate: 'Does it work on our cases?',
  },
  {
    id: 'deploy', name: 'Deploy', length: '2 to 6 weeks',
    text: 'The platform moves into the environment agreed with your team, such as your own servers or your cloud account. Your systems are connected one at a time.',
    youGet: ['A deployment set up for your organization', 'Access rules set with your security team', 'A plan for stopping or undoing each connection'],
    weNeed: 'Your security and infrastructure teams', gate: 'Is it safe to switch on?',
  },
  {
    id: 'operate', name: 'Operate', length: 'Ongoing, reviewed each quarter',
    text: 'The platform does the work, people handle the exceptions, and both sides review the same record of how it’s going.',
    youGet: ['Outcomes measured against the definition', 'A record both sides can review', 'Updates on an agreed schedule'],
    weNeed: 'A named owner for each outcome', gate: 'Is it delivering?',
  },
  {
    id: 'expand', name: 'Expand', length: 'When you’re ready',
    text: 'The next use starts with the parts already in place. We add only what it’s missing, in the same environment.',
    youGet: ['A second outcome on the same platform', 'Better components as the foundation improves', 'A plan ordered by results, not by features'],
    weNeed: 'Your priorities for the year ahead', gate: 'What should it take on next?',
  },
]

/** The plan, in phases: 0 is the start of Understand, 5 the end of Expand. */
export const tracks: { name: string; look: 'line' | 'fox' | 'soft'; bars: { name: string; from: number; to: number }[] }[] = [
  { name: 'Your organization', look: 'line', bars: [{ name: 'Interviews', from: 0, to: 0.9 }, { name: 'Sample cases', from: 1, to: 1.9 }, { name: 'Security review', from: 2, to: 2.9 }, { name: 'Owns the outcomes', from: 3, to: 5 }] },
  { name: 'Your deployment', look: 'fox', bars: [{ name: 'In testing', from: 1.15, to: 2.2 }, { name: 'Live, in your environment', from: 2.35, to: 5 }] },
  { name: 'Shared foundation', look: 'soft', bars: [{ name: 'Reusable parts, improving throughout', from: 0, to: 5 }] },
]

/** Three invented organizations on one foundation. `uses` points into the component list in platform.ts. */
export const tenants = [
  { id: 'lender', name: 'A regional lender', uses: [0, 1, 2, 5], own: ['Loan files and ledgers', 'A graph of its credit policy', 'A model tuned on past reviews', 'A case screen for reviewers'] },
  { id: 'maker', name: 'A pump manufacturer', uses: [0, 1, 3, 4], own: ['Machine logs and repair notes', 'A graph of parts and faults', 'A model tuned on sensor data', 'A work-order screen for technicians'] },
  { id: 'city', name: 'A city permits office', uses: [0, 1, 3, 5], own: ['Applications and drawings', 'A graph of building rules', 'A model tuned on past permits', 'A checklist for officers'] },
] as const

/** The four questions that close the homepage. How we work opens its longer list with the same ones. */
export const homeFaqs: Faq[] = [
  { question: 'What does Foxraft do?', answer: 'We engineer intelligence systems around business problems. Each one connects an organization’s data, systems and operations, and takes its shape from how that organization already works. It can start with a single decision that matters to you. We’re an early‑stage company, and our products are still in development.' },
  { question: 'How does Results‑as‑a‑Service work?', answer: 'We start from the outcome you want, such as every permit checked within a day, and organize the technology and the people around reaching it. Progress is measured against a definition of done that we write together. You review each phase and decide whether to proceed. Payments are tied to milestones agreed before work begins.' },
  { question: 'How do the products work together?', answer: 'Span connects your systems into one picture. Bearing sets out the options, so a person can decide. Den carries out what was approved, and records every step. Each can be a starting point, with the others added when you need them. All three are in development, so we’d agree together what the first version has to do.' },
  { question: 'How does an engagement begin?', answer: 'With a conversation. You don’t need a brief: a few honest sentences about how the work happens today are enough. After a short call you get a written outline of the result we’d agree on, the first phase, and its deliverables and cost. You decide whether to go ahead.' },
]

export const faqs: Faq[] = [
  ...homeFaqs,
  { question: 'How are fees and payments handled?', answer: 'Every phase has clearly defined deliverables and agreed costs. Payments are tied to the milestones and terms established before work begins.' },
  { question: 'What happens if we decide not to go on after a phase?', answer: 'You review the outcomes at the end of each phase and decide whether to proceed to the next. Deliverables, fees and any transition requirements are agreed upfront, so both sides know what finishing there involves.' },
  { question: 'Does our data help your other customers?', answer: 'What we want to reuse is engineering: component code, tests and patterns, not customer data. How your data is stored, who can reach it, who owns any model adapted to it and what happens when an engagement ends are written into the agreement before any data is shared.' },
  { question: 'Do we have to replace the systems we already use?', answer: 'Usually not. The platform is designed to connect to what you have. We suggest replacing a system only when it blocks the outcome, and we’ll show you why.' },
  { question: 'Can it run without an outside model provider?', answer: 'That’s the direction we’re designing for: private and open-source models, served from agreed infrastructure. What’s practical for you depends on the work and the environment. It’s settled in the Understand phase and tested on your own cases in Engineer.' },
  { question: 'Is all of the work done by AI?', answer: 'No. We use AI where it’s reliable, plain automation where rules are enough and people where judgment matters. We agree with you where those lines fall.' },
  { question: 'Is the platform already running somewhere?', answer: 'Foxraft is early. The platform on this site is a concept we’re engineering toward, the example organizations are invented and the timings are indicative. The labels on this site separate what’s available today from what’s built per engagement and what’s still a direction.' },
]
