import type { Product } from '@/types'

export const products: Product[] = [
  {
    id: 'intelligence', name: 'Foxraft Intelligence', icon: 'message',
    line: 'Ask your company a question. See where the answer came from.',
    summary: 'A private assistant that answers from your own documents and data, and shows the source beside every line.',
    features: [
      { title: 'Sources on every answer', text: 'Open the passage behind any sentence.' },
      { title: 'Respects permissions', text: 'People only see answers from files they can already open.' },
      { title: 'Says when it doesn’t know', text: 'No source means no answer.' },
    ],
    useCases: ['Policy questions from new staff', 'Finding clauses across contracts', 'Preparing for a client meeting'],
  },
  {
    id: 'automate', name: 'Foxraft Automate', icon: 'workflow',
    line: 'Build the process once, and decide where a person steps in.',
    summary: 'A workflow builder for jobs that mix software, AI and human decisions. Switch any step between automatic and approved.',
    features: [
      { title: 'A person at any step', text: 'Add an approval wherever the risk is.' },
      { title: 'Picks up where it stopped', text: 'A failed step retries without starting again.' },
      { title: 'A plain-language history', text: 'Read what happened and who decided.' },
    ],
    useCases: ['Supplier onboarding', 'Expense approvals', 'Order exceptions'],
  },
  {
    id: 'research', name: 'Foxraft Research', icon: 'search',
    line: 'From a question to a brief you can defend.',
    summary: 'Collects sources, compares what they say and drafts a brief. You choose which sources count.',
    features: [
      { title: 'You control the sources', text: 'Leave one out and the brief updates.' },
      { title: 'Shows disagreement', text: 'Conflicting claims sit side by side.' },
      { title: 'Keeps the trail', text: 'Every finding links back to its page.' },
    ],
    useCases: ['Market scans', 'Supplier due diligence', 'Policy and regulation reviews'],
  },
  {
    id: 'insights', name: 'Foxraft Insights', icon: 'chart',
    line: 'Fewer charts, with an explanation attached.',
    summary: 'Tracks a small set of agreed numbers and explains what moved each one, in a sentence you can forward.',
    features: [
      { title: 'One definition per number', text: 'Everyone reads the same figure.' },
      { title: 'Says what changed', text: 'A short note explains each move.' },
      { title: 'Early warnings', text: 'Alerts arrive while you can still act.' },
    ],
    useCases: ['Weekly trading reviews', 'Cash and margin tracking', 'Service level reporting'],
  },
  {
    id: 'connect', name: 'Foxraft Connect', icon: 'plug',
    line: 'Systems that already know what the others know.',
    summary: 'Keeps records in step across the systems you already use, and shows what moved between them.',
    features: [
      { title: 'Two-way updates', text: 'Change a record once and it’s right everywhere.' },
      { title: 'Rules for conflicts', text: 'Choose which system wins for each field.' },
      { title: 'A full log', text: 'Trace any value back to where it came from.' },
    ],
    useCases: ['Store orders into accounting', 'CRM and support in step', 'Replacing weekly exports'],
  },
]
