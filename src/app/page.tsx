import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/home/Hero'
import Testimonials from '@/components/home/Testimonials'
import WhyChooseUs from '@/components/home/WhyChooseUs'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Testimonials />
    </main>
  )
}
