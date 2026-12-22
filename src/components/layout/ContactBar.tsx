'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { DocumentTextIcon, PhoneIcon } from '@heroicons/react/24/solid'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { PHONE, PHONE_LINK } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'

type Props = {
  /** Product and service names by the path of their page. */
  names: Record<string, string>
}

/**
 * Phones get a bar with Call, WhatsApp and Get Quote; larger screens get a round
 * WhatsApp button. Both stay below the menu and dialogs (z-50).
 */
export default function ContactBar({ names }: Props) {
  const pathname = usePathname()
  const name = names[pathname]
  const whatsapp = whatsappLink(name)
  const [, section, slug] = pathname.split('/')
  const quote = name ? `/quote-cart?${section === 'products' ? 'product' : 'service'}=${slug}` : '/quote-cart'
  const item = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-semibold'

  return (
    <>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 max-sm:hidden z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32] print:hidden"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>

      {/* Room for the bar below the last line of the page. */}
      <div className="contact-bar h-14 sm:hidden" aria-hidden="true" />
      <nav
        aria-label="Contact"
        className="contact-bar fixed inset-x-0 bottom-0 z-40 flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.08)] sm:hidden print:hidden"
      >
        <a href={PHONE_LINK} aria-label={`Call ${PHONE}`} className={`${item} text-gray-900`}>
          <PhoneIcon className="h-5 w-5 text-[#2e7d32]" aria-hidden="true" />
          Call
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} text-gray-900`}>
          <WhatsAppIcon className="h-5 w-5 text-[#1da851]" />
          WhatsApp
        </a>
        {pathname !== '/quote-cart' && (
          <Link href={quote} className={`${item} bg-[#2e7d32] text-white`}>
            <DocumentTextIcon className="h-5 w-5" aria-hidden="true" />
            Get Quote
          </Link>
        )}
      </nav>
    </>
  )
}
