import Link from 'next/link'
import { EMAIL, PHONE, PHONE_LINK } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'

const navigation = {
  products: [
    { name: 'View All Products', href: '/products' },
  ],
  services: [
    { name: 'View All Services', href: '/services' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Terms', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#e8f5e9] to-[#fff3e0]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-6 pt-6 sm:pt-6 lg:px-8 lg:pt-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-3">
            <Link href="/" className="text-2xl font-bold text-[#2e7d32]">
              S & S AGENCIES
            </Link>
            <p className="text-sm leading-6 text-gray-600">
              From Film to Field - Complete Protected-Cultivation Solutions
            </p>
            <address className="text-sm not-italic leading-6 text-gray-600">
              No.5/19, New Thillai Nagar, 3rd Cross West, Vadavalli, Coimbatore - 641 041
            </address>
            <p className="flex flex-wrap gap-x-6 text-sm font-semibold text-[#2e7d32]">
              <a href={PHONE_LINK} className="hover:underline max-sm:py-2.5">{PHONE}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:underline max-sm:py-2.5">WhatsApp</a>
              <a href={`mailto:${EMAIL}`} className="hover:underline max-sm:py-2.5">{EMAIL}</a>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 max-sm:grid-cols-2 md:grid-cols-2 gap-4 xl:col-span-2 xl:mt-0">
            {/* Column 1: Products + Services */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Products</h3>
                <ul role="list" className="mt-2 space-y-2 max-sm:mt-0 max-sm:space-y-0">
                  {navigation.products.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-600 max-sm:block max-sm:py-2.5 hover:text-[#2e7d32]">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Services</h3>
                <ul role="list" className="mt-2 space-y-2 max-sm:mt-0 max-sm:space-y-0">
                  {navigation.services.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-600 max-sm:block max-sm:py-2.5 hover:text-[#2e7d32]">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Column 2: Company */}
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900">Company</h3>
              <ul role="list" className="mt-2 space-y-2 max-sm:mt-0 max-sm:space-y-0">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm leading-6 text-gray-600 max-sm:block max-sm:py-2.5 hover:text-[#2e7d32]">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-6 border-t border-gray-900/10 pt-4 sm:mt-6 lg:mt-6">
          <p className="text-xs leading-5 text-gray-500">&copy; {new Date().getFullYear()} S & S AGENCIES. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
} 