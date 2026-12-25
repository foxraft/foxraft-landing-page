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
  model: string
  more: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>
export type EnquiryResult = { status: 'sent' } | { status: 'preview' } | { status: 'failed' }

export const emptyEnquiry: Enquiry = { name: '', email: '', company: '', industry: '', problem: '', model: '', more: '' }

export const modelOptions = [
  { value: 'product', label: 'Product', text: 'We’ll run it ourselves' },
  { value: 'service', label: 'Service', text: 'Do the work for us' },
  { value: 'results', label: 'Results as a Service', text: 'We’ll pay for the outcome' },
  { value: 'unsure', label: 'Not sure yet', text: 'Help us choose' },
]

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (!enquiry.name.trim()) errors.name = 'Enter your name.'
  if (!enquiry.email.trim()) errors.email = 'Enter your work email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email.trim())) errors.email = 'Enter a full email address, like name@company.com.'
  if (!enquiry.company.trim()) errors.company = 'Enter your company’s name.'
  if (!enquiry.industry) errors.industry = 'Choose an industry, or “Something else”.'
  if (enquiry.problem.trim().length < 15) errors.problem = enquiry.problem.trim() ? 'Add a little more detail, a sentence is enough.' : 'Tell us what you’d like to solve.'
  if (!enquiry.model) errors.model = 'Choose one. “Not sure yet” is fine.'
  return errors
}

/** Set NEXT_PUBLIC_ENQUIRY_ENDPOINT to any address that accepts a JSON POST. */
const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT

/**
 * Sends the enquiry. With no endpoint it runs as a preview: the form behaves
 * normally, and the result says plainly that nothing was sent.
 */
export async function submitEnquiry(enquiry: Enquiry): Promise<EnquiryResult> {
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 900))
    return { status: 'preview' }
  }
  try {
    const response = await fetch(endpoint, {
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
