import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHeader from '@/components/ui/PageHeader'
import { posts, readingMinutes } from '@/data/posts'

export const metadata: Metadata = {
  title: 'Growing guides',
  description: 'Practical guides on shade nets, polyhouses, hydroponics and automation for Indian growers.',
  alternates: { canonical: '/blog' },
}

export default function Blog() {
  return (
    <>
      <PageHeader title="Growing guides" intro="Short, practical reading on protected cultivation. Written to help you choose before you spend." />
      <div className="wrap grid gap-x-8 gap-y-12 py-12 sm:py-16 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-leaf-pale">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 600px, 92vw" className="object-cover" />
            </div>
            <p className="mt-4 text-base text-muted">{p.topic}, {readingMinutes(p)} min read</p>
            <h2 className="mt-1 text-2xl group-hover:text-leaf group-hover:underline group-hover:underline-offset-4 sm:text-3xl">{p.title}</h2>
            <p className="mt-2 text-muted">{p.description}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
