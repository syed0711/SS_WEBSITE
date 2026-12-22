import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { validateEnquiry } from '@/lib/enquiry'
import { buildMail, parseEnquiry } from '@/lib/enquiry-mail'
import { overLimit } from '@/lib/rate-limit'

export const maxDuration = 30
const MAX_BYTES = 100_000

const reject = (error: string, status: number, fields?: object) =>
  NextResponse.json({ success: false, error, fields }, { status })

function fromOtherSite(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (!origin) return false
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  try {
    return new URL(origin).host !== host
  } catch {
    return true
  }
}

export async function POST(req: NextRequest) {
  if (fromOtherSite(req)) return reject('Not allowed.', 403)
  if (!req.headers.get('content-type')?.startsWith('application/json')) return reject('Send JSON.', 415)
  if (Number(req.headers.get('content-length') ?? 0) > MAX_BYTES) return reject('The message is too long.', 413)

  let body: unknown
  try {
    const raw = await req.text()
    if (raw.length > MAX_BYTES) return reject('The message is too long.', 413)
    body = JSON.parse(raw)
  } catch {
    return reject('The form could not be read.', 400)
  }
  const enquiry = parseEnquiry(body)
  if (!enquiry) return reject('The form could not be read.', 400)

  const fields = validateEnquiry(enquiry)
  if (Object.keys(fields).length) return reject('Some details are missing.', 400, fields)

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (overLimit(ip)) return reject('Too many messages. Please call us instead.', 429)

  const { GMAIL_USER, GMAIL_APP_PASS, RECEIVER } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASS) {
    console.error('Enquiry not sent: GMAIL_USER or GMAIL_APP_PASS is not set.')
    return reject('Email is not available right now.', 503)
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASS },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    })
    await transporter.sendMail(buildMail(enquiry, { user: GMAIL_USER, receiver: RECEIVER }))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email send error:', error)
    return reject('The message could not be sent.', 502)
  }
}
