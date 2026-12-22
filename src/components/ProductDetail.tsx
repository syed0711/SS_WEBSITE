import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeftIcon, CheckCircleIcon, ChevronDownIcon, PhoneIcon } from '@heroicons/react/20/solid'
import GetQuoteButton from '@/components/GetQuoteButton'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import Navbar from '@/components/layout/Navbar'
import { productContent } from '@/data/productContent'
import { getProduct } from '@/data/products'
import { getService } from '@/data/services'
import { PHONE, PHONE_LINK } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'

const heading = 'text-2xl font-bold tracking-tight text-gray-900'
const section = 'mt-12 max-sm:mt-10'
const card =
  'bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-[#2e7d32]'
const outlineButton =
  'inline-flex items-center justify-center gap-x-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32] hover:bg-[#e8f5e9] transition-colors duration-200'

/** A product's page: one explanation for the product, with its types as cards inside it. */
export default function ProductDetail({ slug }: { slug: string }) {
  const product = getProduct(slug)
  const content = productContent[slug]

  const contactButtons = (
    <>
      <GetQuoteButton product={slug} productName={product.name} />
      <a href={whatsappLink(product.name)} target="_blank" rel="noopener noreferrer" className={outlineButton}>
        <WhatsAppIcon className="h-5 w-5" />
        Ask on WhatsApp
      </a>
    </>
  )

  return (
    <div className="bg-white">
      <Navbar />
      <main className="w-full px-4 py-12 max-sm:py-4">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/products"
            className="inline-flex items-center gap-x-2 max-sm:py-3 text-sm font-semibold text-[#2e7d32] hover:text-[#1b5e20]"
          >
            <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
            All Products
          </Link>

          <div className="mt-6 max-sm:mt-1 rounded-2xl bg-white p-8 max-sm:p-5 shadow-sm ring-1 ring-gray-200">
            <div className="flex flex-col gap-8 max-sm:gap-6 md:flex-row md:items-center">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <p className="mt-4 max-sm:mt-3 text-lg max-sm:text-base text-gray-700">{product.description}</p>
                <h2 className="mt-6 max-sm:mt-4 text-sm font-semibold text-gray-900">Available in</h2>
                <ul role="list" className="mt-3 space-y-3 max-sm:space-y-2">
                  {product.types.map((type) => (
                    <li key={type.name} className="flex items-center gap-x-3 text-base text-gray-700">
                      <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                      {type.name}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 max-sm:mt-6 flex flex-col gap-4 max-sm:gap-3 sm:flex-row sm:flex-wrap">{contactButtons}</div>
              </div>
              <div className="min-w-0 flex-1">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={800}
                  height={600}
                  priority
                  className="aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-gray-900/10"
                />
              </div>
            </div>
          </div>

          <section className={section} aria-labelledby="about-product">
            <h2 id="about-product" className={heading}>About {product.name}</h2>
            <div className="mt-6 max-sm:mt-4 grid gap-8 max-sm:gap-6 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {content.about.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-7 text-gray-600">{paragraph}</p>
                ))}
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] p-6 max-sm:p-5 ring-1 ring-inset ring-gray-900/5">
                <h3 className="text-base font-semibold text-gray-900">Commonly used for</h3>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {content.usedFor.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center rounded-md bg-white px-3 py-1.5 text-sm font-medium text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32]/20"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className={section} aria-labelledby="types">
            <h2 id="types" className={heading}>Choose Your Type</h2>
            <ul
              role="list"
              className={`mt-6 max-sm:mt-4 grid grid-cols-1 gap-6 max-sm:gap-4 sm:grid-cols-2 ${
                product.types.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              }`}
            >
              {product.types.map((type) => (
                <li key={type.name} className={`${card} flex flex-col p-4 max-sm:grid max-sm:grid-cols-[7rem_1fr] max-sm:gap-x-4 max-sm:p-3`}>
                  <Image
                    src={type.image}
                    alt={type.name}
                    width={480}
                    height={360}
                    sizes="(max-width: 639px) 112px, (max-width: 1023px) 50vw, 33vw"
                    className="aspect-[4/3] w-full rounded-xl object-cover max-sm:aspect-square"
                  />
                  <div className="mb-4 mt-4 max-sm:my-0">
                    <h3 className="text-lg max-sm:text-base font-semibold text-gray-900">{type.name}</h3>
                    <p className="mt-2 max-sm:mt-1 text-sm leading-6 text-gray-600">{type.description}</p>
                    {type.specs && !product.specsToConfirm && (
                      <p className="mt-2 text-sm font-semibold text-gray-900">{type.specs}</p>
                    )}
                  </div>
                  <GetQuoteButton product={slug} productName={product.name} type={type.name} />
                </li>
              ))}
            </ul>
          </section>

          <section className={section} aria-labelledby="choose">
            <h2 id="choose" className={heading}>How to Choose</h2>
            <dl className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-8 max-sm:gap-5 md:grid-cols-3">
              {content.choose.map((item) => (
                <div key={item.title} className="border-t-2 border-[#2e7d32] pt-4 max-sm:pt-3">
                  <dt className="text-base font-semibold text-gray-900">{item.title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-gray-600">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={section} aria-labelledby="tips">
            <h2 id="tips" className={heading}>Getting the Best From It</h2>
            <ul role="list" className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-6 max-sm:gap-3 md:grid-cols-3">
              {content.tips.map((tip) => (
                <li key={tip} className="flex gap-x-3 rounded-2xl bg-green-50 p-5 max-sm:p-4 text-sm leading-6 text-gray-700">
                  <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          <section className={section} aria-labelledby="faqs">
            <h2 id="faqs" className={heading}>Common Questions</h2>
            <div className="mt-6 max-sm:mt-4 divide-y divide-gray-200 rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
              {content.faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-x-4 rounded-2xl px-6 max-sm:px-4 py-4 text-base font-semibold text-gray-900 hover:text-[#2e7d32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2e7d32] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDownIcon
                      className="h-5 w-5 flex-none text-[#2e7d32] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-6 max-sm:px-4 pb-5 text-base leading-7 text-gray-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={section} aria-labelledby="related-products">
            <h2 id="related-products" className={heading}>Goes Well With</h2>
            <div className="mt-6 max-sm:mt-4 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
              {content.products.map(getProduct).map((related) => (
                <Link key={related.slug} href={`/products/${related.slug}`} className={`${card} flex flex-col p-4 max-sm:p-3 hover:-translate-y-2`}>
                  <Image
                    src={related.image}
                    alt=""
                    width={320}
                    height={240}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                  <span className="mt-4 max-sm:mt-3 text-base max-sm:text-sm font-semibold text-gray-900">{related.name}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className={section} aria-labelledby="related-services">
            <h2 id="related-services" className={heading}>Related Services</h2>
            <div className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-6 max-sm:gap-4 md:grid-cols-2">
              {content.services.map(({ slug: serviceSlug, reason }) => {
                const service = getService(serviceSlug)
                return (
                  <Link key={serviceSlug} href={`/services/${serviceSlug}`} className={`${card} grid grid-cols-[9rem_1fr] gap-x-5 p-4 max-sm:grid-cols-[7rem_1fr] max-sm:gap-x-4 max-sm:p-3`}>
                    <Image
                      src={service.photos[0].src}
                      alt=""
                      width={288}
                      height={216}
                      className="h-full min-h-[6rem] w-full rounded-xl object-cover"
                    />
                    <div className="flex flex-col">
                      <h3 className="text-lg max-sm:text-base font-semibold text-gray-900">{service.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{reason}</p>
                      <span className="mt-auto pt-3 max-sm:pt-2 text-sm font-semibold text-[#2e7d32]">Learn More</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>

          <section
            className="mt-12 rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] p-8 max-sm:p-6 ring-1 ring-inset ring-gray-900/5"
            aria-labelledby="get-quote"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 id="get-quote" className={heading}>Get a Quotation</h2>
                <p className="mt-2 text-base text-gray-600">
                  These details help us quote faster. If you don&apos;t have them all, ask us anyway.
                </p>
                <ul role="list" className="mt-4 space-y-2">
                  {content.prepare.map((item) => (
                    <li key={item} className="flex gap-x-3 text-sm leading-6 text-gray-700">
                      <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-none flex-col gap-4 md:w-64">
                {contactButtons}
                <a href={PHONE_LINK} className={outlineButton}>
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  {PHONE}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
