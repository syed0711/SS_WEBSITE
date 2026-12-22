import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircleIcon } from '@heroicons/react/20/solid'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { catalogue } from '@/data/products'

// Featured products for the showcase section
const featuredProducts = [
  'Shade Nets',
  'Mulch Films',
  'Greenhouse Accessories',
  'Pond Liners',
  'Insect Proof Net',
  'HDPE Grow Bags',
  'Dripper',
  'Fogger',
  'Hydroponics Tray',
]

export default function Products() {
  return (
    <div>
      <Navbar />
      {/* Product Showcase Section */}
      <div className="bg-white py-8 pb-16">
        <div className="w-full px-8 max-sm:px-4 overflow-visible">
          <div className="mx-auto max-w-full rounded-3xl ring-1 ring-gray-200 shadow-[0_0_30px_-3px_rgba(0,0,0,0.15)] hover:shadow-[0_0_40px_-3px_rgba(0,0,0,0.2)] transition-shadow duration-300 lg:mx-0 lg:flex lg:max-w-none bg-white isolate">
            <div className="p-6 sm:p-8 lg:flex-auto">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">Our Product Range</h1>
              <p className="mt-4 text-base leading-7 text-gray-600">
                We offer a comprehensive selection of high-quality agricultural products designed to enhance
                productivity and efficiency in modern farming operations. Browse our complete catalogue below.
              </p>
              <div className="mt-6 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-[#2e7d32]">Featured Products</h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul role="list" className="mt-6 grid grid-cols-1 gap-4 max-sm:gap-2 text-sm leading-6 text-gray-600 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                {featuredProducts.map((product) => (
                  <li key={product} className="flex gap-x-3">
                    <CheckCircleIcon className="h-6 w-5 flex-none text-[#2e7d32]" aria-hidden="true" />
                    {product}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:flex-shrink-0 lg:flex lg:flex-[0_0_40%]">
              <div className="rounded-2xl bg-gradient-to-br from-[#e8f5e9] to-[#fff3e0] py-6 text-center ring-1 ring-inset ring-gray-900/5 h-full flex flex-col justify-center lg:py-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32] cursor-pointer">
                <div className="mx-auto px-6 sm:px-8 lg:px-10 w-full">
                  <p className="text-base font-semibold text-gray-700">Explore Our Catalog</p>
                  <p className="mt-4 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">35+</span>
                    <span className="text-sm font-semibold leading-6 tracking-wide text-gray-600">premium products</span>
                  </p>
                  <p className="mt-4 text-sm leading-6 text-gray-600 px-2">
                    Download our comprehensive product brochure with technical specifications and product details
                  </p>
                  <a
                    href="/ss-agencies-brochure.pdf"
                    download="SS-Agencies-Brochure.pdf"
                    className="mt-6 w-full rounded-lg bg-[#2e7d32] px-6 py-3 text-center text-base font-semibold text-white shadow-lg hover:bg-[#1b5e20] hover:shadow-xl transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32] flex items-center justify-center gap-2"
                  >
                    <ArrowDownTrayIcon className="h-5 w-5" />
                    Download Brochure
                  </a>
                  <p className="mt-4 text-xs leading-5 text-gray-500">
                    Complete catalog • Technical specs • Product details
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid Section */}
        <div className="w-full px-8 max-sm:px-4">
          <div className="mx-auto mt-8 max-w-7xl grid grid-cols-1 gap-8 max-sm:grid-cols-2 max-sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {catalogue.map((product) => (
              <article
                key={product.slug}
                className="relative p-8 max-sm:p-3 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-[#2e7d32] flex flex-col h-full"
              >
                <div className="relative w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={640}
                    height={360}
                    sizes="(max-width: 639px) 50vw, (max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="h-64 max-sm:h-32 w-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                </div>
                <div className="relative">
                  <h3 className="mt-3 text-lg max-sm:text-base max-sm:leading-5 font-semibold leading-6 text-gray-900">
                    {product.name}
                  </h3>
                  <p className="mt-5 max-sm:hidden text-sm leading-6 text-gray-600">{product.description}</p>
                </div>
                <div className="mt-auto">
                  <div className="mt-4 flex flex-wrap gap-2 max-sm:hidden">
                    {product.types.map(({ name: category }) => (
                      <span
                        key={category}
                        className="inline-flex items-center rounded-md bg-[#2e7d32]/10 px-2 py-1 text-xs font-medium text-[#2e7d32]"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-6 max-sm:mt-3 block w-full rounded-md bg-[#2e7d32] px-3 py-2 max-sm:px-2 max-sm:py-2.5 max-sm:after:absolute max-sm:after:inset-0 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#256325] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 