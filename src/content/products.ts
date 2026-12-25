export const products = [
  { id: 'invoice-desk', name: 'Invoice desk', line: 'See which invoices match their orders, and settle the ones that don’t.' },
  { id: 'result-checker', name: 'Result checker', line: 'Write the rules once. Every piece of writing gets checked against them.' },
  { id: 'lead-desk', name: 'Lead desk', line: 'Every enquiry gets asked the right questions before it reaches sales.' },
] as const

export type Product = (typeof products)[number]

/* Invoice desk. Made-up data. */
interface Amount {
  qty: number
  price: number
}

export interface Bill {
  id: string
  supplier: string
  number: string
  lines: { item: string; order: Amount; bill: Amount }[]
  issue?: { short: string; long: string; choices: { label: string; outcome: string; pay: number }[] }
}

export const bills: Bill[] = [
  { id: 'harlow', supplier: 'Harlow Paper', number: '30418', lines: [{ item: 'A4 paper, box', order: { qty: 20, price: 20.6 }, bill: { qty: 20, price: 20.6 } }] },
  {
    id: 'norwick', supplier: 'Norwick Tools', number: '5521',
    lines: [{ item: 'Drill bits, set', order: { qty: 12, price: 18.5 }, bill: { qty: 12, price: 19.8 } }, { item: 'Work gloves, pair', order: { qty: 30, price: 4.2 }, bill: { qty: 30, price: 4.2 } }],
    issue: {
      short: 'The price went up', long: 'Drill bits cost 1.30 more per set than the order says.',
      choices: [
        { label: 'Pay the new price', outcome: 'Approved at the new price.', pay: 363.6 },
        { label: 'Hold them to the order', outcome: 'Approved at the order price. Norwick has been told why.', pay: 348 },
      ],
    },
  },
  { id: 'eastgate', supplier: 'Eastgate Foods', number: 'E-1907', lines: [{ item: 'Coffee beans, 1 kg', order: { qty: 24, price: 13.75 }, bill: { qty: 24, price: 13.75 } }, { item: 'Oat milk, case', order: { qty: 10, price: 14.4 }, bill: { qty: 10, price: 14.4 } }] },
  {
    id: 'castell', supplier: 'Castell Freight', number: '88213',
    lines: [{ item: 'Pallet delivery', order: { qty: 4, price: 86 }, bill: { qty: 5, price: 86 } }],
    issue: {
      short: 'One pallet extra', long: 'You ordered four pallets. The invoice says five.',
      choices: [
        { label: 'Pay for four', outcome: 'Approved for four pallets.', pay: 344 },
        { label: 'Ask for proof of the fifth', outcome: 'On hold. Castell has been asked for the delivery note.', pay: 0 },
      ],
    },
  },
  { id: 'rowan', supplier: 'Rowan Glass', number: 'RG-662', lines: [{ item: 'Shelf glass, cut', order: { qty: 8, price: 41.25 }, bill: { qty: 8, price: 41.25 } }] },
  {
    id: 'dunmore', supplier: 'Dunmore Print', number: '7745',
    lines: [{ item: 'Leaflets, 1,000', order: { qty: 3, price: 58 }, bill: { qty: 3, price: 58 } }],
    issue: {
      short: 'You’ve paid this already', long: 'Same number, same amount and same date as an invoice you paid last week.',
      choices: [
        { label: 'Reject the copy', outcome: 'Rejected. Dunmore has been told it was already paid.', pay: 0 },
        { label: 'It’s a new order. Pay it', outcome: 'Approved as a second order.', pay: 174 },
      ],
    },
  },
]

/* Result checker. */
export interface Sample {
  id: string
  label: string
  text: string
  better: string
  words: number
  say: string[]
  never: string[]
}

export const samples: Sample[] = [
  {
    id: 'listing', label: 'A product listing', words: 30, say: ['oak', 'cm'], never: ['best', 'stunning'],
    text: 'This stunning oak serving board is simply the best you can buy! It has a juice groove on one side and is flat on the other, so it works for roast dinners, cheese nights, breakfast in bed and everything in between.',
    better: 'An oak serving board with a juice groove on one side and a flat top on the other. 45 × 20 cm. Oiled by hand and ready to use.',
  },
  {
    id: 'reply', label: 'A support reply', words: 40, say: ['refund', 'days'], never: ['valued customer', 'inconvenience', 'due course'],
    text: 'Dear valued customer, we apologise for any inconvenience this may have caused. Your refund request has been received by our team and will be processed in due course. Please do not hesitate to contact us!',
    better: 'Hi Priya, I’ve sent your refund. It should reach you within five working days. Sorry the size was wrong, and thanks for telling us.',
  },
]

/* Lead desk. Made-up people and companies. */
export const leadQuestions = [
  { id: 'volume', ask: 'How many a month?', want: 'Enough work' },
  { id: 'now', ask: 'Who does it today?', want: 'A real need' },
  { id: 'when', ask: 'When do you need it?', want: 'Needed soon' },
  { id: 'who', ask: 'Who decides?', want: 'Talking to the decider' },
] as const

export type LeadQuestion = (typeof leadQuestions)[number]['id']

export interface Lead {
  id: string
  company: string
  opens: string
  answers: Record<LeadQuestion, { says: string; note: string; good: boolean }>
  verdict: { title: string; text: string }
}

export const exampleLeads: Lead[] = [
  {
    id: 'alder', company: 'Alder Dental', opens: 'Hi. We run nine clinics and we’re buried in insurance forms. Can you help?',
    answers: {
      volume: { says: 'About 1,200, across all nine.', note: '1,200 a month', good: true },
      now: { says: 'Two people type them in. It takes most of their week.', note: 'Two people, most of the week', good: true },
      when: { says: 'Before September. That’s when it gets busy.', note: 'Before September', good: true },
      who: { says: 'I do, with our finance lead.', note: 'Yes', good: true },
    },
    verdict: { title: 'Call them today', text: 'Everything fits, and they have a date in mind.' },
  },
  {
    id: 'netherby', company: 'Netherby Farms', opens: 'Can you read delivery notes? We get piles of them in spring.',
    answers: {
      volume: { says: 'Around 2,000 in spring. Hardly any right now.', note: '2,000 a month in spring', good: true },
      now: { says: 'Our office team, after hours.', note: 'The office team, after hours', good: true },
      when: { says: 'Not until February.', note: 'Not until February', good: false },
      who: { says: 'Our operations manager. I can introduce you.', note: 'No, but offers an introduction', good: false },
    },
    verdict: { title: 'Write to them in January', text: 'A good fit at the wrong time. Take the introduction now.' },
  },
  {
    id: 'kestrel', company: 'Kestrel Parts', opens: 'Do you build apps? We’ve got a big idea.',
    answers: {
      volume: { says: 'None yet. It’s still an idea.', note: 'Nothing to process yet', good: false },
      now: { says: 'Nobody. We’d be starting from scratch.', note: 'Nobody does it today', good: false },
      when: { says: 'No rush.', note: 'No date', good: false },
      who: { says: 'I do. I’m the founder.', note: 'Yes', good: true },
    },
    verdict: { title: 'Say no, kindly', text: 'There’s no work to hand over yet. Ask them to come back when there is.' },
  },
]
