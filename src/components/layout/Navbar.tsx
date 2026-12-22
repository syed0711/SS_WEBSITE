'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { Bars3Icon, PhoneIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { nav, site } from '@/lib/site'
import { useQuoteList } from '@/lib/quote-list'

function QuoteLink({ onClick, className = '' }: { onClick?: () => void; className?: string }) {
  const count = useQuoteList().lines.length
  return (
    <Link href="/quote-cart" onClick={onClick} className={`btn-sun whitespace-nowrap ${className}`}>
      Get quotation
      {count > 0 && (
        <span data-testid="quote-count" className="grid h-6 min-w-6 place-items-center rounded-full bg-forest px-1.5 text-sm text-white">
          {count}
          <span className="sr-only"> {count === 1 ? 'product' : 'products'} in your list</span>
        </span>
      )}
    </Link>
  )
}

function Brand() {
  return (
    <>
      <Image src="/logo.svg" alt="" width={44} height={44} unoptimized className="h-11 w-11" />
      <span className="font-display text-xl font-bold tracking-tight text-leaf sm:text-2xl">S &amp; S Agencies</span>
    </>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const close = () => setOpen(false)
  const current = (href: string) => (pathname.startsWith(href) ? ('page' as const) : undefined)

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white">
      <nav className="wrap flex h-[76px] items-center justify-between gap-4" aria-label="Main">
        <Link href="/" className="flex items-center gap-2"><Brand /></Link>
        <div className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className="border-b-[3px] border-transparent py-2 font-semibold text-forest hover:border-leaf-mid aria-[current]:border-sun"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={site.phoneHref} className="hidden items-center gap-2 font-semibold text-forest hover:text-leaf xl:flex">
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
            {site.phone}
          </a>
          <QuoteLink />
        </div>
        <button type="button" onClick={() => setOpen(true)} className="-mr-2 grid h-12 w-12 place-items-center text-forest lg:hidden">
          <span className="sr-only">Open menu</span>
          <Bars3Icon className="h-7 w-7" aria-hidden="true" />
        </button>
      </nav>

      <Dialog open={open} onClose={close} className="relative z-50 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-forest/50" />
        <DialogPanel className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white px-5 pb-8">
          <div className="flex h-[76px] flex-none items-center justify-between">
            <Link href="/" onClick={close} className="flex items-center gap-2"><Brand /></Link>
            <button type="button" onClick={close} className="-mr-2 grid h-12 w-12 place-items-center text-forest">
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} aria-current={current(item.href)} className="block py-4 font-display text-xl font-semibold text-forest aria-[current]:text-leaf">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <QuoteLink onClick={close} />
            <a href={site.phoneHref} className="btn-line"><PhoneIcon className="h-5 w-5" aria-hidden="true" />Call {site.phone}</a>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
