'use client'

import { Suspense, useState, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import type { Category } from '@/data/products'

type Item = { slug: string; category: string; text: string; card: ReactNode }
type Props = { categories: Category[]; items: Item[] }

const squash = (s: string) => s.replace(/[^a-z0-9%]/g, '')
/** "tomatoes" and "foggers" should find "tomato" and "fogger". */
const stem = (w: string) => (w.length > 4 ? w.replace(/(?<=[os])es$|s$/, '') : w)

function matches(item: Item, words: string[]) {
  // Squashed text lets "cocopeat" find "coco peat" and "zigzag" find "zig zag".
  return words.every((w) => item.text.includes(w) || squash(item.text).includes(squash(w) || w))
}

function List({ categories, items, category, search }: Props & { category: string; search: string }) {
  const [query, setQuery] = useState(search)

  const words = query.toLowerCase().split(/\s+/).filter(Boolean).map(stem)
  const shown = items.filter(
    (i) => (!category || i.category === category) && matches(i, words)
  )
  const groups = categories
    .map((c) => ({ ...c, items: shown.filter((i) => i.category === c.id) }))
    .filter((g) => g.items.length)

  // Next.js keeps useSearchParams in step with replaceState, so the URL holds the choice.
  function choose(id: string, q = query) {
    const params = new URLSearchParams()
    if (id) params.set('category', id)
    if (q.trim()) params.set('q', q.trim())
    window.history.replaceState(null, '', params.size ? `/products?${params}` : '/products')
  }

  return (
    <div className="wrap py-8 sm:py-10" onClickCapture={(e) => {
      // Remember the search before a product opens, so Back returns to it.
      if ((e.target as HTMLElement).closest('a')) choose(category)
    }}>
      <div className="flex flex-col gap-5 lg:flex-row-reverse lg:items-center lg:justify-between">
        <div className="relative lg:w-72 lg:flex-none">
          <label htmlFor="search" className="sr-only">Search products</label>
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-muted" aria-hidden="true" />
          <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. tomato or 50%" className="field !mt-0 pl-11" />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[{ id: '', name: 'All' }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => choose(c.id)}
              aria-pressed={category === c.id}
              className="min-h-11 rounded-full border border-line px-4 text-base font-medium text-forest hover:bg-leaf-pale aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mt-5 text-muted">{shown.length} {shown.length === 1 ? 'product' : 'products'}</p>

      {groups.map((g) => (
        <section key={g.id} className="mt-8 first-of-type:mt-6" aria-labelledby={`cat-${g.id}`}>
          <h2 id={`cat-${g.id}`} className="text-2xl sm:text-3xl">{g.name}</h2>
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {g.items.map((i) => <div key={i.slug}>{i.card}</div>)}
          </div>
        </section>
      ))}

      {!shown.length && (
        <div className="mt-6 rounded-xl bg-leaf-pale p-8">
          <p className="font-display text-xl font-semibold text-forest">No products match “{query}”.</p>
          <p className="mt-1">Try a shorter word, or call us and ask.</p>
          <button type="button" onClick={() => { setQuery(''); choose('', '') }} className="btn-leaf mt-4">Show all products</button>
        </div>
      )}
    </div>
  )
}

function FromUrl(props: Props) {
  const params = useSearchParams()
  const id = params.get('category') ?? ''
  return <List {...props} category={props.categories.some((c) => c.id === id) ? id : ''} search={params.get('q') ?? ''} />
}

/** The full list is in the HTML; the category in the URL is applied in the browser. */
export default function Catalogue(props: Props) {
  return <Suspense fallback={<List {...props} category="" search="" />}><FromUrl {...props} /></Suspense>
}
