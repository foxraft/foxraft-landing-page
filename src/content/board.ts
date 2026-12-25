import { seeded } from '@/lib/random'

/** The home page's working example. All of it is made up. */

export interface Finding {
  ok: boolean
  why: string
}

export interface Piece {
  title: string
  facts: [label: string, value: string][]
  text?: string
  /** One finding per rule, in the same order. */
  findings: Finding[]
  /** The AI wasn't sure, so a person looks at it. */
  unsure: boolean
}

export interface Example {
  id: string
  tab: string
  one: string
  many: string
  rules: string[]
  pieces: Piece[]
}

export const COUNT = 48
const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pick = <T,>(list: readonly T[], i: number) => list[i % list.length]!
const pieces = (make: (i: number) => Piece) => Array.from({ length: COUNT }, (_, i) => make(i))

/* Supplier invoices */
const suppliers = ['Harlow Paper', 'Norwick Tools', 'Bright & Vale', 'Castell Freight', 'Dunmore Print', 'Eastgate Foods', 'Fenwick Steel', 'Orchard Linen', 'Pell Catering', 'Quay Storage', 'Rowan Glass', 'Tarn Electrical', 'Upton Signs']
const amounts = seeded(11)
const invoices = pieces((i) => {
  const supplier = pick(suppliers, i * 5 + 3)
  const order = Math.round((120 + amounts() * 4200) * 20) / 20
  const wrongTotal = [6, 19, 33, 44].includes(i)
  const newName = [13, 33].includes(i)
  const wrongTax = [2, 27, 38].includes(i)
  const billed = wrongTotal ? order + [90, 27.5, 300, 9][[6, 19, 33, 44].indexOf(i)]! : order
  return {
    title: `Invoice ${2041 + i * 3}`,
    facts: [['Supplier', newName ? `${supplier} Group` : supplier], ['Order says', money(order)], ['Invoice says', money(billed)], ['Tax', wrongTax ? 'Reduced rate' : 'Standard rate']],
    findings: [
      wrongTotal ? { ok: false, why: `The invoice is ${money(billed - order)} over the order.` } : { ok: true, why: `${money(order)} on both.` },
      newName ? { ok: false, why: `“${supplier} Group” isn’t on the list. “${supplier}” is.` } : { ok: true, why: 'Found on your list.' },
      wrongTax ? { ok: false, why: 'Billed at the reduced rate. This should be standard.' } : { ok: true, why: 'Standard rate, as expected.' },
    ],
    unsure: [6, 13, 21, 27, 40].includes(i),
  }
})

/* Support replies */
const asks: [ask: string, reply: string][] = [
  ['Can you change the delivery address on my order?', 'Done. It now goes to the new address and leaves tomorrow morning.'],
  ['My discount code isn’t working.', 'Sorry about that. The code ended on Sunday, so I’ve applied the same discount to your basket for you.'],
  ['How do I add a second user?', 'Open Settings, then People, then Add. They’ll get an email with a link to join.'],
  ['The handle on my mug arrived broken.', 'That shouldn’t have happened. A new one ships today, and you don’t need to send the old one back.'],
  ['When will the blue one be back?', 'We expect more on the 14th. I’ve set a reminder, so you’ll get an email when it’s in.'],
  ['I was charged twice this month.', 'You were, and I’m sorry. The second payment is refunded and should reach you within five working days.'],
  ['Can I move my booking to Friday?', 'Yes. You’re now booked for Friday at 10:00. The rest of your booking is the same.'],
  ['Does this fit a 14-inch laptop?', 'Yes, with about a centimetre to spare on each side.'],
]
const people = ['Sam', 'Priya', 'Lena', 'Omar', 'Jo', 'Mateo', 'Aisha', 'Noor', 'Theo', 'Kim', 'Ravi']
const support = pieces((i) => {
  const [ask, reply] = pick(asks, i * 3 + 1)
  const missed = [4, 22, 41].includes(i)
  const policy = [10, 35].includes(i)
  const tone = [17, 29, 46].includes(i)
  const said = missed
    ? 'Thanks for getting in touch. You can follow your parcel with the link in your confirmation email.'
    : policy ? 'I’ve refunded the full amount. You can keep the item.'
    : tone ? 'Dear valued customer, we regret any inconvenience this matter may have caused.' : reply
  return {
    title: `Request from ${pick(people, i * 4)}`,
    facts: [['They asked', missed ? 'Can I get a refund? It’s the wrong size.' : policy ? 'I bought this in March. Can I get a refund?' : ask]],
    text: said,
    findings: [
      missed ? { ok: false, why: 'They asked for a refund. The reply is about delivery.' } : tone ? { ok: true, why: 'It’s about the right order.' } : { ok: true, why: 'Their question has a direct answer.' },
      policy ? { ok: false, why: 'After 30 days your policy gives store credit, not a refund.' } : { ok: true, why: 'Nothing here goes against your policy.' },
      tone ? { ok: false, why: 'Your team uses first names and plain words.' } : { ok: true, why: 'Short, plain and friendly, like your past replies.' },
    ],
    unsure: [4, 10, 15, 26, 35].includes(i),
  }
})

/* New leads */
const firms = ['Alder Dental', 'Birch & Co Legal', 'Corran Hotels', 'Denholm Foods', 'Elmsworth Homes', 'Ferris Logistics', 'Glenmoor Care', 'Hale Fitness', 'Ivybridge Travel', 'Kestrel Parts', 'Larkfield Schools', 'Marlow Interiors', 'Netherby Farms']
const contacts = ['J. Osei', 'R. Lindqvist', 'M. Fontaine', 'A. Banerjee', 'T. Novak', 'S. Moreau', 'D. Hughes', 'L. Okafor', 'C. Weiss']
const places = ['Ireland', 'Germany', 'Spain', 'France', 'Netherlands', 'Sweden']
const sizes = seeded(29)
const leads = pieces((i) => {
  const small = [8, 24, 37].includes(i)
  const far = [15, 31].includes(i)
  const nobody = [3, 20, 43].includes(i)
  const size = small ? 9 + i : 60 + Math.round(sizes() * 540)
  const place = far ? 'Chile' : pick(places, i * 5)
  const name = pick(contacts, i * 2 + 1)
  return {
    title: pick(firms, i * 6 + 2),
    facts: [['People', String(size)], ['Based in', place], ['Contact', nobody ? 'Shared inbox only' : `${name}, operations`]],
    findings: [
      small ? { ok: false, why: `${size} people. You asked for over 50.` } : { ok: true, why: `${size} people.` },
      far ? { ok: false, why: `You serve Europe. They’re in ${place}.` } : { ok: true, why: `${place} is on your list.` },
      nobody ? { ok: false, why: 'Only a shared inbox turned up. No name.' } : { ok: true, why: `${name} runs operations there.` },
    ],
    unsure: [3, 12, 20, 31, 39].includes(i),
  }
})

/* Product listings */
const goods: [name: string, material: string, size: string, use: string][] = [
  ['Apron', 'linen', '70 × 85 cm', 'Two deep front pockets and a neck strap you can adjust.'],
  ['Serving board', 'oak', '45 × 20 cm', 'A juice groove on one side and flat on the other.'],
  ['Throw', 'wool', '130 × 180 cm', 'Light enough for summer evenings and warm enough for winter.'],
  ['Tote bag', 'canvas', '38 × 42 cm', 'An inside pocket keeps your keys and phone easy to find.'],
  ['Mug', 'stoneware', '9 × 8 cm', 'A wide handle that fits a whole hand.'],
  ['Bath towel', 'cotton', '70 × 140 cm', 'Soft from the first wash, with a loop for hanging.'],
  ['Storage jar', 'glass', '10 × 18 cm', 'A cork lid keeps dry food fresh.'],
]
const colours = ['Natural', 'Charcoal', 'Olive', 'Rust', 'Cream', 'Navy']
const listings = pieces((i) => {
  const [name, material, size, use] = pick(goods, i * 3 + 2)
  const colour = pick(colours, i)
  const invented = [5, 25, 36].includes(i)
  const long = [12, 47].includes(i)
  const missing = [18, 30, 42].includes(i)
  const start = `${colour} ${name.toLowerCase()} in ${material}.`
  const text = invented ? `${start} ${use} Waterproof. ${size}.`
    : long ? `${start} ${use} Whether you’re at home, at work or on the go, it’s the perfect choice for anyone who loves quality, style and comfort, and it makes a wonderful gift for friends and family on any occasion throughout the year. ${size}.`
    : missing ? `${start} ${use}` : `${start} ${use} ${size}.`
  const words = text.replace(/ × /g, '×').split(/\s+/).length
  return {
    title: `${name}, ${colour.toLowerCase()}`,
    facts: [['Your data says', `${material}, ${size}`]],
    text,
    findings: [
      invented ? { ok: false, why: '“Waterproof” isn’t in your data.' } : { ok: true, why: 'Every fact is in your data.' },
      long ? { ok: false, why: `${words} words. Your limit is 40.` } : { ok: true, why: `${words} words.` },
      missing ? { ok: false, why: 'The size is missing.' } : { ok: true, why: 'Both are there.' },
    ],
    unsure: [5, 14, 25, 33, 42].includes(i),
  }
})

export const examples: Example[] = [
  { id: 'invoices', tab: 'Supplier invoices', one: 'invoice', many: 'invoices', rules: ['The total matches the order', 'The supplier is on your list', 'The tax code is right'], pieces: invoices },
  { id: 'support', tab: 'Support replies', one: 'reply', many: 'replies', rules: ['It answers what they asked', 'It follows your policy', 'It sounds like your team'], pieces: support },
  { id: 'leads', tab: 'New leads', one: 'lead', many: 'leads', rules: ['It has over 50 people', 'It’s in a country you serve', 'There’s a named person to call'], pieces: leads },
  { id: 'listings', tab: 'Product listings', one: 'listing', many: 'listings', rules: ['Every fact is in your data', 'It’s under 40 words', 'It gives size and material'], pieces: listings },
]
