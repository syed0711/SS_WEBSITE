import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PhoneIcon } from '@heroicons/react/24/outline'
import AddToQuote from '@/components/forms/AddToQuote'
import { ProductCard } from '@/components/ui/Cards'
import CheckList from '@/components/ui/CheckList'
import Gallery from '@/components/ui/Gallery'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import Picture from '@/components/ui/Picture'
import { getCategory, getProduct, products } from '@/data/products'
import { services } from '@/data/services'
import { getPhotos } from '@/lib/photos'
import { openGraph, site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  const photo = getPhotos('products', p.slug)[0]
  return {
    title: p.name,
    description: `${p.summary} Available as ${p.variants.map((v) => v.name).join(', ')}. Ask S & S Agencies, Coimbatore for a quotation.`,
    alternates: { canonical: `/products/${p.slug}` },
    ...(photo && { openGraph: { ...openGraph, title: p.name, images: [photo] } }),
  }
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()

  const category = getCategory(p.category)
  const photos = getPhotos('products', p.slug)
  const related = products.filter((r) => r.category === p.category && r.slug !== p.slug).slice(0, 4)
  const usedIn = services.filter((s) => s.products.includes(p.slug))

  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={[{ name: 'Products', href: '/products' }, { name: category.name, href: `/products?category=${category.id}` }]} />
      </div>
      <div className="wrap grid items-start gap-10 pb-14 pt-5 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-24">
          {photos.length > 1 ? (
            <Gallery photos={photos} name={p.name} />
          ) : (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-leaf-pale ring-1 ring-line">
              <Picture kind="products" slug={p.slug} name={p.name} sizes="(min-width: 1024px) 600px, 94vw" priority />
            </div>
          )}
          {photos.length === 0 && (
            <p className="mt-3 text-base text-muted">
              Drawing for reference. <Link href="/contact" className="link">Ask us for photos</Link>.
            </p>
          )}
        </div>
        <div>
          <h1>{p.name}</h1>
          <p className="mt-4 text-lg">{p.body}</p>
          {p.specs && <p className="mt-4"><span className="font-semibold text-forest">Standard supply:</span> {p.specs.join(', ')}</p>}
          <h2 className="mt-8 text-2xl sm:text-2xl">Types</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {p.variants.map((v) => (
              <div key={v.name} className="gap-6 py-3 sm:grid sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold text-forest">{v.name}</dt>
                <dd className="text-muted">{v.description}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <AddToQuote product={{ slug: p.slug, name: p.name, unit: p.unit, options: p.variants.map((v) => v.name) }} />
          </div>
          <p className="mt-4">
            <a href={site.phoneHref} className="link inline-flex items-center gap-2 py-2"><PhoneIcon className="h-5 w-5" aria-hidden="true" />Or call {site.phone}</a>
          </p>
        </div>
      </div>

      <section className="bg-leaf-pale">
        <div className="wrap grid gap-10 py-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl sm:text-3xl">Where it is used</h2>
            <CheckList items={p.uses} className="mt-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl">For an exact quote, tell us</h2>
            <CheckList items={p.ask} className="mt-5" />
            {usedIn.length > 0 && (
              <p className="mt-6">
                Want it installed? See{' '}
                {usedIn.map((s, i) => (
                  <span key={s.slug}>{i > 0 && (i === usedIn.length - 1 ? ' or ' : ', ')}<Link href={`/services/${s.slug}`} className="link">{s.name}</Link></span>
                ))}.
              </p>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap py-14" aria-labelledby="related">
          <h2 id="related" className="text-2xl sm:text-3xl">More in {category.name.toLowerCase()}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}
    </>
  )
}
