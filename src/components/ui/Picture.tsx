import Image from 'next/image'
import Illustration from '@/components/Illustration'
import { getPhotos } from '@/lib/photos'

/** Low-resolution cut-outs that look better whole on white than cropped. */
const CONTAIN = new Set(['rectangular-poly-bag-bw'])

type Props = {
  kind: 'products' | 'services'
  slug: string
  name: string
  sizes: string
  fallback?: string
  priority?: boolean
}

/** Fills its (relative, sized) parent with the item's photo, or a drawing if there is none yet. */
export default function Picture({ kind, slug, name, sizes, fallback, priority }: Props) {
  const src = getPhotos(kind, slug)[0] ?? fallback
  if (!src) return <Illustration slug={slug} title={name} className="absolute inset-0 h-full w-full" />
  return (
    <Image
      src={src}
      alt={name}
      fill
      sizes={sizes}
      preload={priority}
      className={CONTAIN.has(slug) ? 'bg-white object-contain p-4' : 'object-cover'}
    />
  )
}
