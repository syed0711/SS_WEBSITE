import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/home/Hero'
import ClientLogos from '@/components/ClientLogos'
import dynamic from 'next/dynamic'
import { EMAIL, PHONE, SITE_URL } from '@/lib/site'

const WhyChooseUs = dynamic(() => import('@/components/home/WhyChooseUs'), {
  loading: () => <p className="p-4 text-center">Loading...</p>,
})
const Testimonials = dynamic(
  () => import('@/components/home/Testimonials'),
  { loading: () => <p className="p-4 text-center">Loading...</p> }
)

// The business details, in the form search engines read.
const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'S & S AGENCIES',
  description: 'Polyhouse and shade net house construction, hydroponics and protected-cultivation supplies.',
  url: SITE_URL,
  telephone: PHONE,
  email: EMAIL,
  image: `${SITE_URL}/images/IMG-20210413-WA0019.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No.5/19, New Thillai Nagar, 3rd Cross West, Vadavalli',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641041',
    addressCountry: 'IN',
  },
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Navbar />
      <Hero />
      <ClientLogos />
      <WhyChooseUs />
      <Testimonials />
    </main>
  )
}
