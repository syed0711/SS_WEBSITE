import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });

// The server resizes each photo the first time it is requested, which can be slow.
const FIRST_LOAD = { timeout: 25_000 };

const pages = [
  '/',
  '/products',
  '/services',
  '/about',
  '/contact',
  '/quote-cart',
  '/terms',
  '/services/polyhouse-construction',
  '/products/shade-nets',
  '/products/hydroponics-accessories',
];

for (const url of pages) {
  test(`${url} fits a phone screen and loads its photos`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto(url);
    // 320px is the narrowest phone still in use.
    for (const width of [360, 320]) {
      await page.setViewportSize({ width, height: 740 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      // Photos must not be cut off by the edge of the screen.
      const cut = await page.locator('main img, article img').evaluateAll(
        (imgs, w) =>
          imgs.filter((i) => i.getBoundingClientRect().right > w || i.getBoundingClientRect().left < 0).length,
        width,
      );
      expect(cut).toBe(0);
    }
    for (const img of await page.locator('img:visible').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth), FIRST_LOAD).toBeGreaterThan(0);
    }
  });
}

test('typed text can be read on a phone in dark mode', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const url of ['/quote-cart', '/contact']) {
    await page.goto(url);
    const colors = await page
      .locator('input:not([type=radio]):visible, textarea:visible')
      .evaluateAll((els) => els.map((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]));
    expect(colors.length).toBeGreaterThan(3);
    for (const [text, background] of colors) {
      expect(text).toBe('rgb(17, 24, 39)');
      expect(background).toBe('rgb(255, 255, 255)');
    }
  }
});

test('the menu closes, and opens the quotation page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open main menu' }).tap();
  // tap() fails if anything, such as the page header, covers the button.
  await page.getByRole('button', { name: 'Close menu' }).tap();
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.getByRole('button', { name: 'Open main menu' }).tap();
  await page.getByRole('dialog').getByRole('link', { name: 'Get Quotation' }).tap();
  await expect(page.getByRole('heading', { name: 'Get Quotation' })).toBeVisible();
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('a tap on a product photo opens the product', async ({ page }) => {
  await page.goto('/products');
  const box = (await page.getByAltText('Fogger').boundingBox())!;
  await page.evaluate((y) => window.scrollTo(0, y - 200), box.y);
  const now = (await page.getByAltText('Fogger').boundingBox())!;
  await page.touchscreen.tap(now.x + now.width / 2, now.y + now.height / 2);
  await expect(page).toHaveURL(/\/products\/fogger$/, FIRST_LOAD);
});

test('the bar at the bottom offers a call, WhatsApp and a quote for the page', async ({ page }) => {
  await page.goto('/services/solar-dryer');
  const bar = page.getByRole('navigation', { name: 'Contact' });
  await expect(bar.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+919943377225');
  await expect(bar.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /Solar%20Dryer/);
  await bar.getByRole('link', { name: 'Get Quote' }).tap();
  await expect(page.getByLabel('Type of work')).toHaveValue('Solar Dryer');
  await expect(bar.getByRole('link', { name: 'Get Quote' })).toHaveCount(0);

  // It leaves room for the keyboard, and does not cover the end of the page.
  await page.locator('#quote-name').tap();
  await expect(bar).toBeHidden();
  await page.locator('#quote-name').blur();
  await expect(bar).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const last = (await page.getByText('All rights reserved.').boundingBox())!;
  expect(last.y + last.height).toBeLessThanOrEqual((await bar.boundingBox())!.y);
});
