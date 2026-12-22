import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import nodemailer from 'nodemailer'
import sharp from 'sharp'
import { matchPath } from '../scripts/match-photo.mjs'
import { products } from '../src/data/products'
import { services } from '../src/data/services'
import { validateEnquiry } from '../src/lib/enquiry'
import { buildMail, parseEnquiry } from '../src/lib/enquiry-mail'
import { overLimit } from '../src/lib/rate-limit'

const base = { formType: 'Quote request', name: 'Kumar', phone: '98765 43210', items: [{ product: 'Fogger', option: 'Low Pressure', quantity: '20 pcs' }] }

test('email reaches the owner with everything the customer typed', async () => {
  const mail = buildMail(parseEnquiry({ ...base, email: 'k@example.com', message: 'Line 1\nவணக்கம்', details: { Company: 'KK Farms' } })!, { user: 'from@example.com', receiver: 'owner@example.com' })
  expect(mail.to).toBe('owner@example.com')
  expect(mail.replyTo).toEqual({ name: 'Kumar', address: 'k@example.com' })
  expect(mail.subject).toBe('Quote request from Kumar')
  for (const part of ['Kumar', '98765 43210', 'k@example.com', 'KK Farms', '- Fogger (Low Pressure): 20 pcs', 'Line 1\nவணக்கம்']) expect(mail.text).toContain(part)
  expect(buildMail(parseEnquiry(base)!, { user: 'from@example.com' }).to).toBe('from@example.com')
})

test('hostile names cannot add email headers or recipients', async () => {
  const mail = buildMail(parseEnquiry({ ...base, name: 'A\r\nBcc: x@evil.example\r\n\r\n<b>' })!, { user: 'from@example.com', receiver: 'owner@example.com' })
  const { envelope, message } = await nodemailer.createTransport({ streamTransport: true, buffer: true }).sendMail(mail)
  expect(envelope.to).toEqual(['owner@example.com'])
  expect(message.toString().split(/\r?\n\r?\n/)[0]).not.toMatch(/^bcc:/im)
})

test('suspected spam is marked, and cut text says so', () => {
  const e = parseEnquiry({ ...base, suspicious: true, message: 'x'.repeat(6000), items: Array(205).fill(base.items[0]) })!
  const mail = buildMail(e, { user: 'a@example.com' })
  expect(mail.subject).toContain('[Possible spam]')
  expect(mail.text).toContain('[cut, 1000 more characters]')
  expect(mail.text).toContain('5 more items not shown')
})

test('odd input is refused without crashing', () => {
  for (const bad of [null, 1, 'x', [], {}, { formType: 'Other' }]) expect(parseEnquiry(bad)).toBeNull()
  const e = parseEnquiry({ formType: 'Quote request', name: {}, phone: [], items: [null, 1, { product: {} }], details: [1] })!
  expect(Object.keys(validateEnquiry(e)).sort()).toEqual(['items', 'name', 'phone'])
  const two = validateEnquiry(parseEnquiry({ ...base, phone: '98765 43210, 94433 12345 (after 6pm, ask for my son Kumar)' })!)
  expect(two).toEqual({})
  expect(validateEnquiry(parseEnquiry({ ...base, email: 'a@b.co;x' })!).email).toBeTruthy()
})

test('rate limit stops a flood and then recovers', () => {
  const results = Array.from({ length: 25 }, () => overLimit('1.2.3.4', 1000))
  expect(results.filter(Boolean)).toHaveLength(5)
  expect(overLimit('5.6.7.8', 1000)).toBe(false)
  expect(overLimit('1.2.3.4', 1000 + 11 * 60 * 1000)).toBe(false)
})

const targets = [...products.map((p) => ({ kind: 'products', slug: p.slug })), ...services.map((s) => ({ kind: 'services', slug: s.slug }))]

test('photo names go to the right product, or to nothing', () => {
  const expected: Record<string, string | null> = {
    'Shade Net/IMG_1.jpg': 'shade-nets', 'shadenet 50%.jpg': 'shade-nets', 'Greenhouse shade net.jpg': 'shade-nets',
    'Shade Net Rope.jpg': 'shade-net-stitching-rope', 'Shadenet Thread/1.jpg': 'shade-net-stitching-rope',
    'Shade net house/1.jpg': 'shade-net-house', 'Polyhouse/1.jpg': 'polyhouse-construction', 'Green House/1.jpg': 'green-house',
    'Black & White Poly Bag.jpg': 'rectangular-poly-bag-bw', 'BW Grow Bag.jpg': 'bw-grow-bags', 'Black White Grow Bag/1.jpg': 'bw-grow-bags', 'Poly Bag.jpg': 'nursery-bags',
    'CocoPeat 5kg.jpg': 'coco-peat', 'Coir rope.jpg': null, 'Spotlight fan.jpg': null, 'Green house fan.jpg': null, 'potato farm.jpg': null,
    'Mist chamber fogger.jpg': 'fogger', 'Mist Chamber/1.jpg': 'mist-chamber', 'mist chamber sheet.jpg': 'mist-chamber-sheet',
    'Honeycomb.jpg': 'honey-comb-cooling-pad', 'Honey Comb Pad/2.jpg': 'honey-comb-cooling-pad', 'Azola bed.jpg': 'azolla-beds',
    'Insect proof.jpg': 'insect-proof-net', 'Spring.jpg': 'zig-zag-spring', 'Zigzag spring.jpg': 'zig-zag-spring', 'Decorative bags/1.jpg': 'decorative-grow-bag',
    'Banana Skirting Bag.jpg': 'banana-bunch-cover', 'Fruit bag.jpg': 'fruit-cover', 'Hydroponics/tray.jpg': 'hydroponics-tray', 'Hydroponic/net cups/a.jpg': 'hydroponics-accessories',
    'Aluminium channel.jpg': 'aluminum-channel', 'Vermicompost.jpg': 'vermi-compost', 'vermi bed.jpg': 'vermi-bed', 'HDPE grow bag roll.jpg': 'hdpe-grow-bag-roll',
    'Green grow bag.jpg': 'hdpe-grow-bags', 'biodegradable mulch.jpg': 'bio-degradable-mulch-film', 'Mulching sheet.jpg': 'mulch-films', 'UV sheet.jpg': 'uv-polyhouse-film',
    'Exhaust Fan 50 inch.jpg': 'industrial-exhaust-fan', 'Drip.jpg': 'dripper', 'pots.jpg': 'plastic-pots', 'Pro Trays/98.jpg': 'seedling-tray', 'Solar dryer/1.jpg': 'solar-dryer', 'misc/IMG_001.jpg': null,
  }
  for (const [name, slug] of Object.entries(expected)) expect(matchPath(name, targets)?.slug ?? null, name).toBe(slug)
  for (const t of targets) expect(matchPath(`${t.slug}/1.jpg`, targets)?.slug, t.slug).toBe(t.slug)
})

test('photo import keeps every photo, hides names and never overwrites', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'photos-'))
  try {
    const src = path.join(dir, 'in', 'Fogger')
    const site = path.join(dir, 'site')
    fs.mkdirSync(src, { recursive: true })
    fs.mkdirSync(path.join(site, 'public/products/fogger'), { recursive: true })
    fs.cpSync('src/data', path.join(site, 'src/data'), { recursive: true })
    fs.writeFileSync(path.join(site, 'public/products/fogger/main.jpg'), 'original')
    const names = ['1.jpg', '1.png', 'Photo (1).jpg', 'main.jpg', 'Mr Ravi.jpg']
    for (const [i, name] of names.entries())
      await sharp({ create: { width: 60, height: 40, channels: 3, background: { r: i * 40, g: 90, b: 60 } } }).toFile(path.join(src, name))
    const script = path.resolve('scripts/import-photos.mjs')
    const env = { ...process.env, npm_config_dry_run: '', npm_config_to: '' }
    const run = (args: string[], extra = {}) => spawnSync(process.execPath, [script, ...args], { cwd: site, env: { ...env, ...extra }, encoding: 'utf8' })
    const files = () => fs.readdirSync(path.join(site, 'public/products/fogger')).sort()
    const input = path.join(dir, 'in')

    run([input, '--dry-run'])
    run([input], { npm_config_dry_run: 'true' })
    for (const bad of [[input, '--dryrun'], [input, '--to'], [input, '--to=nothing'], [input, 'fogger'], []]) expect(run(bad).status, bad.join(' ')).toBe(1)
    expect(files()).toEqual(['main.jpg'])

    execFileSync(process.execPath, [script, input], { cwd: site, env })
    expect(files()).toHaveLength(names.length + 1)
    expect(files().join()).not.toMatch(/ravi/i)
    expect(fs.readFileSync(path.join(site, 'public/products/fogger/main.jpg'), 'utf8')).toBe('original')
    expect(run([input]).stdout).toContain('already on the website')
    expect(files()).toHaveLength(names.length + 1)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
