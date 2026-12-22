'use client'

import { useState } from 'react'
import { validateEnquiry, type Enquiry, type FieldErrors } from '@/lib/enquiry'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

export function useEnquiry() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [last, setLast] = useState<Enquiry | null>(null)

  /** Resolves to true once the enquiry has been emailed. */
  async function send(enquiry: Enquiry, form: HTMLFormElement) {
    const found = validateEnquiry(enquiry)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return false
    }
    setStatus('sending')
    setLast(enquiry)
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      })
      const result = await res.json()
      if (!result.success) throw new Error(result.error)
      setStatus('sent')
      return true
    } catch {
      setStatus('failed')
      return false
    }
  }

  return { status, errors, last, send, reset: () => setStatus('idle') }
}
