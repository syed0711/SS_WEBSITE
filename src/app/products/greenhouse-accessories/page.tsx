import Navbar from '@/components/layout/Navbar'
import GetQuoteButton from '@/components/GetQuoteButton'
import Image from 'next/image'
import { productMetadata } from '@/lib/metadata'

export const metadata = productMetadata('greenhouse-accessories')

const accessories = [
  { name: 'Clips', image: '/products/greenhouse-accessories/1.jpg' },
  { name: 'Springs', image: '/products/greenhouse-accessories/2.jpg' },
  { name: 'Profiles', image: '/products/greenhouse-accessories/3.jpg' },
  { name: 'Fasteners', image: '/products/greenhouse-accessories/4.jpg' },
]

export default function GreenhouseAccessoriesPage() {
  return (
    <div>
      <Navbar />
      <div className="bg-white py-6 sm:py-8">
        <div className="w-full px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Greenhouse Accessories</h1>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Essential accessories for greenhouse construction and maintenance
            </p>
            <GetQuoteButton product="greenhouse-accessories" productName="Greenhouse Accessories" />
          </div>
          <div className="mx-auto mt-8 max-w-2xl grid grid-cols-1 gap-y-6 lg:max-w-4xl lg:grid-cols-2 gap-x-8">
            {accessories.map((item) => (
              <div key={item.name} className="rounded-xl bg-[#2e7d32]/10 p-6 flex flex-col items-center">
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="mb-4 text-lg font-semibold text-[#2e7d32]">{item.name}</span>
                <GetQuoteButton product="greenhouse-accessories" productName="Greenhouse Accessories" type={item.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 