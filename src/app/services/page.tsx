import type { Metadata } from 'next'
import ConsultationButton from '@/components/forms/ConsultationButton'
import { ServiceCard } from '@/components/ui/Cards'
import ContactBand from '@/components/ui/ContactBand'
import PageHeader from '@/components/ui/PageHeader'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Polyhouse, greenhouse and shade net house construction, hydroponics, automation, solar dryers and agronomy consulting.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" intro="We design, supply and install structures and growing systems for farms, nurseries and agri-businesses.">
        <ConsultationButton services={services.map((s) => s.name)} />
      </PageHeader>
      <h2 className="sr-only">All services</h2>
      <div className="wrap grid gap-x-6 gap-y-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-3">
        {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
      </div>
      <ContactBand title="Planning a new project?" text="Send us the location, size and crop. We will tell you what it needs." />
    </>
  )
}
