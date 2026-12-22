export const site = {
  name: 'S & S Agencies',
  tagline: 'From film to field: complete protected-cultivation solutions',
  phone: '+91 99433 77225',
  phoneHref: 'tel:+919943377225',
  email: 'ssagenciescbe41@gmail.com',
  address: ['No.5/19, New Thillai Nagar', '3rd Cross West, Vadavalli', 'Coimbatore - 641 041', 'Tamil Nadu, India'],
  mapUrl: 'https://maps.app.goo.gl/FhYyMtJSmLPWyrv79',
  brochure: '/ss-agencies-brochure.pdf',
  /**
   * Digits only, with country code, e.g. '919943377225'.
   * Leave empty to hide every WhatsApp button on the site.
   */
  whatsapp: '',
  /** Add a full profile URL to show the link in the footer. */
  social: [
    { name: 'Facebook', href: '' },
    { name: 'Instagram', href: '' },
    { name: 'YouTube', href: '' },
  ],
}

export const nav = [
  { name: 'Products', href: '/products' },
  { name: 'Services', href: '/services' },
  { name: 'Guides', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

/** Next.js replaces openGraph as a whole, so every page that sets it needs these too. */
export const openGraph = { siteName: 'S & S Agencies', locale: 'en_IN', type: 'website' as const }

/** Set NEXT_PUBLIC_SITE_URL once a custom domain is connected. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
