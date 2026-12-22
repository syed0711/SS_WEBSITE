import { enquiryText, formTypes, limits, type Enquiry } from './enquiry'

/** Shorten over-long text, and say so, so nothing disappears unnoticed. */
function clip(v: unknown, max: number) {
  const s = typeof v === 'string' || typeof v === 'number' ? String(v).trim() : ''
  return s.length > max ? `${s.slice(0, max)} [cut, ${s.length - max} more characters]` : s
}
const line = (v: unknown) => clip(typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ') : v, limits.text)

/** Turns untrusted JSON into an enquiry, keeping only known fields. Null if it is not one. */
export function parseEnquiry(body: unknown): Enquiry | null {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  const formType = formTypes.find((t) => t === b.formType)
  if (!formType) return null
  const details = b.details && typeof b.details === 'object' ? Object.entries(b.details) : []
  const all = Array.isArray(b.items) ? b.items : []
  const items = all
    .slice(0, limits.items)
    .map((i) => ({ product: line(i?.product), option: line(i?.option), quantity: line(i?.quantity) }))
    .filter((i) => i.product)
  if (all.length > limits.items)
    items.push({ product: 'List cut', option: '', quantity: `${all.length - limits.items} more items not shown` })
  return {
    formType,
    name: line(b.name),
    phone: line(b.phone),
    email: line(b.email),
    message: clip(b.message, limits.message),
    details: Object.fromEntries(details.slice(0, limits.details).map(([k, v]) => [line(k), line(v)])),
    items,
    suspicious: b.suspicious === true,
  }
}

export function buildMail(e: Enquiry, env: { user: string; receiver?: string }) {
  return {
    from: { name: 'S & S Agencies website', address: env.user },
    to: env.receiver || env.user,
    replyTo: e.email ? { name: e.name, address: e.email } : undefined,
    // Possible spam is marked, never dropped: browser autofill can trip the hidden field.
    subject: `${e.suspicious ? '[Possible spam] ' : ''}${e.formType} from ${e.name}`,
    text: enquiryText(e),
  }
}
