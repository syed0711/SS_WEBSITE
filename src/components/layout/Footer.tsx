import Link from 'next/link'
import { categories } from '@/data/products'
import { services } from '@/data/services'
import { site } from '@/lib/site'

const company = [
  { name: 'About', href: '/about' },
  { name: 'Guides', href: '/blog' },
  { name: 'Contact', href: '/contact' },
  { name: 'Get a quotation', href: '/quote-cart' },
  { name: 'Terms', href: '/terms' },
]

function Column({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-white sm:text-lg">{title}</h2>
      <ul className="mt-3 space-y-0.5 text-base">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="block py-1 text-leaf-mid hover:text-white hover:underline">{l.name}</Link></li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const social = site.social.filter((s) => s.href)
  return (
    <footer className="no-print bg-forest text-leaf-mid">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_.8fr]">
        <div>
          <p className="font-display text-2xl font-bold text-white">S &amp; S Agencies</p>
          <p className="mt-2 max-w-xs text-base">{site.tagline}</p>
          <address className="mt-5 text-base not-italic">
            {site.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <p className="mt-4 text-base">
            <a href={site.phoneHref} className="block py-1 font-semibold text-white hover:underline">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block break-all py-1 text-white hover:underline">{site.email}</a>
          </p>
          {social.length > 0 && (
            <ul className="mt-3 flex gap-4 text-base">
              {social.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white underline">{s.name}</a></li>)}
            </ul>
          )}
        </div>
        <Column title="Products" links={categories.map((c) => ({ name: c.name, href: `/products?category=${c.id}` }))} />
        <Column title="Services" links={services.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))} />
        <Column title="Company" links={company} />
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-5 text-[15px]">&copy; {new Date().getFullYear()} S &amp; S Agencies. All rights reserved.</p>
      </div>
    </footer>
  )
}
