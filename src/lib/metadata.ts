import type { Metadata } from 'next'
import { getProduct } from '@/data/products'

export function productMetadata(slug: string): Metadata {
  const product = getProduct(slug)
  return {
    title: `${product.name} Supplier in Coimbatore | S & S AGENCIES`,
    description: `${product.description}. Types: ${product.types
      .map((t) => t.name)
      .join(', ')}. Get a quote from S & S AGENCIES, Coimbatore.`,
  }
}
