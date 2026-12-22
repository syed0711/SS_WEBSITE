const escapeHtml = (value: unknown) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  )

const LABELS: Record<string, string> = {
  phone: 'Phone',
  useType: 'Purpose',
  companyName: 'Company Name',
  companyEmail: 'Company Email',
  service: 'Service',
  date: 'Preferred Date',
  time: 'Preferred Time',
  mode: 'Mode',
}

const cell = 'style="border:1px solid #ccc;padding:6px 10px;text-align:left"'

function itemsTable(items: Record<string, unknown>[]) {
  const rows = items
    .map(
      (item, i) =>
        `<tr>${[i + 1, item?.name ?? '', item?.specs || '-', item?.quantity ?? '']
          .map((v) => `<td ${cell}>${escapeHtml(v)}</td>`)
          .join('')}</tr>`,
    )
    .join('')
  const head = ['No.', 'Product', 'Specs', 'Quantity'].map((h) => `<th ${cell}>${h}</th>`).join('')
  return `<h3>Requested Products (${items.length})</h3><table style="border-collapse:collapse"><tr>${head}</tr>${rows}</table>`
}

/** HTML of the email sent for a contact, consultation or quote form. */
export function enquiryEmail(body: Record<string, unknown>) {
  const { name, email, message, formType, cartItems, ...rest } = body
  const line = (label: string, value: unknown) =>
    `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value || 'N/A')}</p>`

  return [
    `<h2>New ${escapeHtml(formType || 'Form')} Submission</h2>`,
    line('Name', name),
    line('Email', email),
    ...Object.entries(rest)
      .filter(([, value]) => value !== '' && value != null)
      .map(([key, value]) => line(LABELS[key] ?? key, typeof value === 'object' ? JSON.stringify(value) : value)),
    line('Message', message),
    Array.isArray(cartItems) && cartItems.length ? itemsTable(cartItems) : '',
  ].join('\n')
}
