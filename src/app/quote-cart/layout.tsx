import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Get Quotation',
  description: 'Select products and request a custom quote from S & S Agencies.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
