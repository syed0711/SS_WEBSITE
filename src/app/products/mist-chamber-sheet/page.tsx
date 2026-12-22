import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "Mist Chamber Sheet",
  description: "Specialized sheets for mist propagation chambers and nurseries. Available from S & S Agencies, Coimbatore.",
}

const mistChamberSheetTypes = [
  {
    name: 'Standard Grade',
    image: '/products/mist-chamber-sheet/main.jpg',
    description: 'Standard grade sheets suitable for general mist chamber applications'
  },
  {
    name: 'UV Stabilized',
    image: '/products/mist-chamber-sheet/main.jpg',
    description: 'UV stabilized sheets for extended outdoor durability'
  },
  {
    name: 'Heavy Duty',
    image: '/products/mist-chamber-sheet/main.jpg',
    description: 'Heavy-duty sheets for intensive propagation chamber use'
  },
]

export default function MistChamberSheetPage() {
  return (
    <div>
      <Navbar />
      <div className="bg-white py-6 sm:py-8">
        <div className="w-full px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Mist Chamber Sheet</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Specialized sheets for mist propagation chambers and nurseries
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-2xl grid grid-cols-1 gap-y-6 lg:max-w-4xl lg:grid-cols-2 gap-x-8">
            {mistChamberSheetTypes.map((type) => (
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
