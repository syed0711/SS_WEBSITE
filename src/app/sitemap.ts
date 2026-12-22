import type { MetadataRoute } from 'next'
import { posts } from '@/data/posts'
import { products } from '@/data/products'
import { services } from '@/data/services'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '', '/products', '/services', '/blog', '/about', '/contact', '/quote-cart', '/terms',
    ...products.map((p) => `/products/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ].map((path) => ({ url: siteUrl + path }))
}
