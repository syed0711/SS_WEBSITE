import type { Metadata } from 'next'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import Catalogue from '@/components/Catalogue'
import { ProductCard } from '@/components/ui/Cards'
import ContactBand from '@/components/ui/ContactBand'
import PageHeader from '@/components/ui/PageHeader'
import { categories, getCategory, products } from '@/data/products'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Shade nets, polyhouse and mulch film, pond liners, grow bags, greenhouse fittings, cooling, irrigation and hydroponics supplies.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  const items = products.map((p) => ({
    slug: p.slug,
    category: p.category,
    text: [p.name, getCategory(p.category).name, p.summary, p.body, ...p.uses, ...(p.specs ?? []), ...(p.keywords ?? []), ...p.variants.map((v) => v.name)].join(' ').toLowerCase(),
    card: <ProductCard product={p} />,
  }))
  return (
    <>
      <PageHeader title="Products" intro="Everything for growing under cover, from the roof film to the potting mix. Open a product to add it to your quote list.">
        <a href={site.brochure} download className="btn-line">
          <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
          Download brochure (PDF)
        </a>
      </PageHeader>
      <Catalogue categories={categories} items={items} />
      <ContactBand title="Not sure which one you need?" text="Tell us your crop and the size of your land, and we will help you choose." />
    </>
  )
}
