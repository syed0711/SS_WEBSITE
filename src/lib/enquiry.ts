export type EnquiryItem = { product: string; option?: string; quantity: string }

export type Enquiry = {
  formType: 'Contact' | 'Quote request' | 'Consultation'
  name: string
  phone: string
  email?: string
  message?: string
  /** Extra labelled answers, e.g. { 'Preferred date': '2026-01-10' }. */
  details?: Record<string, string>
  items?: EnquiryItem[]
  /** Hidden field. People leave it empty, bots tend to fill it. */
  website?: string
}

export type FieldErrors = Partial<Record<'name' | 'phone' | 'email' | 'message' | 'items', string>>

export function validateEnquiry(e: Enquiry): FieldErrors {
  const errors: FieldErrors = {}
  const digits = (e.phone ?? '').replace(/\D/g, '')
  if (!e.name?.trim()) errors.name = 'Enter your name.'
  if (digits.length < 10 || digits.length > 15) errors.phone = 'Enter a phone number with at least 10 digits.'
  if (e.email?.trim() && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e.email.trim()))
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
