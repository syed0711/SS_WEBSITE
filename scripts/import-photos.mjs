// Imports product photos into the website.
//
//   node scripts/import-photos.mjs "E:\syed\product photo\product" --dry-run   (only shows the matches)
//   node scripts/import-photos.mjs "E:\syed\product photo\product"
//   node scripts/import-photos.mjs "E:\some folder" --to fogger                (puts everything in one product)
//
// Photos are turned upright, resized and compressed, and location data is removed.
// They are saved as <product>-1-<code>.jpg, so names of files and people never become
// public. Existing website photos are never overwritten, and running it twice adds
// nothing new. The originals are never changed.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { matchPath } from './match-photo.mjs'

function stop(message) {
  console.error(message)
  process.exit(1)
}

let dryRun = false
let forced = null
const sources = []
const args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--dry-run') dryRun = true
  else if (args[i] === '--to' || args[i].startsWith('--to=')) {
    forced = args[i] === '--to' ? args[++i] : args[i].slice(5)
    if (!forced || forced.startsWith('--')) stop('--to needs a product name after it, e.g. --to fogger')
  } else if (args[i].startsWith('-')) stop(`Unknown option ${args[i]}. Use --dry-run or --to.`)
  else sources.push(args[i])
}
// npm keeps options for itself if the "--" before them is missing or lost.
if (process.env.npm_config_dry_run) dryRun = true
if (process.env.npm_config_to && !forced)
  stop('npm did not pass --to on. Run it directly: node scripts/import-photos.mjs "folder" --to fogger')
if (sources.length !== 1)
  stop('Give one photo folder, in quotes, e.g. node scripts/import-photos.mjs "E:\\syed\\product photo\\product" --dry-run')

let [source] = sources
// Allow Windows paths when running inside WSL.
if (process.platform === 'linux' && /^[a-z]:[\\/]/i.test(source))
  source = `/mnt/${source[0].toLowerCase()}/${source.slice(3).replaceAll('\\', '/')}`
if (!fs.existsSync(source) || !fs.statSync(source).isDirectory()) stop(`Folder not found: ${source}`)

const slugs = (file) => [...fs.readFileSync(file, 'utf8').matchAll(/^\s+slug: ["']([^"']+)["']/gm)].map((m) => m[1])
const targets = [
  ...slugs('src/data/products.ts').map((slug) => ({ kind: 'products', slug })),
  ...slugs('src/data/services.ts').map((slug) => ({ kind: 'services', slug })),
]
const forcedTarget = forced && targets.find((t) => t.slug === forced)
if (forced && !forcedTarget)
  stop(`"${forced}" is not a product or service. Choose one of:\n${targets.map((t) => t.slug).join('\n')}`)

function* walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(full)
    else if (/\.(jpe?g|png|webp|heic|tiff?)$/i.test(e.name)) yield full
  }
}

const folders = {}
/** What the item's website folder holds, including what this run has added. */
function folder({ kind, slug }) {
  const dir = path.join('public', kind, slug)
  return (folders[slug] ??= { dir, files: fs.existsSync(dir) ? fs.readdirSync(dir) : [] })
}

const done = {}
const repeated = []
const unmatched = []
const failed = []
for (const file of walk(source)) {
  const relative = path.relative(source, file)
  const target = forcedTarget || matchPath(relative, targets)
  if (!target) {
    unmatched.push(relative)
    continue
  }
  try {
    const original = fs.readFileSync(file)
    const code = createHash('sha256').update(original).digest('hex').slice(0, 8)
    const { dir, files } = folder(target)
    if (files.some((f) => f.endsWith(`-${code}.jpg`))) {
      repeated.push(relative)
      continue
    }
    const number = 1 + Math.max(0, ...files.map((f) => Number(f.match(/-(\d+)-[0-9a-f]{8}\.jpg$/)?.[1] ?? 0)))
    const name = `${target.slug}-${number}-${code}.jpg`
    const image = sharp(original).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true })
    const output = await image.toBuffer()
    if (!dryRun) {
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, name), output, { flag: 'wx' })
    }
    files.push(name)
    ;(done[target.slug] ??= []).push(relative)
  } catch (e) {
    failed.push(`${relative}: ${e.message.split('\n')[0]}`)
  }
}

const list = (items) => items.map((f) => `    ${f}`).join('\n')
for (const [slug, files] of Object.entries(done)) console.log(`${slug}\n${list(files)}`)
const total = Object.values(done).flat().length
console.log(`\n${total} photo(s) ${dryRun ? 'would be imported. Nothing was changed.' : 'imported.'}`)
if (total) console.log('These become public on the website. Check that none show people or papers you want to keep private.')
if (repeated.length) console.log(`\nSkipped, already on the website:\n${list(repeated)}`)
if (unmatched.length) console.log(`\nNot matched, so not imported. Rename the file or its folder, or use --to <name>:\n${list(unmatched)}`)
if (failed.length) console.log(`\nCould not be read (save iPhone HEIC photos as JPG first):\n${list(failed)}`)
const missing = targets.filter((t) => t.kind === 'products' && !folder(t).files.length)
if (missing.length) console.log(`\nProducts still without a photo: ${missing.map((t) => t.slug).join(', ')}`)
