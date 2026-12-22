// Imports product photos into the website.
//
//   npm run photos -- "E:\syed\product photo\product" --dry-run   (only shows the matches)
//   npm run photos -- "E:\syed\product photo\product"
//   npm run photos -- "E:\some folder" --to fogger                (puts everything in one product)
//
// A photo is matched by its folder name or file name, e.g. "Shade Net/1.jpg" or
// "coco peat.jpg". Photos are turned upright, resized and compressed, and location
// data is removed. The originals are never changed.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const toIndex = args.indexOf('--to')
const forced = toIndex >= 0 ? args[toIndex + 1] : null
let source = args.find((a, i) => !a.startsWith('--') && (toIndex < 0 || i !== toIndex + 1))

if (!source) {
  console.error('Give the photo folder, e.g. npm run photos -- "E:\\syed\\product photo\\product"')
  process.exit(1)
}
// Allow Windows paths when running inside WSL.
if (process.platform === 'linux' && /^[a-z]:[\\/]/i.test(source))
  source = `/mnt/${source[0].toLowerCase()}/${source.slice(3).replaceAll('\\', '/')}`
if (!fs.existsSync(source)) {
  console.error(`Folder not found: ${source}`)
  process.exit(1)
}

const slugs = (file) => [...fs.readFileSync(file, 'utf8').matchAll(/^\s+slug: ["']([^"']+)["']/gm)].map((m) => m[1])
const targets = [
  ...slugs('src/data/products.ts').map((slug) => ({ kind: 'products', slug })),
  ...slugs('src/data/services.ts').map((slug) => ({ kind: 'services', slug })),
]

// Other names people use for the same item.
const aliases = {
  'honey-comb-cooling-pad': ['cooling pad', 'cellulose pad'],
  'industrial-exhaust-fan': ['exhaust fan'],
  'axial-fan': ['circulation fan', 'air circulator'],
  'uv-polyhouse-film': ['uv film', 'polyhouse film', 'polyhouse sheet', 'uv sheet', 'greenhouse film'],
  'mulch-films': ['mulching', 'mulch sheet', 'mulch'],
  'bio-degradable-mulch-film': ['degradable mulch'],
  'insect-proof-net': ['insect net'],
  'crop-supporting-net': ['crop support', 'support net', 'creeper net', 'trellis net'],
  'anti-hail-net': ['hail net'],
  'shade-net-stitching-rope': ['stitching rope', 'stitching thread', 'net rope'],
  'banana-bunch-cover': ['banana cover', 'bunch cover'],
  'aluminum-channel': ['aluminium channel', 'aluminium profile', 'aluminum profile', 'c channel'],
  'zig-zag-spring': ['zigzag', 'spring wire'],
  'sheet-fixing-tape': ['fixing tape', 'repair tape', 'poly tape'],
  'seedling-tray': ['pro tray', 'protray', 'nursery tray', 'cell tray'],
  'hydroponics-tray': ['hydroponic tray', 'nft'],
  'hydroponics-accessories': ['hydroponic accessories', 'net cup', 'net pot'],
  'coco-peat': ['cocopit', 'coir'],
  'vermi-bed': ['vermi compost bed', 'vermicompost bed', 'vermi bag'],
  'azolla-beds': ['azolla'],
  'pond-liners': ['pond', 'geomembrane'],
  'plastic-pots': ['pots', 'plastic pot'],
  'bw-grow-bags': ['black white grow bag', 'white grow bag', 'grow bag bw'],
  'rectangular-poly-bag-bw': ['rectangular'],
  'nursery-bags': ['nursery bag', 'poly bag'],
  'hdpe-grow-bag-roll': ['grow bag roll'],
  'hdpe-grow-bags': ['green grow bag', 'grow bag'],
  'mist-chamber-sheet': ['mist sheet'],
  fogger: ['mister'],
  dripper: ['drip'],
  'poly-carbonate-solar-dryer': ['polycarbonate dryer'],
  'hydroponics-setup': ['hydroponic setup', 'hydroponic system'],
}

const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const words = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w))

function match(text) {
  const t = squash(text)
  let best = null
  for (const target of targets)
    for (const name of [target.slug, ...(aliases[target.slug] ?? [])]) {
      const w = words(name)
      const score = w.join('').length
      if (w.every((x) => t.includes(x)) && (!best || score > best.score)) best = { ...target, score }
    }
  return best
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(full)
    else if (/\.(jpe?g|png|webp|heic|tiff?)$/i.test(e.name)) yield full
  }
}

if (forced && !targets.some((t) => t.slug === forced)) {
  console.error(`"${forced}" is not a product or service. Choose one of:\n${targets.map((t) => t.slug).join('\n')}`)
  process.exit(1)
}

const unmatched = []
const failed = []
const done = {}
for (const file of walk(source)) {
  const relative = path.relative(source, file)
  // The closest name wins: file name first, then each parent folder outwards.
  const parts = relative.replace(/\.[^.]+$/, '').split(path.sep).reverse()
  const target = forced ? targets.find((t) => t.slug === forced) : parts.map(match).find(Boolean)
  if (!target) {
    unmatched.push(relative)
    continue
  }
  const name = parts.slice().reverse().join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const out = path.join('public', target.kind, target.slug, `${name}.jpg`)
  try {
    if (!dryRun) {
      fs.mkdirSync(path.dirname(out), { recursive: true })
      await sharp(file).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out)
    }
    ;(done[target.slug] ??= []).push(relative)
  } catch (e) {
    failed.push(`${relative}: ${e.message.split('\n')[0]}`)
  }
}

for (const [slug, files] of Object.entries(done)) console.log(`${slug}\n${files.map((f) => `    ${f}`).join('\n')}`)
const total = Object.values(done).flat().length
console.log(`\n${total} photo(s) ${dryRun ? 'would be imported' : 'imported'} for ${Object.keys(done).length} item(s).`)
if (unmatched.length)
  console.log(`\nNot matched, so not imported. Rename the file or its folder, or use --to <name>:\n${unmatched.map((f) => `    ${f}`).join('\n')}`)
if (failed.length) console.log(`\nCould not be read (iPhone HEIC photos must be saved as JPG first):\n${failed.map((f) => `    ${f}`).join('\n')}`)
const missing = targets.filter((t) => t.kind === 'products' && !done[t.slug] && !fs.existsSync(path.join('public', t.kind, t.slug)))
if (missing.length) console.log(`\nProducts still without a photo: ${missing.map((t) => t.slug).join(', ')}`)
