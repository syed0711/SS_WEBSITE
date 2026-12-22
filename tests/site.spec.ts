import fs from 'node:fs'
import { expect, test } from '@playwright/test'
import { posts } from '../src/data/posts'
import { categories, getProduct, products } from '../src/data/products'
import { services } from '../src/data/services'

test('catalogue data is consistent', () => {
  for (const list of [products, services, posts]) expect(new Set(list.map((x) => x.slug)).size).toBe(list.length)
  for (const c of categories) expect(getProduct(c.cover), c.id).toBeTruthy()
  for (const x of [...services, ...posts]) for (const slug of x.products) expect(getProduct(slug), `${x.slug}: ${slug}`).toBeTruthy()
  for (const x of [...services, ...posts]) if (x.image) expect(fs.existsSync(`public${x.image}`), x.image).toBe(true)
})

test('every page in the sitemap works, and every internal link resolves', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  expect(paths.length).toBe(8 + products.length + services.length + posts.length)
  const links = new Set<string>()
  const titles = new Map<string, string>()
  for (const path of paths) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
    const html = await res.text()
    expect(html.match(/<h1/g)?.length, `${path} has one h1`).toBe(1)
    const title = html.match(/<title>(.*?)<\/title>/)![1]
    expect(titles.get(title), `${path} shares its title`).toBeUndefined()
    titles.set(title, path)
    for (const [, href] of html.matchAll(/href="(\/[^"#]*)"/g)) if (!href.startsWith('/_next')) links.add(href.split('?')[0])
  }
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200)
})

test('no broken images in the catalogue', async ({ page }) => {
  await page.goto('/products')
  const images = page.locator('main img')
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0)
  }
})

test('catalogue filters by category and search together', async ({ page }) => {
  await page.goto('/products?category=climate')
  await expect(page.getByText('5 products')).toBeVisible()
  await page.getByLabel('Search products').fill('fan')
  await page.getByRole('button', { name: 'All', exact: true }).click()
  await expect(page.getByLabel('Search products')).toHaveValue('fan')
  await expect(page).toHaveURL(/\/products\?q=fan$/)
  await page.getByRole('link', { name: /Axial Fan/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Axial Fan')
  await page.goBack()
  await expect(page.getByLabel('Search products')).toHaveValue('fan')
  for (const [word, product] of [['cocopeat', 'Coco Peat'], ['zigzag', 'Zig Zag Spring'], ['growbags', 'HDPE Grow Bags'], ['protray', 'Seedling Tray'], ['foggers', 'Fogger'], ['tomatoes', 'Mulch Films'], ['130 gsm', 'Shade Nets']]) {
    await page.getByLabel('Search products').fill(word)
    await expect(page.locator('main').getByRole('heading', { name: product, exact: true }), word).toBeVisible()
  }
  await page.getByLabel('Search products').fill('zzzz')
  await page.getByRole('button', { name: 'Show all products' }).click()
  await expect(page.getByText(`${products.length} products`, { exact: true })).toBeVisible()
})

test('quote list: add, keep after reload, edit and send', async ({ page }) => {
  let sent: Record<string, unknown> = {}
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.goto('/products/shade-nets')
  await page.getByLabel('Type').selectOption('75% Shade')
  await page.getByLabel('Quantity').fill('200')
  await page.getByRole('button', { name: 'Add to quote list' }).click()
  await expect(page.getByTestId('quote-count').first()).toContainText('1')
  await page.getByRole('link', { name: 'View your quote list' }).click()
  await expect(page).toHaveURL(/\/quote-cart$/)
  await page.reload()
  await page.getByLabel('Add a product').selectOption('dripper')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await expect(page.getByRole('list', { name: 'Quote list' }).getByRole('listitem')).toHaveCount(2)
  await page.getByRole('button', { name: 'Remove Dripper' }).click()

  await page.getByRole('button', { name: 'Request quotation' }).click()
  await expect(page.getByText('Enter your name.')).toBeVisible()
  await expect(page.locator('#name')).toBeFocused()
  await page.getByLabel('Name', { exact: true }).fill('Test Farmer')
  await page.getByLabel('Phone').fill('98765 43210')
  await page.getByRole('button', { name: 'Request quotation' }).click()
  await expect(page.getByText('Quote request sent')).toBeVisible()
  expect(sent.items).toEqual([{ product: 'Shade Nets', option: '75% Shade', quantity: '200 sq m' }])
  await expect(page.getByTestId('quote-count')).toHaveCount(0)
})

test('tapping send before the page is ready never puts details in the address bar', async ({ page }) => {
  await page.route('**/*.js*', async (route) => {
    await new Promise((r) => setTimeout(r, 1500))
    await route.continue().catch(() => {})
  })
  await page.goto('/contact', { waitUntil: 'commit' })
  await page.locator('#name').fill('Test Farmer')
  const button = page.getByRole('button', { name: 'Send message' })
  await expect(button).toBeDisabled()
  await page.locator('#name').press('Enter')
  await expect(button).toBeEnabled()
  expect(new URL(page.url()).search).toBe('')
  await expect(page.locator('#name')).toHaveValue('Test Farmer')
  for (const form of await page.locator('form').all()) await expect(form).toHaveAttribute('method', 'post')
})

test('a list sent in one tab does not come back in another', async ({ context }) => {
  const [a, b] = [await context.newPage(), await context.newPage()]
  await a.goto('/products/fogger')
  await a.getByRole('button', { name: 'Add to quote list' }).click()
  await b.goto('/quote-cart')
  await b.getByRole('button', { name: /Remove Fogger/ }).click()
  await expect(a.getByTestId('quote-count')).toHaveCount(0)
})

test('damaged or outdated saved lists are cleaned up', async ({ page }) => {
  await page.goto('/quote-cart')
  await page.evaluate(() => localStorage.setItem('ss-quote-list', JSON.stringify([
    null, 5, { slug: 'fogger' }, { slug: 'old-product', option: '', quantity: '1', unit: 'pcs' },
    { slug: 'shade-nets', option: 'Gone type', quantity: '10', unit: 'sq m' },
  ])))
  await page.reload()
  const items = page.getByRole('list', { name: 'Quote list' }).getByRole('listitem')
  await expect(items).toHaveCount(1)
  await expect(items.getByLabel('Type')).toHaveValue('')
  await expect(page.getByTestId('quote-count').first()).toContainText('1')
})

test('quantities: blank is allowed, zero or less is not, repeats are announced', async ({ page }) => {
  let sent: Record<string, unknown> = {}
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.goto('/products/shade-nets')
  const add = page.getByRole('button', { name: 'Add to quote list' })
  await page.getByLabel('Quantity').fill('200')
  await add.click()
  await page.getByLabel('Quantity').fill('')
  await add.click()
  await expect(page.getByText('35% Shade is already in your quote list.')).toBeVisible()
  await page.getByLabel('Quantity').fill('50')
  await add.click()
  await expect(page.getByText('35% Shade changed from 200 sq m to 50 sq m.')).toBeVisible()
  await page.getByRole('link', { name: 'View your quote list' }).click()
  await page.locator('#name').fill('Test Farmer')
  await page.locator('#phone').fill('9876543210')
  await page.locator('#line-0-o').focus()
  await page.locator('#line-0-o').selectOption('50% Shade')
  await expect(page.locator('#line-0-o')).toBeFocused()
  await page.locator('#line-0-o').selectOption('35% Shade')
  await page.locator('#line-0-q').fill('-5')
  await page.getByRole('button', { name: 'Request quotation' }).click()
  await expect(page.getByText('Enter a quantity above zero')).toBeVisible()
  await page.locator('#line-0-q').fill('')
  await page.getByRole('button', { name: 'Request quotation' }).click()
  await expect(page.getByText('Quote request sent')).toBeVisible()
  expect(sent.items).toEqual([{ product: 'Shade Nets', option: '35% Shade', quantity: 'quantity not given' }])
})

test('a failed send keeps the message and offers phone and email', async ({ page }) => {
  await page.route('**/api/send-email', (route) => route.fulfill({ status: 503, json: { success: false } }))
  await page.goto('/contact')
  await page.getByLabel('Name', { exact: true }).fill('Test Farmer')
  await page.getByLabel('Phone').fill('9876543210')
  await page.getByLabel('How can we help?').fill('Need shade net')
  await page.getByRole('button', { name: 'Send message' }).click()
  const link = page.getByRole('link', { name: 'Send it from your email app' })
  await expect(link).toBeVisible()
  await page.getByLabel('How can we help?').fill('Need shade net and rope')
  await link.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()))
  await link.click()
  await expect(link).toHaveAttribute('href', /Need%20shade%20net%20and%20rope/)
})

test('consultation dialog opens with the service chosen', async ({ page }) => {
  await page.route('**/api/send-email', (route) => route.fulfill({ json: { success: true } }))
  await page.goto('/services/mist-chamber')
  await page.getByRole('button', { name: 'Book a free consultation' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByLabel('Service')).toHaveValue('Mist Chamber')
  await dialog.getByLabel('Name', { exact: true }).fill('Test Farmer')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await page.getByRole('button', { name: 'Book a free consultation' }).click()
  await expect(dialog.getByLabel('Name', { exact: true })).toHaveValue('Test Farmer')
  await dialog.getByLabel('Phone').fill('9876543210')
  await dialog.getByRole('button', { name: 'Request consultation' }).click()
  await expect(dialog.getByText('Request sent')).toBeVisible()
})

test('email API rejects bad input and other websites', async ({ request }) => {
  const post = (data: unknown) => request.post('/api/send-email', { data: data as object })
  expect((await post({ formType: 'Other', name: 'A', phone: '9876543210' })).status()).toBe(400)
  expect((await post({ formType: 'Contact', name: '', phone: '1', message: 'x' })).status()).toBe(400)
  expect((await post({ formType: 'Contact', name: 'A', phone: '9876543210', email: 'a@b.com\r\nBcc: x', message: 'x' })).status()).toBe(400)
  expect((await post({ formType: 'Quote request', name: 'A', phone: '9876543210', items: [] })).status()).toBe(400)
  const good = { formType: 'Contact', name: 'A', phone: '9876543210', message: 'x' }
  expect((await request.post('/api/send-email', { data: good, headers: { origin: 'https://evil.example' } })).status()).toBe(403)
  expect((await request.post('/api/send-email', { data: JSON.stringify(good), headers: { 'content-type': 'text/plain' } })).status()).toBe(415)
  expect((await post({ ...good, message: 'x'.repeat(200_000) })).status()).toBe(413)
})

test('mobile: menu works and nothing scrolls sideways', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  for (const path of ['/', '/products', '/products/pond-liners', '/services/automation', '/blog/modern-hydroponics-guide', '/quote-cart', '/contact']) {
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0)
  }
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('brochure is a PDF', async ({ request }) => {
  const res = await request.get('/ss-agencies-brochure.pdf')
  expect(res.headers()['content-type']).toContain('pdf')
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
})
