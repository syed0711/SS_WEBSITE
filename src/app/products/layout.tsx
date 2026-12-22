import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Shade nets, mulch films, pond liners, grow bags, greenhouse accessories, cooling, irrigation and hydroponics supplies.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
