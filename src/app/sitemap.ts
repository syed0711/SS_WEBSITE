import type { MetadataRoute } from 'next'
import catalogue from '@/data/catalogue.json'
import { siteUrl } from '@/lib/site-url'

const pages = ['', '/products', '/services', '/about', '/blog', '/contact', '/quote-cart', '/terms']
const services = [
  'polyhouse-construction', 'hydroponics-setup', 'automation', 'green-house', 'mist-chamber', 'shade-net-house',
  'solar-dryer', 'fully-automated-hitech-cultivation', 'poly-carbonate-solar-dryer', 'agronomy-consulting',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...catalogue.map((p) => `/products/${p.slug}`), ...services.map((s) => `/services/${s}`)].map((path) => ({
    url: siteUrl + path,
  }))
}
