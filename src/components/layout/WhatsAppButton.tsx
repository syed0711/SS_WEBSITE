import WhatsAppIcon from '@/components/WhatsAppIcon'
import { whatsappLink } from '@/lib/whatsapp'

/** Stays in the corner of every page, below the menu and dialogs (z-50). */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 max-sm:bottom-4 max-sm:right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32] print:hidden"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  )
}
