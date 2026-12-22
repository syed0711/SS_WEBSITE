import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact S & S Agencies, Vadavalli, Coimbatore for products, services and technical support.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
