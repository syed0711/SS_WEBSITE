'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [index, setIndex] = useState(0)
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-leaf-pale ring-1 ring-line">
        <Image src={photos[index]} alt={`${name}, photo ${index + 1} of ${photos.length}`} fill preload={index === 0} sizes="(min-width: 1024px) 600px, 94vw" className="object-contain" />
      </div>
      <ul className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
        {photos.map((src, i) => (
          <li key={src}>
            <button type="button" onClick={() => setIndex(i)} aria-current={i === index} className="relative block aspect-square w-full overflow-hidden rounded-lg ring-1 ring-line aria-[current=true]:ring-[3px] aria-[current=true]:ring-leaf">
              <Image src={src} alt={`Show photo ${i + 1}`} fill sizes="120px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
