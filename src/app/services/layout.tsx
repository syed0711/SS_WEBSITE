import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Polyhouse, greenhouse and shade net house construction, hydroponics, automation and agronomy consulting.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
