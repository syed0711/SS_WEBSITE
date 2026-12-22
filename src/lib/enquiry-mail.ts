const formTypes = ['Contact Us', 'Quote Request', 'Book Consultation']
const limits = { text: 300, message: 5000, items: 200 }

/** Extra answers each form may send, with the label used in the email. */
const labels = {
  useType: 'Purpose',
  companyName: 'Company',
  companyEmail: 'Company email',
  service: 'Service',
  date: 'Preferred date',
  time: 'Preferred time',
  mode: 'Mode',
}

/** Shorten over-long text, and say so, so nothing disappears unnoticed. */
function clip(v: unknown, max: number) {
  const s = typeof v === 'string' || typeof v === 'number' ? String(v).trim() : ''
  return s.length > max ? `${s.slice(0, max)} [cut, ${s.length - max} more characters]` : s
}
const line = (v: unknown) => clip(typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ') : v, limits.text)

/** Turns an untrusted form post into an email. Null if it is not a usable enquiry. */
export function buildMail(body: unknown, env: { user: string; receiver?: string }) {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  const formType = formTypes.find((t) => t === b.formType)
  const name = line(b.name)
  const email = line(b.email)
  const phone = line(b.phone)
  if (!formType || !name || !(email || phone)) return null

  const cart = Array.isArray(b.cartItems) ? b.cartItems : []
  const items = cart
    .slice(0, limits.items)
    .filter((i) => line(i?.name))
    .map((i) => `- ${line(i.name)}${line(i.specs) ? ` (${line(i.specs)})` : ''}: Qty ${line(i.quantity) || 'not given'}`)
  if (cart.length > limits.items) items.push(`[cut, ${cart.length - limits.items} more items]`)
  const message = clip(b.message, limits.message)

  return {
    from: { name: 'S & S Agencies website', address: env.user },
    to: env.receiver || env.user,
    replyTo: /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? { name, address: email } : undefined,
    subject: `New ${formType} Submission from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email || 'N/A'}`,
      `Phone: ${phone || 'N/A'}`,
      ...Object.entries(labels).map(([key, label]) => line(b[key]) && `${label}: ${line(b[key])}`),
      items.length > 0 && `\nProducts:\n${items.join('\n')}`,
      message && `\nMessage:\n${message}`,
    ].filter(Boolean).join('\n'),
  }
}
