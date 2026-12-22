import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { enquiryText, validateEnquiry, type Enquiry } from '@/lib/enquiry'

const FORM_TYPES: Enquiry['formType'][] = ['Contact', 'Quote request', 'Consultation']

const line = (v: unknown, max = 200) =>
  (typeof v === 'string' || typeof v === 'number' ? String(v) : '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)

/** Keep only the fields we expect, as bounded strings. */
function parse(body: Record<string, unknown>): Enquiry | null {
  const formType = FORM_TYPES.find((t) => t === body.formType)
  if (!formType) return null
  const details = body.details && typeof body.details === 'object' ? Object.entries(body.details) : []
  const items = Array.isArray(body.items) ? body.items : []
  return {
    formType,
    name: line(body.name),
    phone: line(body.phone, 40),
    email: line(body.email),
    message: typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '',
    details: Object.fromEntries(details.slice(0, 12).map(([k, v]) => [line(k, 60), line(v)])),
    items: items
      .slice(0, 60)
      .map((i) => ({ product: line(i?.product), option: line(i?.option), quantity: line(i?.quantity, 40) }))
      .filter((i) => i.product),
    website: line(body.website),
  }
}

const reject = (error: string, status: number, fields?: object) =>
  NextResponse.json({ success: false, error, fields }, { status })

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const enquiry = body && typeof body === 'object' ? parse(body) : null
  if (!enquiry) return reject('The form could not be read.', 400)

  // Bots get a normal-looking answer and nothing is sent.
  if (enquiry.website) return NextResponse.json({ success: true })

  const fields = validateEnquiry(enquiry)
  if (Object.keys(fields).length) return reject('Some details are missing.', 400, fields)

  const { GMAIL_USER, GMAIL_APP_PASS, RECEIVER } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASS) {
    console.error('Enquiry not sent: GMAIL_USER or GMAIL_APP_PASS is not set.')
    return reject('Email is not available right now.', 503)
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASS },
    })
    await transporter.sendMail({
      from: { name: 'S & S Agencies website', address: GMAIL_USER },
      to: RECEIVER || GMAIL_USER,
      replyTo: enquiry.email ? { name: enquiry.name, address: enquiry.email } : undefined,
      subject: `${enquiry.formType} from ${enquiry.name}`,
      text: enquiryText(enquiry),
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email send error:', error)
    return reject('The message could not be sent.', 502)
  }
}
