'use client'

import type { Enquiry } from '@/lib/enquiry'
import { common, Honeypot, Input, NoScript, SendFailed, Sent, Textarea } from './fields'
import { useEnquiry } from './useEnquiry'

const read = (form: HTMLFormElement): Enquiry => ({ formType: 'Contact', ...common(new FormData(form)) })

export default function ContactForm() {
  const { status, errors, send, reset, ready } = useEnquiry()

  if (status === 'sent')
    return (
      <Sent>
        <p className="font-display text-2xl font-bold">Message sent</p>
        <p className="mt-1">Thank you. We will call or email you soon.</p>
        <button type="button" onClick={reset} className="link mt-3">Send another message</button>
      </Sent>
    )

  return (
    <form
      method="post"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        send(read(e.currentTarget), e.currentTarget)
      }}
      className="relative"
    >
      <fieldset disabled={status === 'sending'} className="grid gap-5">
        <Honeypot />
        <Input label="Name" name="name" autoComplete="name" error={errors.name} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
          <Input label="Email" name="email" type="email" autoComplete="email" optional error={errors.email} />
        </div>
        <Textarea label="How can we help?" name="message" rows={5} error={errors.message} />
        {status === 'failed' && <SendFailed read={read} />}
        <NoScript />
        <button type="submit" disabled={!ready} className="btn-leaf justify-self-start">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </fieldset>
    </form>
  )
}
