import type { Metadata } from 'next'
import { catalogue, quoteItems } from '@/data/products'
import { allServices } from '@/data/services'
import QuoteCart from './QuoteCart'

export const metadata: Metadata = {
  title: 'Get a Quotation | S & S AGENCIES, Coimbatore',
  description:
    'Ask for a quotation for polyhouse, shade net house or hydroponics work, or for nets, films, grow bags and other growing supplies.',
}

type Param = string | string[] | undefined
type Props = { searchParams: { product?: Param; type?: Param; service?: Param } }

/**
 * Opens with the visitor's choice filled in:
 * /quote-cart?product=coco-peat&type=Standard+Block or /quote-cart?service=solar-dryer
 */
export default function QuoteCartPage({ searchParams }: Props) {
  const product = catalogue.find((p) => p.slug === searchParams.product)
  const item = product && quoteItems.find((q) => q.id === `${product.slug}/${searchParams.type}`)
  const service = allServices.find((s) => s.slug === searchParams.service)
  // The key makes the page start afresh when it is opened for something else.
  return (
    <QuoteCart
      key={item?.id ?? product?.slug ?? service?.slug ?? 'all'}
      initialProduct={product?.name}
      initialItemId={item?.id}
      initialService={service?.name}
    />
  )
}
