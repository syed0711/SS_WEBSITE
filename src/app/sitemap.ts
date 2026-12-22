import type { MetadataRoute } from 'next'
import { catalogue } from '@/data/products'
import { allServices } from '@/data/services'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/products',
    ...catalogue.map((p) => `/products/${p.slug}`),
    '/services',
    ...allServices.map((s) => `/services/${s.slug}`),
    '/quote-cart',
    '/about',
    '/contact',
    '/terms',
  ]
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }))
}
