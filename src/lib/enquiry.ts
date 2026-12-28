/**
 * The contact form's model, checks and delivery. The form itself only calls
 * validateEnquiry() and submitEnquiry(), so a backend can change without it.
 */
export interface Enquiry {
  name: string
  email: string
  company: string
  industry: string
  problem: string
  stage: string
  more: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>
/** `drafted` means the visitor's own mail app has the message, and it's up to them to press send. */
export type EnquiryResult = { status: 'sent' } | { status: 'drafted' } | { status: 'preview' } | { status: 'failed' }

export const emptyEnquiry: Enquiry = { name: '', email: '', company: '', industry: '', problem: '', stage: '', more: '' }

export const stageOptions = [
  { value: 'exploring', label: 'Exploring', text: 'We want to know what’s possible' },
  { value: 'outcome', label: 'One outcome', text: 'We have a problem to solve' },
  { value: 'platform', label: 'A platform', text: 'We’re planning something wider' },
  { value: 'unsure', label: 'Not sure yet', text: 'Help us work it out' },
]

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (!enquiry.name.trim()) errors.name = 'Enter your name.'
  if (!enquiry.email.trim()) errors.email = 'Enter your work email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email.trim())) errors.email = 'Enter a full email address, like name@company.com.'
  if (!enquiry.company.trim()) errors.company = 'Enter your organization’s name.'
  if (!enquiry.industry) errors.industry = 'Select an industry, or “Something else”.'
  if (enquiry.problem.trim().length < 15) errors.problem = enquiry.problem.trim() ? 'Add a little more detail, a sentence is enough.' : 'Tell us what you’d like to solve.'
  if (!enquiry.stage) errors.stage = 'Select one. “Not sure yet” is fine.'
  return errors
}

/** Any address that accepts a JSON POST. */
const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT
/** An inbox people can write to. On its own, the form opens the visitor's mail app with the message filled in. */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ''

/** How an enquiry reaches us, best first. With neither address set the form is a preview, and says so before anyone types. */
export const channel: 'form' | 'email' | 'preview' = endpoint ? 'form' : contactEmail ? 'email' : 'preview'

export const mailto = (subject: string, body: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

/** `text` is the same enquiry as plain lines, for the email. */
export async function submitEnquiry(enquiry: Enquiry, text: string): Promise<EnquiryResult> {
  if (channel === 'preview') return { status: 'preview' }
  if (channel === 'email') {
    window.location.href = mailto(`Inquiry from ${enquiry.company.trim()}`, text)
    return { status: 'drafted' }
  }
  try {
    const response = await fetch(endpoint!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(15000),
    })
    return { status: response.ok ? 'sent' : 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
