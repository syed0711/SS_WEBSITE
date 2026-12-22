import type { Metadata, Viewport } from 'next'
import { Anek_Latin, Hind } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { siteUrl } from '@/lib/site'

const display = Anek_Latin({ subsets: ['latin'], display: 'swap', variable: '--font-display' })
const body = Hind({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--font-body' })

const description =
  'Shade nets, polyhouse film, mulch film, grow bags, cooling and irrigation supplies, plus polyhouse and hydroponics construction. Based in Coimbatore, serving farmers across India.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'S & S Agencies | Protected cultivation supplies and polyhouse construction',
    template: '%s | S & S Agencies',
  },
  description,
  openGraph: { type: 'website', siteName: 'S & S Agencies', locale: 'en_IN', images: ['/images/IMG-20210907-WA0025.jpg'] },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#12361f' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <a href="#content" className="no-print sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">
          Skip to content
        </a>
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
