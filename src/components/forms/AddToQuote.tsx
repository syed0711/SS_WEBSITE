'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { units, type Product } from '@/data/products'
import { useQuoteList } from '@/lib/quote-list'
import { value } from './fields'

export default function AddToQuote({ product }: { product: Pick<Product, 'slug' | 'name' | 'unit'> & { options: string[] } }) {
  const { add, lines } = useQuoteList()
  const [added, setAdded] = useState(false)
  const listed = lines.some((l) => l.slug === product.slug)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    add({ slug: product.slug, option: value(f, 'option'), quantity: value(f, 'quantity') || '1', unit: value(f, 'unit') })
    setAdded(true)
  }

  return (
    <form onSubmit={submit} className="rounded-xl bg-leaf-pale p-5 sm:p-6">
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
          <input id="quantity" name="quantity" type="number" min={1} step="any" inputMode="decimal" defaultValue={1} className="field" />
        </div>
        <div>
          <label htmlFor="unit" className="label">Unit</label>
          <select id="unit" name="unit" defaultValue={product.unit} className="field">
            {units.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn-sun">Add to quote list</button>
        {listed && <Link href="/quote-cart" className="link py-2">View your quote list</Link>}
      </div>
      <p role="status" className="mt-3 font-medium text-leaf-dark empty:hidden">{added ? `${product.name} is in your quote list.` : ''}</p>
    </form>
  )
}
