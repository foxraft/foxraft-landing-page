import type { DeliveryModel } from '@/types'

export const chain = [
  { name: 'The software', text: 'Something that can do the job' },
  { name: 'Setup', text: 'Connected to your systems and rules' },
  { name: 'Daily running', text: 'Someone keeps the work moving' },
  { name: 'Exceptions', text: 'Someone sorts out the odd cases' },
  { name: 'The result', text: 'Someone answers for the outcome' },
]

export const deliveryModels: DeliveryModel[] = [
  {
    id: 'product', name: 'Product', short: 'Product', carries: 1,
    summary: 'You buy a ready-made solution and use it yourself.',
    youBuy: 'Software', youPayFor: 'Access, usually per month',
    bestWhen: 'You have a team with time to run it.',
  },
  {
    id: 'service', name: 'Service', short: 'Service', carries: 4,
    summary: 'We use our expertise, tools and integrations to do the work for you.',
    youBuy: 'Work done', youPayFor: 'Our time and running costs',
    bestWhen: 'You know what needs doing and need the hands.',
  },
  {
    id: 'results', name: 'Results as a Service', short: 'Results', carries: 5,
    summary: 'We take responsibility for a measurable outcome, using whatever mix of technology and people it takes.',
    youBuy: 'An outcome', youPayFor: 'Each result that meets the agreed standard',
    bestWhen: 'You can say exactly what “done” looks like.',
  },
]

export const deliveryById = (id: DeliveryModel['id']) => deliveryModels.find((model) => model.id === id)!

export interface PayExample {
  id: string
  label: string
  unit: string
  units: string
  rate: number
  counts: string
  solution: string
  volume?: { min: number; max: number; step: number; start: number }
}

/** Illustrative prices. A real rate depends on volume, difficulty and the agreed standard. */
export const payExamples: PayExample[] = [
  { id: 'lead', label: 'Pay per qualified lead', unit: 'qualified lead', units: 'qualified leads', rate: 45, volume: { min: 10, max: 300, step: 10, start: 80 }, counts: 'The company fits your criteria, the contact is confirmed, and they’ve agreed to talk.', solution: 'intelligent-lead-generation' },
  { id: 'invoice', label: 'Pay per processed invoice', unit: 'processed invoice', units: 'processed invoices', rate: 1.5, volume: { min: 100, max: 10000, step: 100, start: 2000 }, counts: 'Read, matched to its order, approved under your rules and posted to your ledger.', solution: 'invoice-processing-automation' },
  { id: 'support', label: 'Pay per resolved request', unit: 'resolved request', units: 'resolved requests', rate: 2.25, volume: { min: 100, max: 8000, step: 100, start: 1500 }, counts: 'The customer has an answer and doesn’t come back about the same thing within seven days.', solution: 'customer-support-automation' },
  { id: 'workflow', label: 'Pay per completed workflow', unit: 'completed workflow', units: 'completed workflows', rate: 4, volume: { min: 50, max: 5000, step: 50, start: 600 }, counts: 'Every step has finished, the records agree and nothing is left waiting for someone.', solution: 'workflow-automation' },
  { id: 'intelligence', label: 'Monthly managed intelligence', unit: 'month', units: 'months', rate: 2400, counts: 'The agreed reports arrive on time, the figures reconcile and a person explains what changed.', solution: 'business-intelligence' },
]
