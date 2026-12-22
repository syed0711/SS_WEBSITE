'use client'

import { useState, type FormEvent } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Honeypot, Input, Select, SendFailed, Sent, Textarea, value } from './fields'
import { useEnquiry } from './useEnquiry'

type Props = { services: string[]; service?: string; className?: string }

function today() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export default function ConsultationButton({ services, service, className = 'btn-sun' }: Props) {
  const [open, setOpen] = useState(false)
  const { status, errors, last, send, reset } = useEnquiry()

  function close() {
    setOpen(false)
    if (status === 'sent') reset()
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    send({
      formType: 'Consultation',
      name: value(f, 'name'),
      phone: value(f, 'phone'),
      email: value(f, 'email'),
      message: value(f, 'message'),
      website: value(f, 'website'),
      details: {
        Service: value(f, 'service'),
        'Preferred date': value(f, 'date'),
        'Preferred time': value(f, 'time'),
        'Meet by': value(f, 'mode'),
      },
    }, e.currentTarget)
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>Book a free consultation</button>
      <Dialog open={open} onClose={close} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-forest/60" />
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <DialogTitle className="text-3xl">Book a free consultation</DialogTitle>
                <button type="button" onClick={close} className="-mr-2 -mt-2 grid h-12 w-12 flex-none place-items-center text-forest">
                  <span className="sr-only">Close</span>
                  <XMarkIcon className="h-7 w-7" aria-hidden="true" />
                </button>
              </div>
              {status === 'sent' ? (
                <div className="mt-5">
                  <Sent>
                    <p className="font-display text-2xl font-bold">Request sent</p>
                    <p className="mt-1">We will call you to confirm the date and time.</p>
                  </Sent>
                  <button type="button" onClick={close} className="btn-leaf mt-5">Close</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="relative mt-5 grid gap-5 sm:grid-cols-2">
                  <Honeypot />
                  <Input label="Name" name="name" autoComplete="name" error={errors.name} />
                  <Input label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
                  <Input label="Email" name="email" type="email" autoComplete="email" optional error={errors.email} />
                  <Select label="Service" name="service" defaultValue={service ?? ''}>
                    <option value="">Not sure yet</option>
                    {services.map((s) => <option key={s}>{s}</option>)}
                  </Select>
                  <Input label="Preferred date" name="date" type="date" min={today()} optional />
                  <Select label="Preferred time" name="time">
                    <option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
                  </Select>
                  <div className="sm:col-span-2">
                    <Select label="How should we meet?" name="mode">
                      <option>Phone call</option><option>Zoom</option><option>In person</option>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Textarea label="About your project" name="message" rows={3} optional />
                  </div>
                  <div className="grid gap-4 sm:col-span-2">
                    {status === 'failed' && last && <SendFailed enquiry={last} />}
                    <button type="submit" disabled={status === 'sending'} className="btn-leaf justify-self-start">
                      {status === 'sending' ? 'Sending…' : 'Request consultation'}
                    </button>
                  </div>
                </form>
              )}
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}
