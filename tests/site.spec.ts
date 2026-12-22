import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import nodemailer from 'nodemailer'
import sharp from 'sharp'
import { matchPath } from '../scripts/match-photo.mjs'
import catalogue from '../src/data/catalogue.json'
import { buildMail } from '../src/lib/enquiry-mail'

const services = fs.readdirSync('src/app/services', { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
const pages = ['/', '/products', '/services', '/about', '/blog', '/contact', '/quote-cart', '/terms', ...catalogue.map((p) => `/products/${p.slug}`), ...services.map((s) => `/services/${s}`)]

for (const half of [0, 1])
  test(`every page loads with all its pictures (${half + 1})`, async ({ page }) => {
    test.setTimeout(90_000)
    const problems: string[] = []
    page.on('pageerror', (e) => problems.push(`${page.url()} ${e.message}`))
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()} on ${page.url()}`) })
    for (const url of pages.filter((_, i) => i % 2 === half)) {
      expect((await page.goto(url))?.status(), url).toBe(200)
      const broken = await page.evaluate(async () => {
        const images = [...document.images]
        images.forEach((i) => { i.loading = 'eager' })
        await Promise.all(images.map((i) => i.decode().catch(() => {})))
        return images.filter((i) => !i.naturalWidth).map((i) => i.src)
      })
      expect(broken, url).toEqual([])
    }
    expect(problems).toEqual([])
  })

test('phones: service pictures are visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const s of services) {
    await page.goto(`/services/${s}`)
    const box = await page.locator('main img').boundingBox()
    expect(box!.width, s).toBeGreaterThan(250)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), s).toBe(390)
  }
})

test('the home page is complete without waiting for scripts', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('Why Choose S &amp; S Agencies?')
  expect(html).not.toContain('Loading...')
})

test('no link inside the site is dead', async ({ page, request }) => {
  const links = new Set<string>()
  for (const url of ['/', '/products', '/services', '/about', '/blog', '/contact', '/products/fogger']) {
    await page.goto(url)
    for (const h of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')!))) links.add(h)
  }
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200)
})

test('the brochure button downloads the PDF', async ({ page }) => {
  await page.goto('/products')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: /brochure/i }).click()
  expect(fs.readFileSync(await (await download).path()).subarray(0, 5).toString()).toBe('%PDF-')
})

test('contact form: works without a last name and shows the phone number if sending fails', async ({ page }) => {
  let sent: Record<string, unknown> = {}
  let works = false
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ status: works ? 200 : 502, json: { success: works } })
  })
  await page.goto('/contact')
  await page.locator('[name=firstName]').fill('Kumar')
  await page.locator('[name=email]').fill('k@example.com')
  await page.locator('[name=phone]').fill('9876543210')
  await page.locator('[name=message]').fill('Need shade net')
  const send = page.locator('form button[type=submit]')
  await send.click()
  await expect(page.getByText(/or call us on \+91 99433 77225/)).toBeVisible()
  await expect(page.locator('[name=message]')).toHaveValue('Need shade net')
  works = true
  await send.click()
  await expect(page.locator('[name=message]')).toHaveValue('')
  expect(sent.name).toBe('Kumar')
})

test('sending before the page is ready never puts details in the address bar', async ({ page }) => {
  await page.route('**/*.js*', async (route) => {
    await new Promise((r) => setTimeout(r, 1500))
    await route.continue().catch(() => {})
  })
  await page.goto('/contact', { waitUntil: 'commit' })
  await page.locator('[name=firstName]').fill('Kumar')
  const send = page.locator('form button[type=submit]')
  await expect(send).toBeDisabled()
  await page.locator('[name=firstName]').press('Enter')
  await expect(send).toBeEnabled()
  expect(new URL(page.url()).search).toBe('')
})

test('every product can be quoted, and the cart reaches the email', async ({ page }) => {
  let sent: Record<string, unknown> = {}
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.goto('/quote-cart')
  await page.getByRole('button', { name: 'Choose a category' }).click()
  for (const p of catalogue) await expect(page.getByRole('button', { name: p.name, exact: true }).first(), p.name).toBeAttached()
  await page.getByRole('button', { name: 'Fogger', exact: true }).click()
  await page.getByRole('button', { name: 'Choose a product' }).click()
  await page.getByRole('button', { name: /Fogger - High Pressure/ }).click()
  await page.getByRole('button', { name: 'Add to Cart' }).click()
  await page.locator('[name=name]').fill('Kumar')
  await page.locator('[name=email]').fill('k@example.com')
  await page.locator('[name=phone]').fill('9876543210')
  await page.getByRole('button', { name: 'Personal Use' }).click()
  await page.getByRole('button', { name: 'Request Quote' }).click()
  await expect.poll(() => sent.formType).toBe('Quote Request')
  expect(buildMail(sent, { user: 'a@example.com' })!.text).toContain('- Fogger - High Pressure: Qty 1')
})

test('emails carry every answer, and hostile names cannot add recipients', async () => {
  const mail = buildMail(
    { formType: 'Book Consultation', name: 'A\r\nBcc: x@evil.example', email: 'k@example.com', phone: '98765 43210', service: 'Automation', date: '2027-01-05', time: '10:30 AM', mode: 'Zoom', message: 'x'.repeat(6000) },
    { user: 'from@example.com', receiver: 'owner@example.com' }
  )!
  for (const part of ['98765 43210', 'Automation', '2027-01-05', '10:30 AM', 'Zoom', '[cut, 1000 more characters]']) expect(mail.text).toContain(part)
  const { envelope, message } = await nodemailer.createTransport({ streamTransport: true, buffer: true }).sendMail(mail)
  expect(envelope.to).toEqual(['owner@example.com'])
  expect(message.toString().split(/\r?\n\r?\n/)[0]).not.toMatch(/^bcc:/im)
  for (const bad of [null, 1, 'x', [], {}, { formType: 'Other', name: 'A', phone: '1' }, { formType: 'Contact Us', name: {}, phone: [] }]) expect(buildMail(bad, { user: 'a@example.com' })).toBeNull()
})

test('email API refuses bad input, other websites and floods', async ({ request }) => {
  const good = { formType: 'Contact Us', name: 'A', phone: '9876543210', message: 'x' }
  const headers = { 'x-forwarded-for': `test-${Date.now()}` }
  const post = (data: object, extra = {}) => request.post('/api/send-email', { data, headers: { ...headers, ...extra } }).then((r) => r.status())
  expect(await post({})).toBe(400)
  expect(await post(good, { origin: 'https://evil.example' })).toBe(403)
  expect(await post({ ...good, message: 'x'.repeat(200_000) })).toBe(413)
  const codes = []
  for (let i = 0; i < 22; i++) codes.push(await post(good))
  expect(codes.filter((c) => c === 429)).toHaveLength(2)
})

test('photo names go to the right product, or to nothing', () => {
  const targets = [...catalogue.map((p) => ({ kind: 'products', slug: p.slug })), ...services.map((slug) => ({ kind: 'services', slug }))]
  const expected: Record<string, string | null> = {
    'Shade Net/IMG_1.jpg': 'shade-nets', 'Shade Net Rope.jpg': 'shade-net-stitching-rope', 'Shade net house/1.jpg': 'shade-net-house',
    'CocoPeat 5kg.jpg': 'coco-peat', 'Coir rope.jpg': null, 'Mist chamber fogger.jpg': 'fogger', 'Azola bed.jpg': 'azolla-beds',
    'Black White Grow Bag/1.jpg': 'bw-grow-bags', 'Green grow bag.jpg': 'hdpe-grow-bags', 'biodegradable mulch.jpg': 'bio-degradable-mulch-film',
    'Hydroponics/tray.jpg': 'hydroponics-tray', 'Drip.jpg': 'dripper', 'pots.jpg': 'plastic-pots', 'potato farm.jpg': null, 'misc/IMG_001.jpg': null,
  }
  for (const [name, slug] of Object.entries(expected)) expect(matchPath(name, targets)?.slug ?? null, name).toBe(slug)
  for (const t of targets) expect(matchPath(`${t.slug}/1.jpg`, targets)?.slug, t.slug).toBe(t.slug)
})

test('photo import replaces drawings only, never a real photo', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'photos-'))
  try {
    const site = path.join(dir, 'site')
    for (const d of ['src/app/products', 'src/app/services', 'public/products', 'public/services', 'scripts']) fs.cpSync(d, path.join(site, d), { recursive: true })
    fs.writeFileSync(path.join(site, 'scripts/drawings.json'), JSON.stringify({ products: ['fogger'], services: [] }))
    const input = path.join(dir, 'in')
    fs.mkdirSync(input)
    for (const n of ['Fogger 1.jpg', 'Fogger 2.png', 'Axial fan.jpg']) await sharp({ create: { width: 60, height: 40, channels: 3, background: '#285a3c' } }).toFile(path.join(input, n))
    const run = (...args: string[]) => spawnSync(process.execPath, [path.resolve('scripts/import-photos.mjs'), ...args], { cwd: site, encoding: 'utf8' })
    const read = (slug: string) => fs.readFileSync(path.join(site, `public/products/${slug}/main.jpg`)).toString('base64')
    const before = [read('fogger'), read('axial-fan')]
    expect(run(input, '--dry-run').status).toBe(0)
    expect(run(input, '--dryrun').status).toBe(1)
    expect([read('fogger'), read('axial-fan')]).toEqual(before)
    expect(run(input).stdout).toContain('1 photo(s) imported')
    expect(read('fogger')).not.toBe(before[0])
    expect(read('axial-fan')).toBe(before[1])
    expect(run(input).stdout).toContain('0 photo(s) imported')
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
