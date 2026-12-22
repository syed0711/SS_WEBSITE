import ProductDetail from '@/components/ProductDetail'
import { catalogue } from '@/data/products'
import { productMetadata } from '@/lib/metadata'

type Props = { params: { slug: string } }

// Only the products in the list have a page.
export const dynamicParams = false
export const generateStaticParams = () => catalogue.map(({ slug }) => ({ slug }))
export const generateMetadata = ({ params }: Props) => productMetadata(params.slug)

export default function ProductPage({ params }: Props) {
  return <ProductDetail slug={params.slug} />
}
