import { catalogue, quoteItems } from '@/data/products'
import QuoteCart from './QuoteCart'

type Props = { searchParams: { product?: string | string[]; type?: string | string[] } }

/** /quote-cart?product=coco-peat&type=Standard+Block opens with that product filled in. */
export default function QuoteCartPage({ searchParams }: Props) {
  const product = catalogue.find((p) => p.slug === searchParams.product)
  const item = product && quoteItems.find((q) => q.id === `${product.slug}/${searchParams.type}`)
  // The key makes the page start afresh when it is opened for another product.
  return (
    <QuoteCart
      key={item?.id ?? product?.slug ?? 'all'}
      initialCategory={product?.name}
      initialItemId={item?.id}
    />
  )
}
