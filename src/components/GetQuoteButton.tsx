import Link from 'next/link'

type Props = {
  /** Slug of a product in src/data/products.ts. */
  product: string
  productName: string
  /** Name of one of the product's types. Leave out to let the visitor choose it. */
  type?: string
}

/** Opens the quotation page with this product already filled in. */
export default function GetQuoteButton({ product, productName, type }: Props) {
  const query = new URLSearchParams(type ? { product, type } : { product })
  return (
    <Link
      href={`/quote-cart?${query}`}
      aria-label={type ? `Get quote for ${productName} - ${type}` : `Get quote for ${productName}`}
      className={
        type
          ? 'mt-auto block w-full max-sm:col-span-2 max-sm:mt-3 rounded-md bg-[#2e7d32] px-3 py-2 max-sm:py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#256325] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]'
          : 'rounded-lg bg-[#2e7d32] px-6 py-3 text-center text-base font-semibold text-white shadow-lg hover:bg-[#1b5e20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32]'
      }
    >
      Get Quote
    </Link>
  )
}
