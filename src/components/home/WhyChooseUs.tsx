import { memo } from 'react'
import {
  CheckCircleIcon,
  GlobeAltIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  CurrencyRupeeIcon,
  TruckIcon,
  WrenchScrewdriverIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    name: '10+ Years Experience',
    description: 'A decade of expertise in protected cultivation and agri-solutions.',
    icon: CheckCircleIcon,
  },
  {
    name: 'MSME Certified',
    description: 'Quality and reliability you can trust, certified to global standards.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Pan-India Service',
    description: 'Serving farmers and agri-businesses across India with fast delivery.',
    icon: GlobeAltIcon,
  },
  {
    name: 'Expert Support',
    description: 'Get guidance from our experienced agronomy and tech team.',
    icon: UserGroupIcon,
  },
  {
    name: 'Competitive Pricing',
    description: 'Best value for money with transparent pricing and no hidden costs.',
    icon: CurrencyRupeeIcon,
  },
  {
    name: 'Timely Delivery',
    description: 'Reliable logistics ensuring your products reach on time, every time.',
    icon: TruckIcon,
  },
  {
    name: 'Installation Support',
    description: 'Complete setup and installation assistance for all our products.',
    icon: WrenchScrewdriverIcon,
  },
  {
    name: 'Premium Quality',
    description: 'Top-grade materials and products for long-lasting performance.',
    icon: SparklesIcon,
  },
]

function WhyChooseUs() {
  return (
    <section className="py-16 max-sm:py-10 bg-white">
      <div className="w-full px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 max-sm:mb-6 max-sm:text-2xl">Why Choose S & S Agencies?</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-sm:gap-3 max-w-7xl mx-auto">
          {features.map((feature) => (
            <div key={feature.name} className="bg-green-50 rounded-xl p-6 max-sm:p-4 shadow hover:shadow-lg transition transform hover:scale-105 duration-200 flex flex-col items-center">
              <feature.icon className="h-10 w-10 text-[#2e7d32] mb-4" />
              <h3 className="text-lg max-sm:text-base font-semibold text-gray-900 mb-2">{feature.name}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(WhyChooseUs)

