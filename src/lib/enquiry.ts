export type EnquiryItem = { product: string; option?: string; quantity: string }

export const formTypes = ['Contact', 'Quote request', 'Consultation'] as const

export type Enquiry = {
  formType: (typeof formTypes)[number]
  name: string
  phone: string
  email?: string
  message?: string
  /** Extra labelled answers, e.g. { 'Preferred date': '2026-01-10' }. */
  details?: Record<string, string>
  items?: EnquiryItem[]
  /** Set when the hidden field was filled in, which people cannot see but bots can. */
  suspicious?: boolean
}

/** Used as maxLength on the inputs and enforced again on the server. */
export const limits = { text: 200, message: 5000, items: 200, details: 20 }

export type FieldErrors = Partial<Record<'name' | 'phone' | 'email' | 'message' | 'items', string>>

export function validateEnquiry(e: Enquiry): FieldErrors {
  const errors: FieldErrors = {}
  if (!e.name.trim()) errors.name = 'Enter your name.'
  if (e.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number with at least 10 digits.'
  if (e.email?.trim() && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(e.email.trim()))
    errors.email = 'Check the email address. It should look like name@example.com.'
  if (e.formType === 'Contact' && !e.message?.trim()) errors.message = 'Tell us what you need.'
  if (e.formType === 'Quote request' && !e.items?.length) errors.items = 'Add at least one product to your list.'
  return errors
}

/** Plain-text version, used in the email body and the mail-app fallback. */
export function enquiryText(e: Enquiry): string {
  return [
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    ...Object.entries(e.details ?? {}).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    e.items?.length &&
      `\nProducts:\n${e.items.map((i) => `- ${i.product}${i.option ? ` (${i.option})` : ''}: ${i.quantity}`).join('\n')}`,
    e.message && `\nMessage:\n${e.message}`,
  ].filter(Boolean).join('\n')
}
