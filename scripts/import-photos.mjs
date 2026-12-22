// Imports product photos into the website.
//
//   node scripts/import-photos.mjs "E:\syed\product photo\product" --dry-run   (only shows the matches)
//   node scripts/import-photos.mjs "E:\syed\product photo\product"
//   node scripts/import-photos.mjs "E:\some folder" --to fogger                (puts everything in one product)
//
// Each photo replaces the drawing of one product or service. Real photos already on
// the website are never replaced. Photos are turned upright, resized and compressed,
// and location data is removed. The originals are never changed.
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

const pages = (kind) =>
  fs.readdirSync(`src/app/${kind}`, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => ({ kind, slug: e.name }))
const targets = [...pages('products'), ...pages('services')]
// Items that still show a drawing.
const listFile = 'scripts/drawings.json'
const drawings = JSON.parse(fs.readFileSync(listFile, 'utf8'))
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

const done = {}
const spare = []
const unmatched = []
const failed = []
for (const file of walk(source)) {
  const relative = path.relative(source, file)
  const target = forcedTarget || matchPath(relative, targets)
  if (!target) {
    unmatched.push(relative)
    continue
  }
  const { kind, slug } = target
  if (!drawings[kind].includes(slug)) {
    spare.push(`${relative}  (${slug})`)
    continue
  }
  try {
    const output = await sharp(file).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
    drawings[kind] = drawings[kind].filter((s) => s !== slug)
    if (!dryRun) {
      fs.writeFileSync(path.join('public', kind, slug, 'main.jpg'), output)
      fs.writeFileSync(listFile, JSON.stringify(drawings, null, 2) + '\n')
    }
    done[slug] = relative
  } catch (e) {
    failed.push(`${relative}: ${e.message.split('\n')[0]}`)
  }
}

const list = (items) => items.map((f) => `    ${f}`).join('\n')
for (const [slug, file] of Object.entries(done)) console.log(`${slug}  <-  ${file}`)
const total = Object.keys(done).length
console.log(`\n${total} photo(s) ${dryRun ? 'would be imported. Nothing was changed.' : 'imported.'}`)
if (total) console.log('These become public on the website. Check that none show people or papers you want to keep private.')
if (spare.length) console.log(`\nNot used, because the website already has a photo for these:\n${list(spare)}`)
if (unmatched.length) console.log(`\nNot matched, so not imported. Rename the file or its folder, or use --to <name>:\n${list(unmatched)}`)
if (failed.length) console.log(`\nCould not be read (save iPhone HEIC photos as JPG first):\n${list(failed)}`)
const left = [...drawings.products, ...drawings.services]
if (left.length) console.log(`\nStill showing a drawing: ${left.join(', ')}`)
