import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Polyhouse, Greenhouse & Hydroponics Services in Coimbatore | S & S AGENCIES',
  description:
    'Polyhouse, greenhouse and shade net house construction, hydroponics, automation, mist chambers and solar dryers. Design, installation and support from S & S AGENCIES.',
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
