// Prints the /brochure page to public/ss-agencies-brochure.pdf.
// Run `npm run build` first, then `npm run brochure`.
import { spawn } from 'node:child_process'
import { chromium } from '@playwright/test'

const PORT = 3217
const url = `http://localhost:${PORT}/brochure`
const isUp = () => fetch(url).then((r) => r.ok, () => false)
if (await fetch(url).then(() => true, () => false)) {
  console.error(`Port ${PORT} is already in use. Close the program using it and try again.`)
  process.exit(1)
}

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], { stdio: 'inherit' })
let browser
try {
  for (let i = 0; !(await isUp()); i++) {
    if (server.exitCode !== null || i > 60) throw new Error('The site did not start. Did you run `npm run build`?')
    await new Promise((r) => setTimeout(r, 500))
  }
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
  const page = await browser.newPage({ viewport: { width: 820, height: 1120 }, deviceScaleFactor: 2 })
  // Ask for JPEG: Chrome stores WebP images uncompressed in PDFs, which makes a huge file.
  await page.route('**/_next/image*', (r) => r.continue({ headers: { ...r.request().headers(), accept: 'image/jpeg' } }))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode() })))
  await page.pdf({ path: 'public/ss-agencies-brochure.pdf', printBackground: true, preferCSSPageSize: true })
  console.log('Saved public/ss-agencies-brochure.pdf')
} finally {
  await browser?.close()
  server.kill()
}
