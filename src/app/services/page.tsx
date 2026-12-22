"use client";

import Navbar from '@/components/layout/Navbar'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircleIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import ConsultationModal from '@/components/ConsultationModal'
import { services } from '@/data/services'

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div>
      <Navbar />
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <div className="bg-white py-8">
        <div className="w-full px-8 max-sm:px-4 overflow-visible">
          <div className="mx-auto max-w-full rounded-3xl ring-1 ring-gray-200 shadow-[0_0_30px_-3px_rgba(0,0,0,0.15)] hover:shadow-[0_0_40px_-3px_rgba(0,0,0,0.2)] transition-shadow duration-300 lg:mx-0 lg:flex lg:max-w-none bg-white isolate">
            <div className="p-6 sm:p-8 lg:flex-auto">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">Professional Services</h1>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Our team of experts provides end-to-end solutions for your agricultural needs. From design to implementation,
                we ensure the success of your farming projects. Explore our complete service offerings below.
              </p>
              <div className="mt-6 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-[#2e7d32]">What's included</h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul role="list" className="mt-6 grid grid-cols-1 gap-4 max-sm:gap-0 text-sm leading-6 text-gray-600 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                {services.map((service) => (
                  <li key={service.slug} className="flex gap-x-3 max-sm:items-center">
                    <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                    <Link href={`/services/${service.slug}`} className="hover:text-[#2e7d32] max-sm:flex-1 max-sm:py-2.5">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:flex-shrink-0 lg:flex lg:flex-[0_0_40%]">
              <div className="rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] py-6 text-center ring-1 ring-inset ring-gray-900/5 h-full flex flex-col justify-center lg:py-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32] cursor-pointer">
                <div className="mx-auto px-6 sm:px-8 lg:px-10 w-full">
                  <p className="text-base font-semibold text-gray-700">Get Started Today</p>
                  <p className="mt-4 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">10+</span>
                    <span className="text-sm font-semibold leading-6 tracking-wide text-gray-600">years experience</span>
                  </p>
                  <p className="mt-4 text-sm leading-6 text-gray-600 px-2">
                    Professional consultation to understand your needs and provide tailored solutions
                  </p>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="mt-6 block w-full rounded-lg bg-[#2e7d32] px-6 py-3 text-center text-base font-semibold text-white shadow-lg hover:bg-[#1b5e20] hover:shadow-xl transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
                  >
                    Book a Consultation
                  </button>
                  <p className="mt-4 text-xs leading-5 text-gray-500">
                    Free consultation • Expert guidance • Custom solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-7xl">
            <div className="grid grid-cols-1 gap-8 max-sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div key={service.slug} className="relative p-8 max-sm:p-4 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32] flex flex-col h-full">
                  <div className="relative w-full">
                    <Image
                      src={service.photos[0].src}
                      alt={`${service.name}: ${service.photos[0].caption}`}
                      width={640}
                      height={360}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="h-64 max-sm:h-48 w-full object-cover rounded-2xl"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                  </div>
                  <h3 className="mt-6 max-sm:mt-4 text-xl font-semibold text-gray-900">{service.name}</h3>
                  <p className="mt-4 max-sm:mt-2 text-sm text-gray-600">{service.description}</p>
                  <ul role="list" className="mt-6 space-y-4 max-sm:mt-3 max-sm:space-y-1.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3">
                        <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8 max-sm:pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Learn more about ${service.name}`}
                      className="block w-full rounded-md bg-[#2e7d32] px-3 py-2 max-sm:py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#256325] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 