import type { Metadata } from 'next'
import { catalogue } from '@/data/products'

export function productMetadata(slug: string): Metadata {
  const product = catalogue.find((p) => p.slug === slug)
  if (!product) throw new Error(`Unknown product: ${slug}`)
  return {
    title: `${product.name} Supplier in Coimbatore | S & S AGENCIES`,
    description: `${product.description}. Types: ${product.types
      .map((t) => t.name)
      .join(', ')}. Get a quote from S & S AGENCIES, Coimbatore.`,
  }
}
