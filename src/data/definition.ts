/** Building blocks for the "definition of done" exercise on How we work. */
export interface DoneExample {
  id: string
  label: string
  unit: string
  checks: { id: string; label: string; clause: string }[]
}

export const doneExamples: DoneExample[] = [
  { id: 'invoice', label: 'An invoice', unit: 'invoice', checks: [
    { id: 'matched', label: 'Matches its purchase order', clause: 'matches its purchase order' },
    { id: 'approved', label: 'Approved by the right person', clause: 'has been approved by the right person' },
    { id: 'posted', label: 'Posted to the ledger', clause: 'is posted to your ledger' },
    { id: 'trail', label: 'Has a record of every step', clause: 'carries a record of every step' },
  ] },
  { id: 'request', label: 'A support request', unit: 'support request', checks: [
    { id: 'answered', label: 'Customer has an answer', clause: 'ends with an answer for the customer' },
    { id: 'acted', label: 'The change was made', clause: 'includes the change they asked for' },
    { id: 'quiet', label: 'Not reopened for 7 days', clause: 'isn’t reopened for seven days' },
    { id: 'tone', label: 'Passes a tone check', clause: 'passes your tone check' },
  ] },
  { id: 'lead', label: 'A sales lead', unit: 'sales lead', checks: [
    { id: 'fit', label: 'Company fits your criteria', clause: 'comes from a company that fits your criteria' },
    { id: 'contact', label: 'Contact is confirmed', clause: 'has a confirmed contact' },
    { id: 'agreed', label: 'They agreed to talk', clause: 'has agreed to talk' },
    { id: 'new', label: 'New to your CRM', clause: 'is new to your CRM' },
  ] },
]
