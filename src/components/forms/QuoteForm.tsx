'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { TrashIcon } from '@heroicons/react/24/outline'
import { categories, getProduct, products, units, type Product } from '@/data/products'
import type { Enquiry } from '@/lib/enquiry'
import { useQuoteList, type QuoteLine } from '@/lib/quote-list'
import { common, Honeypot, Input, NoScript, Select, SendFailed, Sent, Textarea, value } from './fields'
import { useEnquiry } from './useEnquiry'

/** Lists are kept on the customer's phone, so they can name products or types we have since changed. */
function tidy(lines: QuoteLine[]) {
  const seen = new Set<string>()
  return lines
    .filter((l) => getProduct(l.slug))
    .map((l) => (!l.option || getProduct(l.slug)!.variants.some((v) => v.name === l.option) ? l : { ...l, option: '' }))
    .filter((l) => !seen.has(l.slug + l.option) && seen.add(l.slug + l.option))
}

const badQuantity = (q: string) => q.trim() !== '' && !(Number(q) > 0)

export default function QuoteForm() {
  const { lines: stored, add, update, remove, removeSent, replace } = useQuoteList()
  const { status, errors, send, reset, ready } = useEnquiry()
  const [business, setBusiness] = useState(false)
  const [picked, setPicked] = useState('')
  const [checked, setChecked] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)

  const lines = tidy(stored)
  const needsTidy = JSON.stringify(lines) !== JSON.stringify(stored)
  useEffect(() => {
    if (needsTidy) replace(tidy(stored))
  }, [needsTidy, replace, stored])

  const used = (slug: string, option: string) => lines.some((l) => l.slug === slug && l.option === option)
  const freeType = (p: Product) => p.variants.find((v) => !used(p.slug, v.name))?.name

  function addPicked() {
    const p = getProduct(picked)
    const option = p && freeType(p)
    if (!p || option === undefined) return
    add({ slug: p.slug, option, quantity: '', unit: p.unit })
    setPicked('')
  }

  function read(form: HTMLFormElement): Enquiry {
    const f = new FormData(form)
    return {
      formType: 'Quote request',
      ...common(f),
      details: {
        'Delivery location': value(f, 'location'),
        For: business ? 'Business' : 'Personal use',
        Company: value(f, 'company'),
        'Company email': value(f, 'companyEmail'),
      },
      items: lines.map((l) => ({
        product: getProduct(l.slug)!.name,
        option: l.option || 'Needs advice',
        quantity: l.quantity.trim() ? `${l.quantity} ${l.unit}` : 'quantity not given',
      })),
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setChecked(true)
    const bad = lines.findIndex((l) => badQuantity(l.quantity))
    if (bad >= 0) return document.getElementById(`line-${bad}-q`)?.focus()
    const sent = lines
    if (await send(read(e.currentTarget), e.currentTarget)) {
      removeSent(sent)
      setChecked(false)
    }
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
    <form method="post" onSubmit={submit} noValidate className="relative">
      <fieldset disabled={status === 'sending'} className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr]">
        <section aria-labelledby="list-title">
          <h2 id="list-title" ref={title} tabIndex={-1} className="text-2xl sm:text-3xl">Your products</h2>
          <div className="mt-4">
            <label htmlFor="picker" className="label">Add a product</label>
            <div className="mt-1.5 flex gap-3">
              <select id="picker" name="items" value={picked} onChange={(e) => setPicked(e.target.value)} className="field !mt-0" aria-invalid={errors.items && !lines.length ? true : undefined} aria-describedby="picker-error">
                <option value="">Choose from the catalogue</option>
                {categories.map((c) => (
                  <optgroup key={c.id} label={c.name}>
                    {products.filter((p) => p.category === c.id).map((p) => (
                      <option key={p.slug} value={p.slug} disabled={!freeType(p)}>{p.name}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <button type="button" onClick={addPicked} disabled={!ready || !picked} className="btn-leaf flex-none">Add</button>
            </div>
            <p id="picker-error" className="mt-1.5 text-base font-medium text-red-700 empty:hidden">{!lines.length ? errors.items : ''}</p>
          </div>

          {lines.length === 0 ? (
            <p className="mt-6 rounded-xl bg-leaf-pale p-6">
              Your list is empty. Choose a product above, or <Link href="/products" className="link">browse the catalogue</Link> and add items as you go.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line" aria-label="Quote list">
              {lines.map((l, i) => {
                const p = getProduct(l.slug)!
                const id = `line-${i}`
                const bad = checked && badQuantity(l.quantity)
                return (
                  <li key={`${i}-${l.slug}`} className="py-5">
                    <div className="flex items-center justify-between gap-3">
                      <Link href={`/products/${p.slug}`} className="font-display text-xl font-semibold text-forest hover:underline">{p.name}</Link>
                      <button type="button" onClick={() => { remove(i); title.current?.focus() }} className="grid h-11 w-11 flex-none place-items-center rounded-lg text-muted hover:bg-red-50 hover:text-red-700">
                        <span className="sr-only">Remove {p.name}{l.option && `, ${l.option}`}</span>
                        <TrashIcon className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-[1.6fr_1fr_1fr]">
                      <div className="col-span-2 sm:col-span-1">
                        <label htmlFor={`${id}-o`} className="text-base text-muted">Type</label>
                        <select id={`${id}-o`} value={l.option} onChange={(e) => update(i, { option: e.target.value })} className="field">
                          {[...p.variants.map((v) => v.name), ''].map((o) => (
                            <option key={o} value={o} disabled={o !== l.option && used(p.slug, o)}>{o || 'Not sure, please advise'}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor={`${id}-q`} className="text-base text-muted">Quantity</label>
                        <input id={`${id}-q`} type="number" min={0.01} step="any" inputMode="decimal" placeholder="Not sure" value={l.quantity} onChange={(e) => update(i, { quantity: e.target.value })} aria-invalid={bad || undefined} aria-describedby={bad ? `${id}-e` : undefined} className="field" />
                      </div>
                      <div>
                        <label htmlFor={`${id}-u`} className="text-base text-muted">Unit</label>
                        <select id={`${id}-u`} value={l.unit} onChange={(e) => update(i, { unit: e.target.value })} className="field">
                          {units.map((u) => <option key={u}>{u}</option>)}
                        </select>
                      </div>
                    </div>
                    {bad && <p id={`${id}-e`} className="mt-1.5 text-base font-medium text-red-700">Enter a quantity above zero, or leave it blank.</p>}
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section aria-labelledby="details-title" className="rounded-2xl bg-leaf-pale p-6 sm:p-8">
          <h2 id="details-title" className="text-2xl sm:text-3xl">Your details</h2>
          <div className="mt-5 grid gap-5">
            <Honeypot />
            <Input label="Name" name="name" autoComplete="name" error={errors.name} />
            <Input label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
            <Input label="Email" name="email" type="email" autoComplete="email" optional error={errors.email} />
            <Input label="Delivery town and state" name="location" autoComplete="address-level2" optional />
            <Select label="This is for" name="use" value={business ? 'business' : 'personal'} onChange={(e) => setBusiness(e.target.value === 'business')}>
              <option value="personal">My own farm or home</option>
              <option value="business">A business</option>
            </Select>
            {business && (
              <>
                <Input label="Company name" name="company" autoComplete="organization" optional />
                <Input label="Company email" name="companyEmail" type="email" optional />
              </>
            )}
            <Textarea label="Sizes, crop or anything else" name="message" optional />
            {status === 'failed' && <SendFailed read={read} />}
            <NoScript />
            <button type="submit" disabled={!ready} className="btn-sun">
              {status === 'sending' ? 'Sending…' : 'Request quotation'}
            </button>
          </div>
        </section>
      </fieldset>
    </form>
  )
}
