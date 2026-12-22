import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "Azolla Beds",
  description: "Purpose-built beds for azolla cultivation and bio-fertilizer production. Available from S & S Agencies, Coimbatore.",
}

const azollaBedTypes = [
  {
    name: 'Standard Size',
    image: '/products/azolla-beds/main.jpg',
    description: 'Standard beds for small-scale azolla cultivation'
  },
  {
    name: 'Medium Size',
    image: '/products/azolla-beds/main.jpg',
    description: 'Medium-sized beds for regular bio-fertilizer production'
  },
  {
    name: 'Large Size',
    image: '/products/azolla-beds/main.jpg',
    description: 'Large capacity beds for commercial azolla farming'
  },
]

export default function AzollaBedPage() {
  return (
    <div>
      <Navbar />
      <div className="bg-white py-6 sm:py-8">
        <div className="w-full px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Azolla Beds</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Purpose-built beds for azolla cultivation and bio-fertilizer production
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-2xl grid grid-cols-1 gap-y-6 lg:max-w-4xl lg:grid-cols-2 gap-x-8">
            {azollaBedTypes.map((type) => (
              <div key={type.name} className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={type.image}
                    alt={type.name}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[#2e7d32] mb-2">{type.name}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
