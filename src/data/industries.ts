import type { Industry } from '@/types'

/** The examples are invented. `person` marks the steps that stay with the organization’s own people. */
export const industries: Industry[] = [
  {
    id: 'financial-services', name: 'Financial Services',
    headline: 'Clear the paperwork without loosening the controls',
    summary: 'Banks, lenders, insurers and advisers run on documents, checks and records. Most of that work follows rules, and all of it has to be explained later.',
    example: {
      name: 'A loan application',
      steps: [
        { label: 'Collect the documents' },
        { label: 'Check them against each other' },
        { label: 'Compare with credit policy' },
        { label: 'Decide on the loan', person: true },
        { label: 'Record the reason' },
      ],
    },
    pressures: [
      { problem: 'Applications wait days for documents to be read', result: 'A complete, checked file for every application' },
      { problem: 'Reconciliation eats the last week of the month', result: 'Accounts matched daily, exceptions explained' },
      { problem: 'Reviews depend on who is on shift', result: 'The same checks, recorded every time' },
    ],
    care: 'Decisions on credit, cover or advice stay with your qualified people. We prepare the file and the evidence.',
  },
  {
    id: 'public-sector', name: 'Government & Public Institutions',
    headline: 'Shorten the queue and keep every decision explainable',
    summary: 'Agencies, councils and public bodies apply detailed rules to large numbers of cases. The rules are written down, but few people know them well enough to move quickly.',
    example: {
      name: 'A permit application',
      steps: [
        { label: 'Take in the application' },
        { label: 'Check it against the rules' },
        { label: 'List what’s missing' },
        { label: 'Approve or refuse', person: true },
        { label: 'File the decision' },
      ],
    },
    pressures: [
      { problem: 'Applications wait weeks before anyone finds a missing form', result: 'Gaps found on the day an application arrives' },
      { problem: 'Guidance is spread across documents and long-serving staff', result: 'One place to ask, with the rule cited' },
      { problem: 'The same question gets different answers', result: 'Consistent answers that officers can check' },
    ],
    care: 'Decisions that affect someone’s rights stay with an accountable officer. Procurement, records and accessibility rules are part of the scope from the first conversation.',
  },
  {
    id: 'manufacturing', name: 'Manufacturing',
    headline: 'Connect the office to the shop floor',
    summary: 'Plants often have good machines and scattered information. Orders, drawings, certificates and maintenance notes live in different places.',
    example: {
      name: 'A machine fault',
      steps: [
        { label: 'Log the fault' },
        { label: 'Find similar repairs' },
        { label: 'Reserve the part' },
        { label: 'Approve and repair', person: true },
        { label: 'Update the history' },
      ],
    },
    pressures: [
      { problem: 'Purchase orders are retyped into the planning system', result: 'Orders entered and checked on arrival' },
      { problem: 'Quality certificates are chased by email', result: 'A complete document pack for each batch' },
      { problem: 'Managers wait for last week’s numbers', result: 'A daily view of output, scrap and delays' },
    ],
    care: 'We work with the information around production. Machine control and safety systems stay out of scope.',
  },
  {
    id: 'logistics', name: 'Logistics',
    headline: 'Know where it is, and who has already been told',
    summary: 'Carriers, brokers and warehouses juggle portals, emails and paper. The delays are often in the messages, not on the road.',
    example: {
      name: 'A delayed shipment',
      steps: [
        { label: 'Spot the delay' },
        { label: 'Work out the options' },
        { label: 'Choose the new plan', person: true },
        { label: 'Update the carrier' },
        { label: 'Tell the customer' },
      ],
    },
    pressures: [
      { problem: 'Tracking updates are copied between portals by hand', result: 'Every shipment updated in one place' },
      { problem: 'Proof of delivery holds up billing', result: 'Paperwork matched and invoices released' },
      { problem: 'Customers call to ask where their order is', result: 'Late shipments flagged before the call' },
    ],
    care: 'Carrier portals differ and change. We agree up front which ones are covered and what happens when one goes down.',
  },
  {
    id: 'healthcare', name: 'Healthcare',
    headline: 'Give clinical teams their admin hours back',
    summary: 'Clinics and care providers lose time to forms, referrals and scheduling. The work around care can move faster without touching clinical judgement.',
    example: {
      name: 'A referral',
      steps: [
        { label: 'Read the referral' },
        { label: 'Find what’s missing' },
        { label: 'Judge the urgency', person: true },
        { label: 'Prepare the booking' },
        { label: 'Confirm with the patient', person: true },
      ],
    },
    pressures: [
      { problem: 'Referrals arrive as scans and sit in a shared inbox', result: 'Referrals read, sorted and routed the same day' },
      { problem: 'Phones are busy with simple booking questions', result: 'Routine requests resolved, the rest handed to staff' },
      { problem: 'Claims come back for missing details', result: 'Claims checked for gaps before they go out' },
    ],
    care: 'We work on administration only. Diagnosis and treatment are never automated, and patient data needs an agreed setup before any work starts.',
  },
  {
    id: 'professional-services', name: 'Professional Services',
    headline: 'Protect the hours that clients pay for',
    summary: 'Law, accounting and consulting firms sell expertise, then spend it on research, first drafts and filing.',
    example: {
      name: 'A new client',
      steps: [
        { label: 'Collect the documents' },
        { label: 'Check for conflicts' },
        { label: 'Accept the client', person: true },
        { label: 'Set up the file' },
        { label: 'Draft the engagement letter' },
      ],
    },
    pressures: [
      { problem: 'Senior people do background research', result: 'A sourced brief, ready for review' },
      { problem: 'Client onboarding drags on for weeks', result: 'Documents collected, checked and filed' },
      { problem: 'Time and costs are written up late', result: 'Draft invoices ready at month end' },
    ],
    care: 'Client confidentiality comes first. We agree where data lives, and who can see it, before the first file moves.',
  },
  {
    id: 'retail-ecommerce', name: 'Retail & E‑commerce',
    headline: 'Keep listings, stock and replies up to date',
    summary: 'Online sellers handle thousands of small tasks across stores and marketplaces. Each one is easy. The volume is the problem.',
    example: {
      name: 'A refund request',
      steps: [
        { label: 'Understand the request' },
        { label: 'Check order and policy' },
        { label: 'Approve above the limit', person: true },
        { label: 'Prepare the refund' },
        { label: 'Correct the stock' },
      ],
    },
    pressures: [
      { problem: 'New products take weeks to list everywhere', result: 'Complete listings, checked and published' },
      { problem: 'Support queues triple in peak season', result: 'Requests resolved at the same rate all year' },
      { problem: 'Stock counts disagree between channels', result: 'One count, corrected through the day' },
    ],
    care: 'Refunds above a limit you set always go to a person.',
  },
  {
    id: 'education', name: 'Education',
    headline: 'Answer students quickly, and free staff for teaching',
    summary: 'Schools, colleges and training providers handle seasonal peaks of applications, questions and records with the same small team.',
    example: {
      name: 'An admissions question',
      steps: [
        { label: 'Understand the question' },
        { label: 'Find the policy' },
        { label: 'Draft a sourced answer' },
        { label: 'Settle unusual cases', person: true },
        { label: 'Record the answer' },
      ],
    },
    pressures: [
      { problem: 'Admissions queries pile up before deadlines', result: 'Questions resolved the same day, with sources' },
      { problem: 'Application files arrive incomplete', result: 'Files checked and missing items chased' },
      { problem: 'Reports are assembled by hand every term', result: 'Reports built from live records' },
    ],
    care: 'Admissions and grading decisions stay with staff. Records about minors need extra safeguards, agreed before we begin.',
  },
  {
    id: 'recruitment', name: 'Recruitment',
    headline: 'Spend the day with candidates, not with CVs',
    summary: 'Agencies and hiring teams read, sort, chase and schedule. The conversations that win placements get whatever time is left.',
    example: {
      name: 'A job application',
      steps: [
        { label: 'Read it against the criteria' },
        { label: 'Write down the evidence' },
        { label: 'Decide on the shortlist', person: true },
        { label: 'Draft a reply to everyone' },
        { label: 'Interview', person: true },
      ],
    },
    pressures: [
      { problem: 'Hundreds of applications for every role', result: 'A shortlist with a written reason for each name' },
      { problem: 'Good candidates go cold waiting for a reply', result: 'Every applicant answered within a day' },
      { problem: 'The database is full of old records', result: 'Profiles refreshed and duplicates merged' },
    ],
    care: 'People make hiring decisions. We leave protected characteristics out of the criteria and keep a reason for every recommendation.',
  },
]

export const industryById = (id: Industry['id']) => industries.find((industry) => industry.id === id)!
