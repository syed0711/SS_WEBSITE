import Link from 'next/link'
import type { ReactNode } from 'react'

type Crumb = { name: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
      <ol className="flex flex-wrap gap-x-2">
        {items.map((c, i) => (
          <li key={c.href} className="flex gap-x-2">
            <Link href={c.href} className="hover:text-leaf hover:underline">{c.name}</Link>
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="bg-leaf-pale">
      <div className="wrap flex flex-col gap-6 py-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1>{title}</h1>
          <p className="mt-4 text-lg text-muted">{intro}</p>
        </div>
        {children && <div className="flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}
