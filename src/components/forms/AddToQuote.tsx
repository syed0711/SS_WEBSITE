'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { units, type Product } from '@/data/products'
import { useQuoteList } from '@/lib/quote-list'
import { value } from './fields'
import { useReady } from './useEnquiry'

export default function AddToQuote({ product }: { product: Pick<Product, 'slug' | 'name' | 'unit'> & { options: string[] } }) {
  const { add, lines } = useQuoteList()
  const ready = useReady()
  const [note, setNote] = useState('')
  const listed = lines.filter((l) => l.slug === product.slug)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const line = { slug: product.slug, option: value(f, 'option'), quantity: value(f, 'quantity'), unit: value(f, 'unit') }
    const old = listed.find((l) => l.option === line.option)
    const label = line.option || product.name
    if (old && !line.quantity) return setNote(`${label} is already in your quote list.`)
    add(line)
    setNote(
      old && old.quantity
        ? `${label} changed from ${old.quantity} ${old.unit} to ${line.quantity} ${line.unit}.`
        : `${label} is in your quote list.`
    )
  }

  return (
    <form method="post" onSubmit={submit} className="rounded-xl bg-leaf-pale p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="option" className="label">Type</label>
          <select id="option" name="option" className="field">
            {product.options.map((o) => <option key={o}>{o}</option>)}
            <option value="">Not sure, please advise</option>
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className="label">Quantity</label>
          <input id="quantity" name="quantity" type="number" min={0.01} step="any" inputMode="decimal" aria-describedby="quantity-hint" className="field" />
        </div>
        <div>
          <label htmlFor="unit" className="label">Unit</label>
          <select id="unit" name="unit" defaultValue={product.unit} className="field">
            {units.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
      </div>
      <p id="quantity-hint" className="mt-2 text-base text-muted">Leave the quantity blank if you are not sure.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={!ready} className="btn-sun">Add to quote list</button>
        {listed.length > 0 && <Link href="/quote-cart" className="link py-2">View your quote list</Link>}
      </div>
      <p role="status" className="mt-3 font-medium text-leaf-dark empty:hidden">{note}</p>
    </form>
  )
}
