import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PhoneIcon } from '@heroicons/react/24/outline'
import ConsultationButton from '@/components/forms/ConsultationButton'
import { ProductCard } from '@/components/ui/Cards'
import CheckList from '@/components/ui/CheckList'
import Gallery from '@/components/ui/Gallery'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import Picture from '@/components/ui/Picture'
import { getProduct } from '@/data/products'
import { getService, services } from '@/data/services'
import { getPhotos } from '@/lib/photos'
import { openGraph, site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  const photo = getPhotos('services', s.slug)[0] ?? s.image
  return {
    title: s.name,
    description: `${s.summary} ${s.features.join(', ')}.`,
    alternates: { canonical: `/services/${s.slug}` },
    ...(photo && { openGraph: { ...openGraph, title: s.name, images: [photo] } }),
  }
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const photos = getPhotos('services', s.slug)

  return (
    <>
      <div className="wrap pt-6"><Breadcrumbs items={[{ name: 'Services', href: '/services' }]} /></div>
      <div className="wrap grid items-center gap-10 pb-14 pt-5 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1>{s.name}</h1>
          <p className="mt-4 text-lg">{s.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ConsultationButton services={services.map((x) => x.name)} service={s.name} />
            <a href={site.phoneHref} className="btn-line"><PhoneIcon className="h-5 w-5" aria-hidden="true" />{site.phone}</a>
          </div>
        </div>
        {photos.length > 1 ? (
          <Gallery photos={photos} name={s.name} />
        ) : (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-leaf-pale ring-1 ring-line max-lg:-order-1">
            <Picture kind="services" slug={s.slug} name={s.name} fallback={s.image} sizes="(min-width: 1024px) 600px, 94vw" priority />
          </div>
        )}
      </div>
      <section className="bg-leaf-pale">
        <div className="wrap grid gap-10 py-12 md:grid-cols-3">
          <div><h2 className="text-2xl sm:text-2xl">What is included</h2><CheckList items={s.features} className="mt-4" /></div>
          <div><h2 className="text-2xl sm:text-2xl">Good for</h2><CheckList items={s.goodFor} className="mt-4" /></div>
          <div><h2 className="text-2xl sm:text-2xl">Have this ready when we talk</h2><CheckList items={s.prepare} className="mt-4" /></div>
        </div>
      </section>
      <section className="wrap py-14" aria-labelledby="materials">
        <h2 id="materials" className="text-2xl sm:text-3xl">Materials often used</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {s.products.map((slug) => <ProductCard key={slug} product={getProduct(slug)!} />)}
        </div>
      </section>
    </>
  )
}
