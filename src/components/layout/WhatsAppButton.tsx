import { site } from '@/lib/site'

/** Hidden until `site.whatsapp` is filled in. */
export default function WhatsAppButton() {
  if (!site.whatsapp) return null
  const text = encodeURIComponent('Hello S & S Agencies, I would like to know more about your products.')
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print btn fixed bottom-5 right-5 z-30 bg-[#0b7a43] text-white shadow-lg hover:bg-[#075e33]"
    >
      WhatsApp us
    </a>
  )
}
