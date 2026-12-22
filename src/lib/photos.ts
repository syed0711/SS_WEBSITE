import fs from 'node:fs'
import path from 'node:path'

const IMAGE = /\.(jpe?g|png|webp)$/i

/**
 * Every image in public/<kind>/<slug>/ becomes a photo of that item.
 * `main.*` comes first, the rest follow in name order. Runs at build time,
 * so adding a photo to the folder and redeploying is all that is needed.
 */
export function getPhotos(kind: 'products' | 'services', slug: string): string[] {
  const dir = path.join(process.cwd(), 'public', kind, slug)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE.test(f))
    .sort(
      (a, b) =>
        Number(b.startsWith('main.')) - Number(a.startsWith('main.')) ||
        a.localeCompare(b, 'en', { numeric: true })
    )
    .map((f) => `/${kind}/${slug}/${encodeURIComponent(f)}`)
}
