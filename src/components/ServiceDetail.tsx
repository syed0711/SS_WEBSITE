"use client";

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeftIcon, CheckCircleIcon, PhoneIcon } from '@heroicons/react/20/solid'
import Navbar from '@/components/layout/Navbar'
import ConsultationModal from '@/components/ConsultationModal'
import { getService, relatedProducts, services } from '@/data/services'

export default function ServiceDetail({ slug }: { slug: string }) {
  const service = getService(slug)
  const [modalOpen, setModalOpen] = useState(false)
  const [active, setActive] = useState(0)
  const photo = service.photos[active]
  const features = service.detailFeatures ?? service.features
  const others = services.filter((s) => s.slug !== slug)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} defaultService={service.name} />
      <main className="flex-1 w-full px-4 py-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-x-2 text-sm font-semibold text-[#2e7d32] hover:text-[#1b5e20]"
          >
            <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row gap-8 md:items-center">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{service.name}</h1>
                <p className="text-lg text-gray-700 mb-6">{service.details}</p>
                <ul role="list" className="space-y-4 mb-8">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-x-3">
                      <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                      <span className="text-gray-700 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="rounded-lg bg-[#2e7d32] px-6 py-3 text-center text-base font-semibold text-white shadow-lg hover:bg-[#1b5e20] hover:shadow-xl transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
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

          <section className="mt-12" aria-labelledby="related-products">
            <h2 id="related-products" className="text-2xl font-bold tracking-tight text-gray-900">
              Related Products
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
              {service.products.map((id) => (
                <Link
                  key={id}
                  href={`/products/${id}`}
                  className="flex flex-col p-4 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32]"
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

          <section className="mt-12" aria-labelledby="other-services">
            <h2 id="other-services" className="text-2xl font-bold tracking-tight text-gray-900">
              Other Services
            </h2>
            <ul role="list" className="mt-6 flex flex-wrap gap-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center rounded-md bg-[#2e7d32]/10 px-3 py-2 text-sm font-medium text-[#2e7d32] hover:bg-[#2e7d32] hover:text-white transition-colors duration-200"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}
