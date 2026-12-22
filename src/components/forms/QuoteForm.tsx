'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { TrashIcon } from '@heroicons/react/24/outline'
import { categories, getProduct, products, units } from '@/data/products'
import { useQuoteList } from '@/lib/quote-list'
import { Honeypot, Input, Select, SendFailed, Sent, Textarea, value } from './fields'
import { useEnquiry } from './useEnquiry'

export default function QuoteForm() {
  const { lines, add, update, remove, clear } = useQuoteList()
  const { status, errors, last, send, reset } = useEnquiry()
  const [business, setBusiness] = useState(false)

  function pick(slug: string) {
    const p = getProduct(slug)
    if (p) add({ slug, option: p.variants[0]?.name ?? '', quantity: '1', unit: p.unit })
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const sent = await send({
      formType: 'Quote request',
      name: value(f, 'name'),
      phone: value(f, 'phone'),
      email: value(f, 'email'),
      message: value(f, 'message'),
      website: value(f, 'website'),
      details: {
        'Delivery location': value(f, 'location'),
        'For': business ? 'Business' : 'Personal use',
        Company: value(f, 'company'),
      },
      items: lines.map((l) => ({
        product: getProduct(l.slug)?.name ?? l.slug,
        option: l.option || 'Needs advice',
        quantity: `${l.quantity || '1'} ${l.unit}`,
      })),
    }, e.currentTarget)
    if (sent) clear()
  }

  if (status === 'sent')
    return (
      <Sent>
        <p className="font-display text-3xl font-bold">Quote request sent</p>
        <p className="mt-2">We will check your list and contact you with prices and delivery details.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/products" className="btn-leaf">Back to products</Link>
          <button type="button" onClick={reset} className="btn-line">Start another list</button>
        </div>
      </Sent>
    )

  return (
    <form onSubmit={submit} noValidate className="relative grid items-start gap-12 lg:grid-cols-[1.25fr_1fr]">
      <Honeypot />
      <section aria-labelledby="list-title">
        <h2 id="list-title" className="text-2xl sm:text-3xl">Your products</h2>
        <div className="mt-4">
          <label htmlFor="picker" className="label">Add a product</label>
          <select id="picker" name="items" value="" onChange={(e) => pick(e.target.value)} className="field" aria-invalid={errors.items && !lines.length ? true : undefined} aria-describedby="picker-error">
            <option value="">Choose from the catalogue</option>
            {categories.map((c) => (
              <optgroup key={c.id} label={c.name}>
                {products.filter((p) => p.category === c.id).map((p) => (
                  <option key={p.slug} value={p.slug} disabled={lines.some((l) => l.slug === p.slug)}>{p.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <p id="picker-error" className="mt-1.5 text-base font-medium text-red-700 empty:hidden">{!lines.length ? errors.items : ''}</p>
        </div>

        {lines.length === 0 ? (
          <p className="mt-6 rounded-xl bg-leaf-pale p-6">
            Your list is empty. Choose a product above, or <Link href="/products" className="link">browse the catalogue</Link> and add items as you go.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-line border-y border-line" aria-label="Quote list">
            {lines.map((l, i) => {
              const p = getProduct(l.slug)
              if (!p) return null
              const id = `line-${i}`
              return (
                <li key={`${l.slug}-${i}`} className="py-5">
                  <div className="flex items-center justify-between gap-3">
                    <Link href={`/products/${p.slug}`} className="font-display text-xl font-semibold text-forest hover:underline">{p.name}</Link>
                    <button type="button" onClick={() => remove(i)} className="grid h-11 w-11 flex-none place-items-center rounded-lg text-muted hover:bg-red-50 hover:text-red-700">
                      <span className="sr-only">Remove {p.name}</span>
                      <TrashIcon className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-[1.6fr_1fr_1fr]">
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor={`${id}-o`} className="text-base text-muted">Type</label>
                      <select id={`${id}-o`} value={l.option} onChange={(e) => update(i, { option: e.target.value })} className="field">
                        {p.variants.map((v) => <option key={v.name}>{v.name}</option>)}
                        <option value="">Not sure, please advise</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${id}-q`} className="text-base text-muted">Quantity</label>
                      <input id={`${id}-q`} type="number" min={1} step="any" inputMode="decimal" value={l.quantity} onChange={(e) => update(i, { quantity: e.target.value })} className="field" />
                    </div>
                    <div>
                      <label htmlFor={`${id}-u`} className="text-base text-muted">Unit</label>
                      <select id={`${id}-u`} value={l.unit} onChange={(e) => update(i, { unit: e.target.value })} className="field">
                        {units.map((u) => <option key={u}>{u}</option>)}
                      </select>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="details-title" className="rounded-2xl bg-leaf-pale p-6 sm:p-8">
        <h2 id="details-title" className="text-2xl sm:text-3xl">Your details</h2>
        <div className="mt-5 grid gap-5">
          <Input label="Name" name="name" autoComplete="name" error={errors.name} />
          <Input label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
          <Input label="Email" name="email" type="email" autoComplete="email" optional error={errors.email} />
          <Input label="Delivery town and state" name="location" autoComplete="address-level2" optional />
          <Select label="This is for" name="use" value={business ? 'business' : 'personal'} onChange={(e) => setBusiness(e.target.value === 'business')}>
            <option value="personal">My own farm or home</option>
            <option value="business">A business</option>
          </Select>
          {business && <Input label="Company name" name="company" autoComplete="organization" optional />}
          <Textarea label="Sizes, crop or anything else" name="message" optional />
          {status === 'failed' && last && <SendFailed enquiry={last} />}
          <button type="submit" disabled={status === 'sending'} className="btn-sun">
            {status === 'sending' ? 'Sending…' : 'Request quotation'}
          </button>
        </div>
      </section>
    </form>
  )
}
