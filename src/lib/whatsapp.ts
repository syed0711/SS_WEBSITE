/** WhatsApp number of the business: country code first, digits only. */
const WHATSAPP_NUMBER = '919943377225'

/** Opens a chat with a message that names what the visitor is looking at. */
export const whatsappLink = (subject = 'your products and services') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello S & S AGENCIES, I would like to know more about ${subject}.`,
  )}`
