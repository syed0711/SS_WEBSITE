import Link from 'next/link'
import { PhoneIcon } from '@heroicons/react/24/solid'
import { site } from '@/lib/site'

export default function ContactBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-sun">
      <div className="wrap flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2>{title}</h2>
          <p className="mt-2 text-lg text-forest">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/quote-cart" className="btn bg-forest text-white hover:bg-leaf-dark">Get a quotation</Link>
          <a href={site.phoneHref} className="btn border-2 border-forest text-forest hover:bg-sun-light">
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
