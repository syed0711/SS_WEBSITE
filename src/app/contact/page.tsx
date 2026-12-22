import type { Metadata } from 'next'
import ContactForm from '@/components/forms/ContactForm'
import PageHeader from '@/components/ui/PageHeader'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call ${site.phone} or visit S & S Agencies in Vadavalli, Coimbatore.`,
  alternates: { canonical: '/contact' },
}

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us" intro="Ask about a product, a project or a problem in your crop. Calling is the quickest way to reach us." />
      <div className="wrap grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <dl className="space-y-7">
          <div>
            <dt className="text-muted">Phone</dt>
            <dd><a href={site.phoneHref} className="font-display text-3xl font-bold text-forest hover:text-leaf">{site.phone}</a></dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd><a href={`mailto:${site.email}`} className="link break-all text-lg">{site.email}</a></dd>
          </div>
          <div>
            <dt className="text-muted">Office</dt>
            <dd>
              <address className="text-lg not-italic">
                <strong className="font-semibold text-forest">{site.name}</strong>
                {site.address.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-line mt-4">Get directions on Google Maps</a>
            </dd>
          </div>
        </dl>
        <div>
          <h2 className="mb-5 text-2xl sm:text-3xl">Send a message</h2>
          <ContactForm />
        </div>
      </div>
    </>
  )
}
