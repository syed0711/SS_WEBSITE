import type { Metadata } from 'next'
import Image from 'next/image'
import Picture from '@/components/ui/Picture'
import { categories, products } from '@/data/products'
import { services } from '@/data/services'
import { site } from '@/lib/site'

/** Source of the PDF brochure. `npm run brochure` prints this page to public/. */
export const metadata: Metadata = { title: 'Brochure', robots: { index: false } }

export default function Brochure() {
  return (
    <div className="mx-auto max-w-[820px] text-[13px] leading-snug">
      <style>{`@page { size: A4; margin: 12mm 11mm } @page cover { margin: 0 } .cover { page: cover; break-after: page } .keep { break-inside: avoid }`}</style>

      <section className="cover flex min-h-[1120px] flex-col bg-forest text-white print:h-[297mm] print:min-h-0">
        <div className="relative h-[52%] min-h-[560px] flex-none print:min-h-0">
          <Image src="/images/IMG-20210907-WA0025.jpg" alt="" fill loading="eager" sizes="820px" className="object-cover" />
        </div>
        <div className="flex flex-1 flex-col justify-between p-12">
          <div>
            <p className="font-display text-2xl font-bold text-sun">S &amp; S Agencies</p>
            <h1 className="mt-3 text-5xl text-white">Complete protected-cultivation solutions</h1>
            <p className="mt-4 text-lg text-leaf-mid">Product and service brochure</p>
          </div>
          <div className="grid grid-cols-2 text-base text-leaf-mid">
            <div>{site.address.map((l) => <p key={l}>{l}</p>)}</div>
            <div><p className="text-xl font-semibold text-white">{site.phone}</p><p>{site.email}</p></div>
          </div>
        </div>
      </section>

      <div className="p-6 print:p-0">
        {categories.map((c) => (
          <section key={c.id} className="mb-7">
            {products.filter((p) => p.category === c.id).map((p, i) => (
              <div key={p.slug} className="keep">
                {i === 0 && <h2 className="mb-3 bg-leaf px-4 py-2 text-2xl text-white sm:text-2xl">{c.name}</h2>}
                <article className="mb-3 flex gap-4 border-b border-line pb-3">
                  <div className="relative h-[102px] w-[136px] flex-none overflow-hidden rounded-md bg-leaf-pale">
                    <Picture kind="products" slug={p.slug} name={p.name} sizes="272px" priority />
                  </div>
                  <div>
                    <h3 className="text-lg">{p.name}</h3>
                    <p className="mt-0.5">{p.body}</p>
                    <p className="mt-1.5"><strong className="font-semibold text-forest">Types:</strong> {p.variants.map((v) => v.name).join(', ')}</p>
                    {p.specs && <p><strong className="font-semibold text-forest">Standard supply:</strong> {p.specs.join(', ')}</p>}
                  </div>
                </article>
              </div>
            ))}
          </section>
        ))}
        <section>
          {services.map((s, i) => (
            <div key={s.slug} className="keep">
              {i === 0 && <h2 className="mb-3 bg-leaf px-4 py-2 text-2xl text-white sm:text-2xl">Services</h2>}
              <article className="mb-3 border-b border-line pb-3">
                <h3 className="text-lg">{s.name}</h3>
                <p className="mt-0.5">{s.body}</p>
                <p className="mt-1"><strong className="font-semibold text-forest">Includes:</strong> {s.features.join(', ')}</p>
              </article>
            </div>
          ))}
        </section>
        <section className="keep mt-6 rounded-lg bg-sun p-6 text-base text-forest">
          <h2 className="text-2xl sm:text-2xl">Prices on request</h2>
          <p className="mt-1">Tell us the product, size, quantity and delivery location and we will send a quotation. Call <strong>{site.phone}</strong> or write to <strong>{site.email}</strong>.</p>
        </section>
      </div>
    </div>
  )
}
