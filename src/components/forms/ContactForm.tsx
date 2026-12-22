'use client'

import type { FormEvent } from 'react'
import { Honeypot, Input, SendFailed, Sent, Textarea, value } from './fields'
import { useEnquiry } from './useEnquiry'

export default function ContactForm() {
  const { status, errors, last, send, reset } = useEnquiry()

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    send({
      formType: 'Contact',
      name: value(f, 'name'),
      phone: value(f, 'phone'),
      email: value(f, 'email'),
      message: value(f, 'message'),
      website: value(f, 'website'),
    }, e.currentTarget)
  }

  if (status === 'sent')
    return (
      <Sent>
        <p className="font-display text-2xl font-bold">Message sent</p>
        <p className="mt-1">Thank you. We will call or email you soon.</p>
        <button type="button" onClick={reset} className="link mt-3">Send another message</button>
      </Sent>
    )

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-5">
      <Honeypot />
      <Input label="Name" name="name" autoComplete="name" error={errors.name} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
        <Input label="Email" name="email" type="email" autoComplete="email" optional error={errors.email} />
      </div>
      <Textarea label="How can we help?" name="message" rows={5} error={errors.message} />
      {status === 'failed' && last && <SendFailed enquiry={last} />}
      <button type="submit" disabled={status === 'sending'} className="btn-leaf justify-self-start">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
