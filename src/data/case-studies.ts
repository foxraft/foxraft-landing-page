import type { CaseStudy } from '@/types'

/** Fictional scenarios. The site labels them as fictional wherever they appear. */
export const caseStudies: CaseStudy[] = [
  {
    id: 'distributor', industry: 'logistics', solution: 'invoice-processing-automation',
    title: 'The distributor with 4,000 invoices a month',
    setting: 'A fictional parts distributor with three depots and two people in accounts payable.',
    before: 'Invoices were printed, stamped and typed in. Early-payment discounts expired before anyone reached them.',
    after: 'Invoices are read and matched on arrival. The same two people now handle only the mismatches and talk to suppliers.',
    measures: [
      { label: 'Time to post an invoice', before: '9 days', after: '1 day' },
      { label: 'Typed in by hand', before: '100%', after: '8%' },
      { label: 'Discounts missed', before: '6 in 10', after: '1 in 10' },
    ],
    paidFor: 'Each invoice posted to the ledger',
  },
  {
    id: 'homeware', industry: 'retail-ecommerce', solution: 'customer-support-automation',
    title: 'The homeware shop that dreaded November',
    setting: 'A fictional online retailer whose support requests triple before the holidays.',
    before: 'Temporary staff were hired each autumn and trained on last year’s policies. Replies took two days at the peak.',
    after: 'Order changes and returns are resolved straight away. The permanent team takes damaged goods and complaints.',
    measures: [
      { label: 'First reply at peak', before: '46 hours', after: '4 minutes' },
      { label: 'Closed without a person', before: '0%', after: '64%' },
      { label: 'Asked again within a week', before: '22%', after: '7%' },
    ],
    paidFor: 'Each request that stays resolved for seven days',
  },
  {
    id: 'staffing', industry: 'recruitment', solution: 'recruitment-intelligence',
    title: 'The staffing firm that couldn’t reply to everyone',
    setting: 'A fictional healthcare staffing agency filling 60 roles a month.',
    before: 'Recruiters skimmed CVs between calls. Most applicants never heard back, and good ones took other jobs.',
    after: 'Every application is read against the role. Recruiters start the day with a shortlist and a reason for each name.',
    measures: [
      { label: 'Time to a shortlist', before: '6 days', after: '1 day' },
      { label: 'Applicants who get a reply', before: '30%', after: '100%' },
      { label: 'CVs read in full', before: '1 in 5', after: 'All' },
    ],
    paidFor: 'Each shortlisted candidate who’s ready to talk',
  },
]
