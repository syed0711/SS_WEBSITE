import Navbar from '@/components/layout/Navbar'
import GetQuoteButton from '@/components/GetQuoteButton'
import Link from 'next/link'
import Image from 'next/image'
import { productMetadata } from '@/lib/metadata'

export const metadata = productMetadata('decorative-grow-bag')

const decorativeGrowBagTypes = [
  {
    name: 'Small Size',
    image: '/products/decorative-grow-bag/1.jpg',
    description: 'Small decorative bags perfect for herbs and small plants'
  },
  {
    name: 'Medium Size',
    image: '/products/decorative-grow-bag/2.jpg',
    description: 'Medium-sized decorative bags for ornamental plants and vegetables'
  },
  {
    name: 'Large Size',
    image: '/products/decorative-grow-bag/3.jpg',
    description: 'Large decorative bags suitable for trees and bigger plants'
  },
]

export default function DecorativeGrowBagPage() {
  return (
    <div>
      <Navbar />
      <div className="bg-white py-6 sm:py-8">
        <div className="w-full px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Decorative Grow Bag</h1>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Attractive decorative grow bags for home and garden use
            </p>
            <GetQuoteButton product="decorative-grow-bag" productName="Decorative Grow Bag" />
          </div>
          <div className="mx-auto mt-8 max-w-2xl grid grid-cols-1 gap-y-6 lg:max-w-4xl lg:grid-cols-2 gap-x-8">
            {decorativeGrowBagTypes.map((type) => (
              <div key={type.name} className="flex flex-col rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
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
                <p className="mb-4 text-sm text-gray-600">{type.description}</p>
                <GetQuoteButton product="decorative-grow-bag" productName="Decorative Grow Bag" type={type.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
