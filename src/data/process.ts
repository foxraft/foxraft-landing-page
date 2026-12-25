import type { Faq, ProcessStep } from '@/types'

export const processSteps: ProcessStep[] = [
  {
    number: '01', name: 'Discover', line: 'Understand the business problem.',
    text: 'We look at how the work happens today, including the parts nobody wrote down. We count what it costs, where it waits and what a good result would change.',
    youGet: ['A map of the work as it really runs', 'Today’s cost per result', 'An honest yes or no from us'],
    yourPart: 'An hour with the people who do the work', typical: '1 to 2 weeks',
  },
  {
    number: '02', name: 'Design', line: 'Select the right combination of products, tools and expertise.',
    text: 'We write down what “done” means, then choose the simplest mix that gets there. If a tool you already own can do it, we use that.',
    youGet: ['A written definition of done', 'A plan showing who does each step', 'A price for each result'],
    yourPart: 'Agree the standard we’ll be measured against', typical: '1 week',
  },
  {
    number: '03', name: 'Build', line: 'Develop and integrate the solution.',
    text: 'We connect your systems and run real past cases through the setup. Nothing touches live work until those cases come out right.',
    youGet: ['A working setup in your systems', 'Test results on your own cases', 'A way to stop it at any time'],
    yourPart: 'Access, sample cases and a named contact', typical: '3 to 6 weeks',
  },
  {
    number: '04', name: 'Operate', line: 'Execute and manage the solution.',
    text: 'We run the work every day. Software does the repeatable part, people take the exceptions, and you can see both.',
    youGet: ['Finished work, delivered daily', 'People on the exceptions', 'A live record of every unit'],
    yourPart: 'Answer the questions only you can', typical: 'Ongoing',
  },
  {
    number: '05', name: 'Measure', line: 'Track and improve measurable outcomes.',
    text: 'We check a random sample against the definition of done and share the score. Work that misses the standard isn’t charged. What we learn goes into the next version.',
    youGet: ['A quality score you can check', 'A bill that matches the results', 'Improvements every month'],
    yourPart: 'Tell us when the goal moves', typical: 'Every month',
  },
]

export const faqs: Faq[] = [
  { question: 'What does Results as a Service mean?', answer: 'You pay for an agreed outcome instead of licences or hours. We define what counts as a finished result together, then we’re responsible for producing it. If a unit doesn’t meet the standard, it doesn’t go on the bill.' },
  { question: 'Who decides whether a result counts?', answer: 'The definition of done does. We write it with you before the work starts, in terms either side can check. A random sample is reviewed against it, and you can review any unit yourself.' },
  { question: 'Do we need to replace the software we already use?', answer: 'Usually not. We’d rather connect to what you have. We suggest a change only when a system blocks the outcome, and we’ll show you why.' },
  { question: 'Is all of the work done by AI?', answer: 'No. We use AI where it’s reliable, plain automation where rules are enough and people where judgement matters. The mix is part of the design, and you can see it.' },
  { question: 'Which industries do you work in?', answer: 'We haven’t tied ourselves to one. Foxraft is early, and we’re exploring several industries at once. What matters more is whether the work repeats, can be checked and is worth improving.' },
  { question: 'Are the products and prices on this site real?', answer: 'They show where we’re heading. The products are concepts, the case studies are fictional and every price and figure is illustrative. A real price follows from your volume and your standard.' },
]
