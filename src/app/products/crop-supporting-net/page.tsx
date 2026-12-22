import Navbar from '@/components/layout/Navbar'
import GetQuoteButton from '@/components/GetQuoteButton'
import Link from 'next/link'
import Image from 'next/image'
import { productMetadata } from '@/lib/metadata'

export const metadata = productMetadata('crop-supporting-net')

const cropSupportNetTypes = [
  {
    name: 'Climbing Support',
    image: '/products/crop-supporting-net/1.jpg',
    description: 'Vertical support nets for climbing plants like beans and peas'
  },
  {
    name: 'Fruit Support',
    image: '/products/crop-supporting-net/2.jpg',
    description: 'Heavy-duty nets to support weight of melons and large fruits'
  },
  {
    name: 'Vine Training',
    image: '/products/crop-supporting-net/3.jpg',
    description: 'Training nets for grape vines and other climbing crops'
  },
]

export default function CropSupportingNetPage() {
  return (
    <div>
      <Navbar />
      <div className="bg-white py-6 sm:py-8">
        <div className="w-full px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Crop Supporting Net</h1>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Strong support nets for climbing crops and heavy fruits
            </p>
            <GetQuoteButton product="crop-supporting-net" productName="Crop Supporting Net" />
          </div>
          <div className="mx-auto mt-8 max-w-2xl grid grid-cols-1 gap-y-6 lg:max-w-4xl lg:grid-cols-2 gap-x-8">
            {cropSupportNetTypes.map((type) => (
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
                <GetQuoteButton product="crop-supporting-net" productName="Crop Supporting Net" type={type.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 