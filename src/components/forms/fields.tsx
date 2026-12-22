import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { enquiryText, type Enquiry } from '@/lib/enquiry'
import { site } from '@/lib/site'

type Base = { label: string; name: string; error?: string; optional?: boolean }

function Wrap({ label, name, error, optional, children }: Base & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1.5 text-base font-medium text-red-700">{error}</p>}
    </div>
  )
}

const aria = (name: string, error?: string) => ({
  id: name,
  name,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${name}-error` : undefined,
})

export function Input({ label, name, error, optional, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return <Wrap {...{ label, name, error, optional }}><input className="field" {...aria(name, error)} {...rest} /></Wrap>
}

export function Textarea({ label, name, error, optional, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Wrap {...{ label, name, error, optional }}><textarea rows={4} className="field" {...aria(name, error)} {...rest} /></Wrap>
}

export function Select({ label, name, error, optional, children, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  return <Wrap {...{ label, name, error, optional }}><select className="field" {...aria(name, error)} {...rest}>{children}</select></Wrap>
}

/** Off-screen field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  )
}

export function Sent({ children }: { children: ReactNode }) {
  return <div role="status" className="rounded-xl bg-leaf-pale p-6 text-forest">{children}</div>
}

/** Never leave the customer stuck: offer the phone and a ready-written email. */
export function SendFailed({ enquiry }: { enquiry: Enquiry }) {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`${enquiry.formType} from ${enquiry.name}`)}&body=${encodeURIComponent(enquiryText(enquiry))}`
  return (
    <div role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 p-5">
      <p className="font-semibold text-red-800">We could not send this from the website.</p>
      <p className="mt-1">
        Nothing you typed is lost. <a className="link" href={mail}>Send it from your email app</a> instead, or call{' '}
        <a className="link whitespace-nowrap" href={site.phoneHref}>{site.phone}</a>.
      </p>
    </div>
  )
}

export const value = (form: FormData, name: string) => String(form.get(name) ?? '').trim()
