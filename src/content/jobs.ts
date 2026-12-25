export const teams = ['Finance', 'Support', 'Sales', 'Operations', 'Product'] as const
export type Team = (typeof teams)[number]

export interface Job {
  id: string
  team: Team
  name: string
  /** What one finished piece is. */
  one: string
  /** It counts when. */
  counts: string[]
  /** It doesn't count when. */
  not: string[]
  /** What we'd need to start. */
  need: string[]
}

export const jobs: Job[] = [
  {
    id: 'invoices', team: 'Finance', name: 'Match supplier invoices',
    one: 'One invoice, matched to its order and ready to approve.',
    counts: ['The total matches the order', 'The supplier is on your list', 'The tax code is right'],
    not: ['It’s a duplicate', 'There’s no order behind it'],
    need: ['The inbox your invoices arrive in', 'A list of open orders'],
  },
  {
    id: 'expenses', team: 'Finance', name: 'Check expense claims',
    one: 'One claim, checked against your policy, with a clear yes or no.',
    counts: ['Every receipt can be read and matches its amount', 'A “no” names the exact rule it breaks'],
    not: ['It’s marked “unclear” with no reason'],
    need: ['Your expense policy', 'The claims and their receipts'],
  },
  {
    id: 'late', team: 'Finance', name: 'Chase late payments',
    one: 'One overdue invoice, followed up until it’s paid or a date is agreed.',
    counts: ['The customer has paid, or given a date in writing', 'Every message uses wording you approved'],
    not: ['The reminder went to the wrong person'],
    need: ['Your list of overdue invoices', 'Reminder wording you’re happy with'],
  },
  {
    id: 'bank', team: 'Finance', name: 'Match bank lines to your books',
    one: 'One bank line, tied to the right entry in your books.',
    counts: ['The amount and the date both match', 'Anything left over is listed with a likely reason'],
    not: ['Two entries fit and one was picked without asking'],
    need: ['A bank export', 'An export of your ledger'],
  },
  {
    id: 'support', team: 'Support', name: 'Answer support requests',
    one: 'One request, answered and closed.',
    counts: ['It answers what the customer asked', 'It follows your policy', 'It sounds like your team'],
    not: ['It’s only a “we got your message”', 'The customer has to write again about the same thing'],
    need: ['Some past replies', 'Your policies', 'Access to your help desk'],
  },
  {
    id: 'sort', team: 'Support', name: 'Sort incoming requests',
    one: 'One request, with the right topic, urgency and owner.',
    counts: ['Your team doesn’t have to move it again'],
    not: ['It’s left in “other”'],
    need: ['Your topics and who owns each one', 'A few hundred past requests'],
  },
  {
    id: 'help', team: 'Support', name: 'Write help articles',
    one: 'One article that answers a question customers keep asking.',
    counts: ['The steps work when your team follows them', 'It matches your style'],
    not: ['It repeats an article you already have'],
    need: ['Past requests', 'A login to your product'],
  },
  {
    id: 'leads', team: 'Sales', name: 'Qualify new leads',
    one: 'One lead, checked against your rules, with a reason either way.',
    counts: ['It has over 50 people', 'It’s in a country you serve', 'There’s a named person to call'],
    not: ['The email address is a guess'],
    need: ['Your rules for a good lead', 'A few good and bad examples'],
  },
  {
    id: 'accounts', team: 'Sales', name: 'Research target companies',
    one: 'One company brief a salesperson can use on a call.',
    counts: ['Every fact has a source and a date', 'It answers the questions you listed'],
    not: ['A fact has no source'],
    need: ['Your list of companies', 'The questions you want answered'],
  },
  {
    id: 'records', team: 'Sales', name: 'Clean up customer records',
    one: 'One record that’s complete, current and not a duplicate.',
    counts: ['Every required field is filled from a source', 'Duplicates are merged'],
    not: ['A gap was filled with a guess'],
    need: ['An export of your records', 'Your list of required fields'],
  },
  {
    id: 'proposals', team: 'Sales', name: 'Draft proposals',
    one: 'One draft, ready for a salesperson to finish.',
    counts: ['It uses only prices and wording you approved', 'It covers everything the customer asked for'],
    not: ['A section is missing'],
    need: ['Past proposals', 'Your price list', 'Notes from the call'],
  },
  {
    id: 'orders', team: 'Operations', name: 'Enter orders',
    one: 'One order, in your system exactly as the customer sent it.',
    counts: ['Items, quantities and address match the original', 'Anything unclear was asked, not guessed'],
    not: ['It’s been entered twice'],
    need: ['The place your orders arrive', 'Access to your order system'],
  },
  {
    id: 'contracts', team: 'Operations', name: 'Pull terms out of contracts',
    one: 'One contract, with its dates, amounts and terms in a table.',
    counts: ['Each term points to the clause it came from', 'A term that isn’t there is marked missing'],
    not: ['A term has no clause behind it'],
    need: ['The contracts', 'The terms you want pulled'],
  },
  {
    id: 'documents', team: 'Operations', name: 'Check incoming documents',
    one: 'One document, checked for anything missing or wrong.',
    counts: ['Every item on your checklist is confirmed or named as missing'],
    not: ['The answer is “looks fine” with no list'],
    need: ['Your checklist', 'A few good and bad examples'],
  },
  {
    id: 'reports', team: 'Operations', name: 'Write the weekly report',
    one: 'One report, with your numbers and what changed.',
    counts: ['Every number matches its source', 'Big changes are explained'],
    not: ['There’s a chart with no explanation'],
    need: ['Access to the numbers', 'A past report you liked'],
  },
  {
    id: 'listings', team: 'Product', name: 'Write product listings',
    one: 'One listing, ready to publish.',
    counts: ['Every fact is in your product data', 'It’s under 40 words', 'It gives the size and the material'],
    not: ['It makes a claim your data doesn’t support'],
    need: ['Your product data', 'Three listings you like'],
  },
  {
    id: 'tags', team: 'Product', name: 'Tag a product catalogue',
    one: 'One product, with the right category and details.',
    counts: ['Every tag comes from your list', 'A second check agrees'],
    not: ['A tag was made up'],
    need: ['Your catalogue', 'Your list of tags'],
  },
  {
    id: 'market', team: 'Product', name: 'Research a market',
    one: 'One question answered, with sources.',
    counts: ['Sources are named and dated', 'It says how sure the answer is'],
    not: ['It leans on one unnamed source'],
    need: ['Your questions', 'What you already know'],
  },
]

export const jobById = (id: string) => jobs.find((job) => job.id === id)!
