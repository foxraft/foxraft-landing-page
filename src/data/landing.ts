import type { IconName } from '@/components/ui/icon'
import type { Actor } from '@/types'

/* Everything on the homepage that looks like a name, a figure or a customer is made up, and is labelled there. */

export type SheetKind = 'invoice' | 'email' | 'form' | 'table' | 'contract' | 'card'

/** Work passing through the hero, and what it says once it's finished. */
export const sheets: { kind: SheetKind; title: string; value: string; lines: [string, string] }[] = [
  { kind: 'invoice', title: 'Invoice', value: '$4,180', lines: ['Order matched', 'Posted'] },
  { kind: 'email', title: 'Request', value: 'Resolved', lines: ['Address changed', 'Customer told'] },
  { kind: 'form', title: 'Referral', value: '14 fields', lines: ['All complete', 'Routed'] },
  { kind: 'table', title: 'Stock report', value: 'Up to date', lines: ['3 systems agree', 'Shared'] },
  { kind: 'contract', title: 'Contract', value: '31 fields', lines: ['Dates checked', 'Filed'] },
  { kind: 'card', title: 'New lead', value: 'Good fit', lines: ['Contact confirmed', 'Call booked'] },
  { kind: 'invoice', title: 'Invoice', value: '$612', lines: ['Order matched', 'Posted'] },
  { kind: 'table', title: 'Payroll', value: 'Balanced', lines: ['86 people', 'Approved'] },
  { kind: 'form', title: 'Claim', value: 'Complete', lines: ['22 fields read', 'Sent'] },
]

export interface Scenario {
  id: string
  problem: string
  /** Solution page that goes into the detail. */
  solution: string
  inputs: { name: string; kind: string; icon: IconName; /** Goes past a person. */ odd?: boolean; record: string[] }[]
  /** In order. Steps marked `odd` only happen to inputs that need judgement. */
  steps: { by: Actor; name: string; does: string; odd?: boolean }[]
  outcome: { title: string; fields: string[]; finished: string }
  measure: { label: string; before: string; after: string }
}

export const scenarios: Scenario[] = [
  {
    id: 'documents', problem: 'Documents are piling up', solution: 'document-processing',
    inputs: [
      { name: 'Supplier invoice', kind: 'PDF', icon: 'receipt', record: ['Halden Freight', '$612.00', 'PO 20418'] },
      { name: 'Delivery form', kind: 'Photo', icon: 'scan', odd: true, record: ['Northgate Steel', '18 pallets', 'PO 20397'] },
      { name: 'Service contract', kind: 'Word file', icon: 'briefcase', record: ['Vela Packaging', '24 months', 'Clause 9 noted'] },
    ],
    steps: [
      { by: 'automation', name: 'Collect', does: 'The file is picked up from the inbox and sorted by type.' },
      { by: 'ai', name: 'Read', does: 'AI finds the fields that matter, whatever the layout.' },
      { by: 'automation', name: 'Validate', does: 'Every value is checked against your orders and rules.' },
      { by: 'person', name: 'Settle', odd: true, does: 'The photo is blurred, so a person confirms the quantity.' },
      { by: 'product', name: 'File', does: 'The clean record is stored and your system is updated.' },
    ],
    outcome: { title: 'Structured record', fields: ['Company', 'Value', 'Reference'], finished: 'Processed' },
    measure: { label: 'Time per document', before: '11 min', after: '40 sec' },
  },
  {
    id: 'support', problem: 'Customer support is slow', solution: 'customer-support-automation',
    inputs: [
      { name: '“Where’s my order?”', kind: 'Email', icon: 'inbox', record: ['Priya, order 7741', 'Tracking sent', 'Solved'] },
      { name: '“It arrived broken”', kind: 'Chat', icon: 'message', odd: true, record: ['Marcus, order 7698', 'Replacement sent', 'Solved'] },
      { name: '“Can I change size?”', kind: 'Voicemail', icon: 'mic', record: ['Elena, order 7750', 'Size swapped', 'Solved'] },
    ],
    steps: [
      { by: 'ai', name: 'Understand', does: 'AI works out what the customer needs, in their own words.' },
      { by: 'product', name: 'Look up', does: 'The order, the policy and past messages come up together.' },
      { by: 'person', name: 'Judge', odd: true, does: 'Damaged goods go to a trained person, who picks the remedy.' },
      { by: 'automation', name: 'Act', does: 'The order itself is changed. It’s more than a polite reply.' },
      { by: 'ai', name: 'Reply', does: 'The customer hears what was done, in plain language.' },
    ],
    outcome: { title: 'Resolved request', fields: ['Customer', 'Action', 'Status'], finished: 'Resolved' },
    measure: { label: 'Time to an answer', before: '2 days', after: '4 min' },
  },
  {
    id: 'leads', problem: 'Leads are not converting', solution: 'intelligent-lead-generation',
    inputs: [
      { name: 'Trade show list', kind: 'Spreadsheet', icon: 'database', record: ['Brightwell Tools', 'Fit 91 of 100', 'Tue, 10:00'] },
      { name: 'Website enquiry', kind: 'Web form', icon: 'pointer', record: ['Tern Logistics', 'Fit 84 of 100', 'Wed, 14:30'] },
      { name: 'Old CRM contact', kind: 'CRM record', icon: 'contact', odd: true, record: ['Orchard Print', 'Fit 78 of 100', 'Thu, 09:15'] },
    ],
    steps: [
      { by: 'automation', name: 'Clean up', does: 'Duplicates are merged and missing details are filled in.' },
      { by: 'ai', name: 'Score', does: 'AI compares the company with your best customers and says why.' },
      { by: 'person', name: 'Reconnect', odd: true, does: 'This contact went quiet, so a person writes to them properly.' },
      { by: 'automation', name: 'Arrange', does: 'A time is offered, agreed and put in the calendar.' },
      { by: 'product', name: 'Hand over', does: 'Your sales team gets the lead with its full history.' },
    ],
    outcome: { title: 'Qualified lead', fields: ['Company', 'Fit', 'First call'], finished: 'Qualified' },
    measure: { label: 'Leads that become calls', before: '3 in 100', after: '14 in 100' },
  },
  {
    id: 'operations', problem: 'Business operations are repetitive', solution: 'workflow-automation',
    inputs: [
      { name: 'New starter', kind: 'HR form', icon: 'person', record: ['Joins Monday', '9 accounts ready', 'Nothing open'] },
      { name: 'Purchase request', kind: 'Chat', icon: 'bag', odd: true, record: ['Approved, $3,900', 'Order placed', 'Nothing open'] },
      { name: 'Address change', kind: 'Email', icon: 'inbox', record: ['Confirmed', '5 systems updated', 'Nothing open'] },
    ],
    steps: [
      { by: 'automation', name: 'Start', does: 'The work begins the moment the request arrives.' },
      { by: 'product', name: 'Gather', does: 'Everything the next step needs is pulled into one place.' },
      { by: 'person', name: 'Approve', odd: true, does: 'It’s over the limit, so the right person gets one clear question.' },
      { by: 'automation', name: 'Update', does: 'Every system is updated at once, and nobody retypes anything.' },
      { by: 'ai', name: 'Confirm', does: 'AI writes a short summary for everyone involved.' },
    ],
    outcome: { title: 'Completed workflow', fields: ['Decision', 'Done', 'Left over'], finished: 'Completed' },
    measure: { label: 'Hand-offs per request', before: '7', after: '1' },
  },
  {
    id: 'data', problem: 'Data is scattered across systems', solution: 'business-intelligence',
    inputs: [
      { name: 'Store sales', kind: 'Online store', icon: 'store', record: ['$84,200', 'Up 6%', 'Repeat orders'] },
      { name: 'Ledger export', kind: 'Accounting', icon: 'landmark', odd: true, record: ['$79,900', 'Up 4%', 'Refunds timed late'] },
      { name: 'Stock counts', kind: 'Spreadsheet', icon: 'package', record: ['12,480 units', 'Down 3%', 'Faster sell-through'] },
    ],
    steps: [
      { by: 'automation', name: 'Connect', does: 'Figures are pulled from each system, every night.' },
      { by: 'automation', name: 'Reconcile', does: 'Totals are compared, and gaps are marked.' },
      { by: 'person', name: 'Explain', odd: true, does: 'The ledger disagrees with the store. An analyst finds out why.' },
      { by: 'product', name: 'Publish', does: 'One agreed number goes on the dashboard.' },
      { by: 'ai', name: 'Summarise', does: 'AI drafts a sentence on what moved and why.' },
    ],
    outcome: { title: 'Agreed figure', fields: ['This week', 'Change', 'Reason'], finished: 'Agreed' },
    measure: { label: 'Time to a weekly report', before: '6 hours', after: '10 min' },
  },
]

export type OutcomeShape = 'loop' | 'page' | 'bars' | 'bridge'

export const outcomes: { shape: OutcomeShape; name: string; line: string; points: string[]; href: string; link: string }[] = [
  { shape: 'loop', name: 'Business automation', line: 'The same task, a hundred times over, becomes one that runs itself.', points: ['Eliminate repetitive processes', 'Simplify operations', 'Reduce manual effort'], href: '/solutions/?category=operations,finance', link: 'See automation solutions' },
  { shape: 'page', name: 'Intelligent operations', line: 'The facts buried in your documents and processes, found and put to work.', points: ['AI-powered workflows', 'Document intelligence', 'Business process intelligence'], href: '/solutions/?category=data-insight,operations', link: 'See intelligence solutions' },
  { shape: 'bars', name: 'Growth acceleration', line: 'More of the right conversations, and nobody forgotten along the way.', points: ['Lead generation', 'Sales intelligence', 'Customer engagement'], href: '/solutions/?category=sales-marketing,customer-operations', link: 'See growth solutions' },
  { shape: 'bridge', name: 'Custom execution', line: 'When nothing on the shelf fits, we build the piece that joins it all up.', points: ['Custom-built solutions', 'Complex integrations', 'Specialized business requirements'], href: '/contact', link: 'Describe your challenge' },
]

/** Jobs a customer might hand over. Fictional examples. */
export const handovers = ['Close the month', 'Answer the support inbox', 'Onboard new suppliers', 'Chase late payments', 'Build the weekly report']

export const transformations = [
  {
    id: 'documents', name: 'Document processing', solution: 'document-processing',
    result: '85% less manual effort',
    before: 'Manual processing. Every page is opened, read and typed in by someone.',
    after: 'Automated extraction and validation. People see only the pages that need them.',
    unit: { before: '100 of 100 pages handled by hand', after: '15 of 100 pages handled by hand' },
  },
  {
    id: 'support', name: 'Customer operations', solution: 'customer-support-automation',
    result: '4x faster execution',
    before: 'Slow response and fragmented workflows. Each request bounces between teams.',
    after: 'Intelligent support and automation. Each request takes one straight path to an answer.',
    unit: { before: '8 hours from request to answer', after: '2 hours from request to answer' },
  },
  {
    id: 'insight', name: 'Business intelligence', solution: 'business-intelligence',
    result: 'Hours of reporting, now minutes',
    before: 'Scattered information and manual reporting. Every team has its own version.',
    after: 'Unified business intelligence. One agreed picture, ready when you open it.',
    unit: { before: '6 hours to build one report', after: '10 minutes to build one report' },
  },
] as const

export type TransformationId = (typeof transformations)[number]['id']

export const stages = [
  { number: '01', name: 'Define', line: 'Understand the challenge and establish the desired outcome.', text: 'We untangle what’s really going on, then write down what “done” means in one sentence you can check.' },
  { number: '02', name: 'Execute', line: 'Bring together the right products, technology, automation and expertise.', text: 'We choose the mix, connect it to what you already use and run the work. You don’t manage any of it.' },
  { number: '03', name: 'Deliver', line: 'Deliver the outcome and measure its impact.', text: 'Finished work arrives, and each piece is checked against the sentence we agreed at the start.' },
]
