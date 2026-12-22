import type { Metadata } from 'next'
import QuoteForm from '@/components/forms/QuoteForm'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Get a quotation',
  description: 'List the products you need and S & S Agencies will send you a quotation.',
  alternates: { canonical: '/quote-cart' },
}

export default function QuotePage() {
  return (
    <>
      <PageHeader title="Get a quotation" intro="List what you need. Rough quantities are fine, we will confirm the details with you before quoting." />
      <div className="wrap py-10 sm:py-14"><QuoteForm /></div>
    </>
  )
}
