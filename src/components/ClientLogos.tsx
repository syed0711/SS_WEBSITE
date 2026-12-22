import Image from 'next/image'
import { clients } from '@/data/clients'

export default function ClientLogos() {
  return (
    <section className="bg-white py-12 max-sm:py-10" aria-labelledby="clients-heading">
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4 lg:px-8">
        <div className="text-center">
          <h2 id="clients-heading" className="text-3xl max-sm:text-2xl font-bold tracking-tight text-gray-900">
            Institutions We Have Served
          </h2>
          <p className="mt-2 text-base text-gray-600">
            Universities that have worked with us on their protected-cultivation needs.
          </p>
        </div>
        <ul role="list" className="mx-auto mt-8 max-sm:mt-6 grid max-w-5xl grid-cols-3 gap-6 max-sm:grid-cols-1 max-sm:gap-3">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg hover:ring-[#2e7d32] max-sm:flex-row max-sm:justify-start max-sm:p-4 max-sm:text-left"
            >
              {client.logo && (
                <span className="flex h-24 w-full items-center justify-center max-sm:h-16 max-sm:w-24 max-sm:flex-none">
                  <Image
                    src={client.logo}
                    alt=""
                    width={220}
                    height={96}
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </span>
              )}
              <span>
                <span className="block text-base font-semibold text-gray-900">{client.name}</span>
                {client.location && <span className="block text-sm text-gray-500">{client.location}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
