import type { Metadata } from 'next'
import Image from 'next/image'
import CheckList from '@/components/ui/CheckList'
import ContactBand from '@/components/ui/ContactBand'
import PageHeader from '@/components/ui/PageHeader'
import { products } from '@/data/products'

export const metadata: Metadata = {
  title: 'About us',
  description: 'S & S Agencies has supplied and built protected cultivation systems from Coimbatore since 2014.',
  alternates: { canonical: '/about' },
}

const stats = [
  { label: 'years of experience', value: '10+' },
  { label: 'projects completed', value: '1000+' },
  { label: 'satisfied clients', value: '500+' },
  { label: 'products in our catalogue', value: String(products.length) },
]

const values = [
  { name: 'Quality first', text: 'We do not compromise on the quality of our products and services.' },
  { name: 'Innovation', text: 'We keep adopting new technology that makes farming easier and more precise.' },
  { name: 'Sustainability', text: 'We favour farming practices that conserve water, soil and other resources.' },
  { name: 'Customer success', text: 'We measure our success by how well our customers and their farms do.' },
]

export default function About() {
  return (
    <>
      <PageHeader title="About S & S Agencies" intro="We have worked in protected cultivation since 2014, serving farmers and agricultural businesses across India from Coimbatore." />
      <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-5 text-lg">
          <p>S &amp; S Agencies specialises in protected cultivation. We started with a simple aim: to make better growing technology available to Indian farmers, with good products and honest advice.</p>
          <p>We know the hardware, and we have years of experience in polyhouse construction and automation. That means one team can plan the structure, supply the material and get it running.</p>
          <CheckList items={['Shade nets, mulch films, pond liners and greenhouse accessories', 'Polyhouse, greenhouse and shade net house construction', 'Hydroponics, automation and agronomy consulting']} />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image src="/images/IMG-20191213-WA0026.jpg" alt="Polyhouses above mulched vegetable beds on a hillside farm" fill preload sizes="(min-width: 1024px) 600px, 94vw" className="object-cover" />
        </div>
      </div>
      <section className="bg-forest" aria-label="Our work in numbers">
        <dl className="wrap grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-leaf-mid">{s.label}</dt>
              <dd className="font-display text-5xl font-bold text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap py-14 sm:py-20" aria-labelledby="values">
        <h2 id="values">What we stand for</h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.name} className="border-t-2 border-leaf-mid pt-4">
              <dt className="font-display text-xl font-bold text-forest">{v.name}</dt>
              <dd className="mt-1 text-muted">{v.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ContactBand title="Talk to us about your farm" text="Call, write or visit our office in Vadavalli, Coimbatore." />
    </>
  )
}
