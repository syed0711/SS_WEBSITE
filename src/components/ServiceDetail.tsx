"use client";

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeftIcon, CheckCircleIcon, ChevronDownIcon, PhoneIcon } from '@heroicons/react/20/solid'
import Navbar from '@/components/layout/Navbar'
import ConsultationModal from '@/components/ConsultationModal'
import { getService, relatedProducts } from '@/data/services'
import { consultingSteps, projectSteps, serviceContent } from '@/data/serviceContent'

export default function ServiceDetail({ slug }: { slug: string }) {
  const service = getService(slug)
  const [modalOpen, setModalOpen] = useState(false)
  const [active, setActive] = useState(0)
  const photo = service.photos[active]
  const features = service.detailFeatures ?? service.features
  const content = serviceContent[slug]
  const steps = slug === 'agronomy-consulting' ? consultingSteps : projectSteps

  const contactButtons = (
    <>
      <Link
        href={`/quote-cart?service=${slug}`}
        className="rounded-lg bg-[#2e7d32] px-6 py-3 text-center text-base font-semibold text-white shadow-lg hover:bg-[#1b5e20] hover:shadow-xl transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
      >
        Get Quote
      </Link>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="rounded-lg bg-white px-6 py-3 text-center text-base font-semibold text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32] hover:bg-[#e8f5e9] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
      >
        Book a Consultation
      </button>
      <a
        href="tel:+919943377225"
        className="inline-flex items-center justify-center gap-x-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32] hover:bg-[#e8f5e9] transition-colors duration-200"
      >
        <PhoneIcon className="h-5 w-5" aria-hidden="true" />
        +91 99433 77225
      </a>
    </>
  )

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} defaultService={service.name} />
      <main className="flex-1 w-full px-4 py-12 max-sm:py-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-x-2 max-sm:py-3 text-sm font-semibold text-[#2e7d32] hover:text-[#1b5e20]"
          >
            <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 max-sm:mt-1 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 max-sm:p-5 sm:p-8">
            <div className="flex flex-col md:flex-row gap-8 md:items-center">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{service.name}</h1>
                <p className="text-lg max-sm:text-base text-gray-700 mb-6 max-sm:mb-4">{service.details}</p>
                <ul role="list" className="space-y-4 max-sm:space-y-2 mb-8 max-sm:mb-6">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-x-3">
                      <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                      <span className="text-gray-700 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 max-sm:gap-3">
                  {contactButtons}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <figure>
                  <div className="relative w-full">
                    <Image
                      src={photo.src}
                      alt={`${service.name}: ${photo.caption}`}
                      width={800}
                      height={600}
                      priority
                      className="aspect-[4/3] w-full object-cover rounded-2xl"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                  </div>
                  <figcaption className="mt-3 text-sm text-gray-600">{photo.caption}</figcaption>
                </figure>
                <div className="mt-3 grid grid-cols-3 gap-4">
                  {service.photos.map((p, i) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Show photo: ${p.caption}`}
                      aria-pressed={i === active}
                      className={`overflow-hidden rounded-xl transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32] ${
                        i === active ? 'ring-2 ring-[#2e7d32]' : 'ring-1 ring-gray-200 hover:ring-[#2e7d32]'
                      }`}
                    >
                      <Image src={p.src} alt="" width={240} height={180} className="aspect-[4/3] w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="about-service">
            <h2 id="about-service" className="text-2xl font-bold tracking-tight text-gray-900">
              About {service.name}
            </h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {content.about.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-7 text-gray-600">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] p-6 ring-1 ring-inset ring-gray-900/5">
                <h3 className="text-base font-semibold text-gray-900">Well suited to</h3>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {content.suitedTo.map((item) => (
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

          <section className="mt-12 max-sm:mt-10" aria-labelledby="our-work">
            <h2 id="our-work" className="text-2xl font-bold tracking-tight text-gray-900">
              What We Do
            </h2>
            <div className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-6 max-sm:gap-4 sm:grid-cols-2">
              {content.work.map((item) => (
                <div
                  key={item.title}
                  className="p-6 max-sm:p-5 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-[#2e7d32]"
                >
                  <h3 className="flex gap-x-3 text-lg font-semibold text-gray-900">
                    <CheckCircleIcon className="mt-0.5 h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="mt-2 pl-8 max-sm:pl-0 text-base leading-7 text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="benefits">
            <h2 id="benefits" className="text-2xl font-bold tracking-tight text-gray-900">
              Benefits
            </h2>
            <dl className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-8 max-sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {content.benefits.map((item) => (
                <div key={item.title} className="border-t-2 border-[#2e7d32] pt-4 max-sm:pt-3">
                  <dt className="text-base font-semibold text-gray-900">{item.title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-gray-600">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="steps">
            <h2 id="steps" className="text-2xl font-bold tracking-tight text-gray-900">
              How We Work
            </h2>
            <ol role="list" className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-8 max-sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.title} className="max-sm:grid max-sm:grid-cols-[2.5rem_1fr] max-sm:gap-x-4">
                  <span
                    className="max-sm:row-span-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#2e7d32] text-base font-semibold text-white"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 max-sm:mt-0 text-base font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 max-sm:mt-1 text-sm leading-6 text-gray-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="related-services">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 id="related-services" className="text-2xl font-bold tracking-tight text-gray-900">
                Related Services
              </h2>
              <Link href="/services" className="max-sm:-my-3 max-sm:py-3 text-sm font-semibold text-[#2e7d32] hover:text-[#1b5e20]">
                View all services
              </Link>
            </div>
            <div className="mt-6 max-sm:mt-4 grid grid-cols-1 gap-8 max-sm:gap-4 md:grid-cols-3">
              {content.related.map(({ slug: relatedSlug, reason }) => {
                const related = getService(relatedSlug)
                return (
                  <Link
                    key={relatedSlug}
                    href={`/services/${relatedSlug}`}
                    className="flex flex-col max-sm:grid max-sm:grid-cols-[7rem_1fr] max-sm:grid-rows-[auto_auto_1fr] max-sm:gap-x-4 p-4 max-sm:p-3 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32]"
                  >
                    <Image
                      src={related.photos[0].src}
                      alt=""
                      width={480}
                      height={360}
                      sizes="(max-width: 639px) 112px, (max-width: 767px) 100vw, 33vw"
                      className="max-sm:row-span-3 max-sm:h-full aspect-[4/3] max-sm:aspect-auto w-full object-cover rounded-xl"
                    />
                    <h3 className="mt-4 max-sm:mt-0 text-lg max-sm:text-base font-semibold text-gray-900">{related.name}</h3>
                    <p className="mt-2 max-sm:mt-1 text-sm leading-6 text-gray-600">{reason}</p>
                    <span className="mt-auto pt-4 max-sm:pt-2 text-sm font-semibold text-[#2e7d32]">Learn More</span>
                  </Link>
                )
              })}
            </div>
          </section>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="related-products">
            <h2 id="related-products" className="text-2xl font-bold tracking-tight text-gray-900">
              Related Products
            </h2>
            <div className="mt-6 max-sm:mt-4 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
              {service.products.map((id) => (
                <Link
                  key={id}
                  href={`/products/${id}`}
                  className="flex flex-col p-4 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32] max-sm:p-3"
                >
                  <Image
                    src={relatedProducts[id].image}
                    alt=""
                    width={320}
                    height={240}
                    className="aspect-[4/3] w-full object-cover rounded-xl"
                  />
                  <span className="mt-4 text-base font-semibold text-gray-900">{relatedProducts[id].name}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 max-sm:mt-10" aria-labelledby="faqs">
            <h2 id="faqs" className="text-2xl font-bold tracking-tight text-gray-900">
              Common Questions
            </h2>
            <div className="mt-6 divide-y divide-gray-200 rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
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

          <section
            className="mt-12 rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] p-6 sm:p-8 ring-1 ring-inset ring-gray-900/5"
            aria-labelledby="get-started"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 id="get-started" className="text-2xl font-bold tracking-tight text-gray-900">
                  Ready to Talk?
                </h2>
                <p className="mt-2 text-base text-gray-600">It helps to have these details ready. If you don&apos;t have them all, call us anyway.</p>
                <ul role="list" className="mt-4 space-y-2">
                  {content.prepare.map((item) => (
                    <li key={item} className="flex gap-x-3 text-sm leading-6 text-gray-700">
                      <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-none flex-col gap-4 md:w-64">{contactButtons}</div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
