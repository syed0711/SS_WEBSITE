'use client'

import { useState, useSyncExternalStore } from 'react'
import { validateEnquiry, type Enquiry, type FieldErrors } from '@/lib/enquiry'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const noop = () => () => {}

/**
 * False until the page's code is running. Submit buttons stay disabled until
 * then, because an early tap would skip our handler and lose the enquiry.
 */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false)

export function useEnquiry() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const ready = useReady()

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
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
        signal: AbortSignal.timeout(35_000),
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

  function reset() {
    setStatus('idle')
    setErrors({})
  }

  return { status, errors, send, reset, ready }
}
