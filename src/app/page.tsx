import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  CalendarDaysIcon, CurrencyRupeeIcon, GlobeAsiaAustraliaIcon, ShieldCheckIcon, SparklesIcon, TruckIcon, UserGroupIcon, WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline'
import { ProductCard, ServiceCard } from '@/components/ui/Cards'
import ContactBand from '@/components/ui/ContactBand'
import Picture from '@/components/ui/Picture'
import { categories, getProduct, products } from '@/data/products'
import { getService } from '@/data/services'
import { testimonials } from '@/data/testimonials'
import { site, siteUrl } from '@/lib/site'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const featured = ['shade-nets', 'mulch-films', 'pond-liners', 'honey-comb-cooling-pad', 'seedling-tray', 'industrial-exhaust-fan', 'axial-fan', 'azolla-beds']
const mainServices = ['polyhouse-construction', 'shade-net-house', 'hydroponics-setup']

const reasons = [
  { icon: CalendarDaysIcon, name: '10+ years of experience', text: 'A decade of work in protected cultivation.' },
  { icon: ShieldCheckIcon, name: 'MSME certified', text: 'A registered Indian small business.' },
  { icon: GlobeAsiaAustraliaIcon, name: 'Pan-India service', text: 'Supplying farmers and agri-businesses across the country.' },
  { icon: UserGroupIcon, name: 'Expert support', text: 'Guidance from our agronomy and technical team.' },
  { icon: CurrencyRupeeIcon, name: 'Clear pricing', text: 'Competitive quotes with no hidden costs.' },
  { icon: TruckIcon, name: 'Timely delivery', text: 'Delivery dates agreed when you confirm the order.' },
  { icon: WrenchScrewdriverIcon, name: 'Installation support', text: 'Help with setup and installation.' },
  { icon: SparklesIcon, name: 'Quality materials', text: 'Products chosen to last in the field.' },
]

const steps = [
  { name: 'Send your list', text: 'Add products to your quote list, or tell us about the project in your own words.' },
  { name: 'Get a quotation', text: 'We check sizes and quantities with you, then send prices with delivery details.' },
  { name: 'Receive and install', text: 'We dispatch the material. For structures, we also handle the installation.' },
]

const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  url: siteUrl,
  image: `${siteUrl}/images/IMG-20210907-WA0025.jpg`,
  telephone: site.phone,
  email: site.email,
  areaServed: 'IN',
  hasMap: site.mapUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No.5/19, New Thillai Nagar, 3rd Cross West, Vadavalli',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641041',
    addressCountry: 'IN',
  },
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="polyhouse" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.2C0 .07 .07 0 .1667 0S.3333 .07 .3333 .2C.3333 .07 .4 0 .5 0S.6667 .07 .6667 .2C.6667 .07 .74 0 .8333 0S1 .07 1 .2V1Z" />
        </clipPath>
      </svg>

      <section className="overflow-hidden bg-forest text-white">
        <div className="wrap grid items-end gap-x-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="pb-10 pt-12 lg:py-20">
            <h1 className="text-white sm:text-6xl">Complete protected-cultivation solutions</h1>
            <p className="mt-5 max-w-lg text-xl text-leaf-mid">
              From film to field. We supply the nets, films, bags and climate equipment you need, and build the polyhouse too.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-sun">See all products</Link>
              <Link href="/services" className="btn border-2 border-leaf-mid text-white hover:bg-white/10">Our services</Link>
            </div>
            <p className="mt-8 text-base text-leaf-mid">MSME certified, with 10+ years in the field. Based in Coimbatore.</p>
          </div>
          <div className="polyhouse relative -mx-5 aspect-[4/3] sm:mx-0 lg:aspect-auto lg:h-[540px]">
            <Image
              src="/images/IMG-20210907-WA0025.jpg"
              alt="Rows of young plants in white grow bags with drip lines inside a net house"
              fill
              preload
              sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 100vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20" aria-labelledby="range">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="range">What do you need for your farm?</h2>
          <Link href="/products" className="link py-2">All {products.length} products</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link key={c.id} href={`/products?category=${c.id}`} className={`group block ${i === 0 ? 'col-span-2 lg:row-span-1' : ''}`}>
              <div className={`relative overflow-hidden rounded-xl bg-leaf-pale ring-1 ring-line ${i === 0 ? 'aspect-[2/1] lg:aspect-auto lg:h-[210px]' : 'aspect-[4/3] lg:aspect-auto lg:h-[210px]'}`}>
                <Picture kind="products" slug={c.cover} name={getProduct(c.cover)!.name} sizes={i === 0 ? '(min-width: 1024px) 600px, 92vw' : '(min-width: 1024px) 290px, 46vw'} />
              </div>
              <h3 className="mt-3 group-hover:text-leaf group-hover:underline group-hover:underline-offset-4">{c.name}</h3>
              <p className="mt-1 text-base leading-snug text-muted">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-leaf-pale" aria-labelledby="featured">
        <div className="wrap py-14 sm:py-20">
          <h2 id="featured">Popular products</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((s) => <ProductCard key={s} product={getProduct(s)!} />)}
          </div>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20" aria-labelledby="build">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="build">We build it for you</h2>
          <Link href="/services" className="link py-2">All services</Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {mainServices.map((s) => <ServiceCard key={s} service={getService(s)!} />)}
        </div>
      </section>

      <section className="bg-forest" aria-labelledby="how">
        <div className="wrap py-14 sm:py-20">
          <h2 id="how" className="text-white">How ordering works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.name} className="flex gap-4">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-sun font-display text-xl font-bold text-forest">{i + 1}</span>
                <div>
                  <h3 className="text-white">{s.name}</h3>
                  <p className="mt-1 text-leaf-mid">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20" aria-labelledby="why">
        <h2 id="why">Why farmers work with us</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.name}>
              <r.icon className="h-8 w-8 text-leaf" aria-hidden="true" />
              <h3 className="mt-3">{r.name}</h3>
              <p className="mt-1 text-base text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-leaf-pale" aria-labelledby="clients">
        <div className="wrap py-14 sm:py-20">
          <h2 id="clients">What our clients say</h2>
          <div className="mt-8 gap-x-10 sm:columns-2 lg:columns-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="mb-8 break-inside-avoid border-t-2 border-leaf-mid pt-4">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-base">
                  <span className="font-semibold text-forest">{t.name}</span>
                  <span className="block text-muted">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ContactBand title="Tell us what you are growing" text="We will suggest the right material and size, and send you a quotation." />
    </>
  )
}
