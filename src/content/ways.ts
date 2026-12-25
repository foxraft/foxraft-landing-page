import type { Way } from '@/lib/brief'

type Side = 'you' | 'us'

export interface WayToBuy {
  id: Exclude<Way, 'unsure'>
  name: string
  short: string
  pay: string
  good: string
  avoid: string
  sides: Side[]
}

export const tasks = [
  'Choose the work',
  'Build and test the AI',
  'Run it every day',
  'Handle the odd cases',
  'Check each result',
  'Keep it working when things change',
  'Decide how the work gets done',
  'Hit the business target',
]

export const waysToBuy: WayToBuy[] = [
  {
    id: 'build', name: 'Custom AI build', short: 'We build it. You run it.',
    pay: 'A fixed price for a system you own.',
    good: 'You have people to run it, and want it inside your own tools.',
    avoid: 'Nobody on your team would own it after we hand it over.',
    sides: ['you', 'us', 'you', 'you', 'you', 'you', 'you', 'you'],
  },
  {
    id: 'results', name: 'Results as a service', short: 'We do the work. You accept it.',
    pay: 'One price for each finished piece that meets the standard.',
    good: 'The work repeats, and you can say what a good one looks like.',
    avoid: 'Every piece is different, or there are only a handful a year.',
    sides: ['you', 'us', 'us', 'us', 'us', 'us', 'you', 'you'],
  },
  {
    id: 'outcomes', name: 'Outcomes as a service', short: 'We own the number.',
    pay: 'A fee tied to a number that moves, such as days to get paid.',
    good: 'There’s one number we can both measure, and we can change how the work is done.',
    avoid: 'The number depends mostly on things neither of us controls.',
    sides: ['you', 'us', 'us', 'us', 'us', 'us', 'us', 'us'],
  },
]

export interface Guess {
  job: string
  take: boolean
  why: string
}

export const guesses: Guess[] = [
  { job: 'Read 3,000 scanned delivery notes and type them into a spreadsheet.', take: true, why: 'It’s the same task every time, and each one is easy to check.' },
  { job: 'Decide which job applicants to reject.', take: false, why: 'Final decisions about people stay with people. We could summarise each application against your criteria instead.' },
  { job: 'Find the renewal date in each of 900 contracts.', take: true, why: 'Each date points to its clause, so anyone can check it in seconds.' },
  { job: 'Make our brand feel more exciting.', take: false, why: 'Nobody could say when it’s done. Ask for ten taglines your team picks from, and we could.' },
  { job: 'Answer refund emails using our written policy.', take: true, why: 'The policy decides what’s right, so both of us can check a reply against it.' },
  { job: 'Tell patients what their test results mean.', take: false, why: 'A wrong answer could hurt someone. That needs a clinician.' },
  { job: 'Write 500 five-star reviews for our shop.', take: false, why: 'Fake reviews mislead people. We’d gladly sort and summarise your real ones.' },
  { job: 'Match bank lines to invoices every morning.', take: true, why: 'It repeats daily and follows rules, and a person can take the odd ones.' },
]
