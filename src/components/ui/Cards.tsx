import Link from 'next/link'
import Picture from './Picture'
import type { Product } from '@/data/products'
import type { Service } from '@/data/services'

const sizes = '(min-width: 1024px) 300px, 46vw'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-leaf-pale ring-1 ring-line">
        <Picture kind="products" slug={product.slug} name={product.name} sizes={sizes} />
      </div>
      <h3 className="mt-3 group-hover:text-leaf group-hover:underline group-hover:underline-offset-4">{product.name}</h3>
      <p className="mt-1 text-base leading-snug text-muted">{product.variants.map((v) => v.name).join(', ')}</p>
    </Link>
  )
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-leaf-pale ring-1 ring-line">
        <Picture kind="services" slug={service.slug} name={service.name} fallback={service.image} sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw" />
      </div>
      <h3 className="mt-3 group-hover:text-leaf group-hover:underline group-hover:underline-offset-4">{service.name}</h3>
      <p className="mt-1 text-base leading-snug text-muted">{service.summary}</p>
    </Link>
  )
}
