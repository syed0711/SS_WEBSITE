// Builds public/ss-agencies-brochure.pdf from the text and photos on the product pages.
// Run after changing a product or a photo: node scripts/build-brochure.mjs
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('@playwright/test')
const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const unquote = (s) => s.slice(1, -1).replace(/\\(.)/g, '$1')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const STR = `('(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*")`

const field = (block, key) => {
  const m = block.match(new RegExp(`\\b${key}:\\s*${STR}`))
  return m ? unquote(m[1]) : ''
}

// Specs live with the quotation list, by product and type name.
const catalogue = Object.fromEntries(
  read('src/data/products.ts')
    .split(/\n    slug: /)
    .slice(1)
    .map((block) => [
      unquote(block.match(new RegExp(`^${STR}`))[1]),
      Object.fromEntries([...block.matchAll(/^      \{ name: .*$/gm)].map(([line]) => [field(line, 'name'), field(line, 'specs')])),
    ]),
)

const listing = read('src/app/products/page.tsx')
const products = listing
  .slice(listing.indexOf('const products'), listing.indexOf('const featuredProducts'))
  .split(/\n\s*\{\s*\n/)
  .slice(1)
  .map((block) => {
    const slug = field(block, 'href').split('/').pop()
    const types = [...read(`src/app/products/${slug}/page.tsx`).matchAll(/\{[^{}]*\bimage:[^{}]*\}/g)]
      .map(([b]) => ({ name: field(b, 'name'), image: field(b, 'image'), text: field(b, 'description'), specs: catalogue[slug]?.[field(b, 'name')] }))
      .filter((t) => t.name && t.image)
    if (types.length < 3) throw new Error(`${slug}: expected at least 3 photos, found ${types.length}`)
    return { slug, name: field(block, 'name'), text: field(block, 'description'), image: field(block, 'image'), types }
  })

const img = (path, width, cls = '') => {
  const bytes = readFileSync(new URL(`public${path}`, root))
  const mime = path.endsWith('.png') ? 'png' : 'jpeg'
  return `<img class="${cls}" data-w="${width}" src="data:image/${mime};base64,${bytes.toString('base64')}" alt="">`
}
const logo = `<img src="data:image/svg+xml;base64,${Buffer.from(read('public/logo.svg')).toString('base64')}" alt="">`

const PER_PAGE = 3
const pages = []
for (let i = 0; i < products.length; i += PER_PAGE) pages.push(products.slice(i, i + PER_PAGE))
const FIRST = 3
const pageOf = (i) => FIRST + Math.floor(i / PER_PAGE)

const header = `<header><span class="brand">${logo}S &amp; S AGENCIES</span><span>From Film to Field</span></header>`
const footer = (n) => `<footer><span>+91 99433 77225 &nbsp;•&nbsp; ssagenciescbe41@gmail.com</span><span>${n}</span></footer>`

const check = `<svg viewBox="0 0 24 24" fill="none" stroke="#2e7d32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`
const reasons = [
  ['10+ Years Experience', 'A decade of expertise in protected cultivation and agri-solutions.'],
  ['MSME Registered', 'Registered in India as a micro, small and medium enterprise (MSME).'],
  ['Pan-India Service', 'Serving farmers and agri-businesses across India with fast delivery.'],
  ['Expert Support', 'Get guidance from our experienced agronomy and tech team.'],
  ['Timely Delivery', 'Reliable logistics ensuring your products reach on time, every time.'],
  ['Installation Support', 'Complete setup and installation assistance for all our products.'],
]
// Services shown on the services page; entries marked `listed: false` are left out.
const services = read('src/data/services.ts')
  .split(/\n  \{\n/)
  .slice(1)
  .filter((block) => !/\n    listed:\s*false/.test(block))
  .map((block) => unquote(block.match(new RegExp(`^    name:\\s*${STR}`))[1]))

const html = `<!doctype html><meta charset="utf-8"><title>S & S Agencies - Product Brochure</title><style>
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,Arial,sans-serif;color:#4b5563;font-size:8.6pt;line-height:1.45;-webkit-print-color-adjust:exact}
h1,h2,h3{color:#111827;letter-spacing:-.02em;line-height:1.15}
img,svg{display:block}
a{color:inherit;text-decoration:none}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;background:#fff;display:flex;flex-direction:column}
.page:last-child{break-after:auto}
header{display:flex;justify-content:space-between;align-items:center;padding:3.5mm 12mm;background:linear-gradient(90deg,#e8f5e9,#fff3e0);border-bottom:1px solid #e5e7eb;font-weight:500}
.brand{display:flex;align-items:center;gap:2.5mm;font-weight:700;color:#2e7d32;font-size:12.5pt;letter-spacing:-.02em}
.brand img{width:9mm;height:9mm}
footer{margin-top:auto;display:flex;justify-content:space-between;padding:3mm 12mm;background:linear-gradient(90deg,#e8f5e9,#fff3e0);font-size:8pt}
main{padding:7mm 12mm 5mm;flex:1;display:flex;flex-direction:column;gap:5mm}
.card{flex:1 1 0;border:1px solid #e5e7eb;border-radius:4mm;padding:4.5mm 5mm;display:flex;flex-direction:column;box-shadow:0 .5mm 1.2mm rgba(0,0,0,.05)}
.card h2{font-size:14pt}
.card>p{margin:1mm 0 3mm;font-size:9pt}
.types{flex:1;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4mm;min-height:0}
.type{display:flex;flex-direction:column;min-height:0}
.type img{width:100%;height:42mm;object-fit:cover;border-radius:2.5mm}
.type h3{font-size:9.4pt;color:#2e7d32;font-weight:600;letter-spacing:0;margin:2mm 0 .6mm}
.type p{font-size:7.8pt;line-height:1.35}
.type .specs{color:#111827;font-weight:600;margin-top:.6mm}
.cover{background:linear-gradient(135deg,#eafff3,#f8fff6 50%,#fffbe6);padding:18mm 16mm}
.cover .brand{font-size:19pt}.cover .brand img{width:17mm;height:17mm}
.pill{display:inline-block;border-radius:99px;padding:1.4mm 4.5mm;font-weight:600;font-size:10pt}
.orange{color:#b45f00;background:#fff3d6}.green{color:#2e7d32;background:#dcefdd}
.cover h1{font-size:43pt;font-weight:800;margin:6mm 0 5mm}
.cover h1 b{color:#2e7d32}
.cover p{font-size:13pt;line-height:1.5;color:#374151;max-width:150mm}
.collage{margin-top:auto;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:88mm 40mm;gap:4mm}
.collage img{width:100%;height:100%;object-fit:cover;border-radius:5mm;border:1.2mm solid #fff;box-shadow:0 1mm 4mm rgba(0,0,0,.15)}
.collage img:first-child{grid-column:1/-1}
.title{font-size:21pt}
.index{display:grid;grid-template-columns:repeat(6,1fr);gap:2.6mm 3mm}
.index img{width:100%;height:19mm;object-fit:cover;border-radius:2mm}
.index span{display:block;font-size:7.2pt;line-height:1.25;font-weight:600;color:#111827;margin-top:1mm;height:6.4mm}
.index i{font-style:normal;font-weight:500;color:#2e7d32}
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:auto}
.why div{background:#f0fdf4;border-radius:3mm;padding:3mm 3.5mm}
.why svg{width:5mm;height:5mm;margin-bottom:1mm}
.why h3{font-size:9pt;letter-spacing:0;margin-bottom:.6mm}
.why p{font-size:7.6pt;line-height:1.35}
.back main{gap:8mm;padding-top:14mm}
.panel{border-radius:6mm;background:linear-gradient(135deg,#e8f5e9,#fff3e0);padding:11mm 12mm;border:1px solid #e5e7eb}
.panel h2{font-size:25pt;margin-bottom:3mm}
.panel p{font-size:11.5pt;line-height:1.5}
.contact{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:8mm}
.contact h3{color:#2e7d32;font-size:11pt;letter-spacing:0;margin-bottom:1.5mm}
.contact p{color:#111827}
.chips{display:flex;flex-wrap:wrap;gap:2.5mm;margin-top:4mm}
.chips span{background:#e6f0e7;color:#2e7d32;font-weight:500;border-radius:1.5mm;padding:1.5mm 3mm;font-size:9.5pt}
.wide{width:100%;height:78mm;object-fit:cover;border-radius:6mm}
</style>
<section class="page cover">
  <span class="brand">${logo}S &amp; S AGENCIES</span>
  <div style="margin-top:16mm"><span class="pill orange">Product Brochure</span></div>
  <h1>Complete Protected-<b>Cultivation</b> Solutions</h1>
  <p>From Film to Field – Expert solutions in shade-nets, mulch films, greenhouse accessories, and polyhouse construction.</p>
  <div style="margin-top:6mm"><span class="pill green">10+ Years of Excellence</span> <span class="pill orange">MSME Registered</span></div>
  <div class="collage">${['greenhouse', 'IMG-20210413-WA0019', 'IMG-20210907-WA0025', 'IMG-20191213-WA0026'].map((f, i) => img(`/images/${f}.jpg`, i ? 700 : 1600)).join('')}</div>
</section>
<section class="page">${header}<main>
  <div><h2 class="title">Our Product Range</h2><p style="font-size:9.5pt;margin-top:1.5mm">A comprehensive selection of high-quality agricultural products designed to enhance productivity and efficiency in modern farming operations.</p></div>
  <div class="index">${products.map((p, i) => `<a href="#${p.slug}">${img(p.image, 330)}<span>${esc(p.name)} <i>p.${pageOf(i)}</i></span></a>`).join('')}</div>
  <div class="why">${reasons.map(([h, t]) => `<div>${check}<h3>${h}</h3><p>${t}</p></div>`).join('')}</div>
</main>${footer(2)}</section>
${pages.map((group, n) => `<section class="page">${header}<main>${group.map((p) => `<article class="card" id="${p.slug}"><h2>${esc(p.name)}</h2><p>${esc(p.text)}</p><div class="types">${p.types.map((t) => `<div class="type">${img(t.image, 640)}<h3>${esc(t.name)}</h3><p>${esc(t.text)}</p>${t.specs ? `<p class="specs">${esc(t.specs)}</p>` : ''}</div>`).join('')}</div></article>`).join('')}</main>${footer(FIRST + n)}</section>`).join('')}
<section class="page back">${header}<main>
  ${img('/images/IMG-20210413-WA0019.jpg', 1500, 'wide')}
  <div class="panel"><h2>Get a quotation</h2><p>Tell us the product, size and quantity you need, and we will send you a quotation.</p>
    <div class="contact">
      <div><h3>Phone</h3><p><a href="tel:+919943377225">+91 99433 77225</a></p><h3 style="margin-top:5mm">Email</h3><p><a href="mailto:ssagenciescbe41@gmail.com">ssagenciescbe41@gmail.com</a></p></div>
      <div><h3>Address</h3><p>__ADDRESS__</p></div>
    </div></div>
  <div><h2 class="title" style="font-size:16pt">Our Services</h2><div class="chips">${services.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>
</main>${footer(FIRST + pages.length)}</section>`

const address = [...read('src/app/terms/page.tsx').matchAll(/<p>([^<]+)<\/p>/g)].map((m) => m[1])
const start = address.findIndex((l) => l.startsWith('No.5/19'))
const end = address.findIndex((l) => l.startsWith('Phone:'))
if (start < 0 || end <= start) throw new Error('Address not found on the terms page')

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const page = await browser.newPage()
await page.setContent(html.replace('__ADDRESS__', address.slice(start, end).join('<br>')), { waitUntil: 'load' })
// Shrink the photos to print size so the PDF stays small enough to email.
await page.evaluate(async () => {
  for (const el of document.querySelectorAll('img[data-w]')) {
    await el.decode()
    const width = Math.min(Number(el.dataset.w), el.naturalWidth)
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round((el.naturalHeight * width) / el.naturalWidth)
    canvas.getContext('2d').drawImage(el, 0, 0, canvas.width, canvas.height)
    el.src = canvas.toDataURL('image/jpeg', 0.72)
    await el.decode()
  }
  await document.fonts.ready
})
const overflow = await page.$$eval('.page, .card', (els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1).length)
if (overflow) throw new Error(`${overflow} brochure sections overflow`)
await page.pdf({ path: new URL('public/ss-agencies-brochure.pdf', root).pathname, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true })
await browser.close()
console.log(`Brochure built: ${products.length} products, ${FIRST + pages.length} pages`)
