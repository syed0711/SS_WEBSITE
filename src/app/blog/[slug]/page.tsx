import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/ui/Cards'
import CheckList from '@/components/ui/CheckList'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import { getPost, posts, readingMinutes } from '@/data/posts'
import { getProduct } from '@/data/products'
import { getService } from '@/data/services'
import { openGraph } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { ...openGraph, type: 'article', title: p.title, images: [p.image] },
  }
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const service = p.service ? getService(p.service) : undefined

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-14 pt-6 sm:px-8">
        <Breadcrumbs items={[{ name: 'Growing guides', href: '/blog' }]} />
        <h1 className="mt-5">{p.title}</h1>
        <p className="mt-4 text-xl text-muted">{p.description}</p>
        <p className="mt-3 text-base text-muted">{readingMinutes(p)} min read</p>
        <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-2xl bg-leaf-pale">
          <Image src={p.image} alt="" fill preload sizes="(min-width: 768px) 700px, 92vw" className="object-cover" />
        </div>
        {p.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl sm:text-3xl">{s.heading}</h2>
            {s.text.map((t) => <p key={t} className="mt-3">{t}</p>)}
            {s.list && <CheckList items={s.list} className="mt-4" />}
            {s.table && (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-leaf-pale text-forest"><tr>{s.table.head.map((h) => <th key={h} className="px-3 py-3 font-semibold sm:px-4">{h}</th>)}</tr></thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-line align-top">
                        {r.map((c, i) => <td key={c} className={`px-3 py-3 sm:px-4 ${i === 0 ? 'font-semibold text-forest' : ''}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {service && (
          <p className="mt-10 rounded-xl bg-leaf-pale p-6">
            Planning a project like this? See our <Link href={`/services/${service.slug}`} className="link">{service.name}</Link> service.
          </p>
        )}
      </article>
      <section className="wrap pb-16" aria-labelledby="mentioned">
        <h2 id="mentioned" className="text-2xl sm:text-3xl">Products in this guide</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {p.products.map((slug) => <ProductCard key={slug} product={getProduct(slug)!} />)}
        </div>
      </section>
    </>
  )
}
