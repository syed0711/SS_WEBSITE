import { PHONE } from './site'

type Contact = { name?: unknown; phone?: unknown; email?: unknown }

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export const isEmail = (value: unknown) => /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(text(value))

/** What is wrong with the contact details, by field. Used by the forms and by the server. */
export function contactErrors({ name, phone, email }: Contact) {
  const errors: Record<string, string> = {}
  if (!text(name)) errors.name = 'Please enter your name.'
  const digits = text(phone).replace(/\D/g, '').length
  if (!digits) errors.phone = 'Please enter your phone number.'
  else if (digits < 10 || digits > 15) errors.phone = 'Please enter the full phone number, with the area code for a landline.'
  if (text(email) && !isEmail(email)) errors.email = 'Please check the email address, or leave it empty.'
  return errors
}

export const SEND_FAILED = `We could not send your request. Please try again, or call or WhatsApp us on ${PHONE}.`

/** Sends a form to the business. Resolves to false when it could not be sent. */
export async function sendEnquiry(body: Record<string, unknown>) {
  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return (await res.json()).success === true
  } catch {
    return false
  }
}
