import { test, expect } from '@playwright/test';
import { catalogue } from '../src/data/products';

test('every product page links to the quotation page for each of its types', async ({ request }) => {
  test.setTimeout(90_000);
  for (const product of catalogue) {
    const html = await (await request.get(`/products/${product.slug}`)).text();
    const links = [...html.matchAll(/href="(\/quote-cart\?[^"]*)"/g)].map(
      (m) => new URL(m[1].replace(/&amp;/g, '&'), 'http://localhost').searchParams,
    );
    expect(links.map((l) => l.get('product')), product.slug).toEqual(
      Array(product.types.length + 1).fill(product.slug),
    );
    expect(links.map((l) => l.get('type')), product.slug).toEqual([null, ...product.types.map((t) => t.name)]);
  }
});

test('Get Quote on a type puts it in the cart and sends the edited quantity', async ({ page }) => {
  let sent: any;
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/products/shade-nets');
  await page.getByRole('link', { name: 'Get quote for Shade Nets - 50% Shade' }).click();
  await expect(page.getByText('Shade Nets - 50% Shade is in your cart below.')).toBeVisible();
  await page.getByLabel('Quantity of Shade Nets - 50% Shade').fill('250');

  // A second product joins the first one.
  await page.goto('/products/coco-peat');
  await page.getByRole('link', { name: 'Get quote for Coco Peat - Standard Block' }).click();
  await expect(page.getByLabel('Quantity of Coco Peat - Standard Block')).toHaveValue('1');
  await expect(page.getByLabel('Quantity of Shade Nets - 50% Shade')).toHaveValue('250');

  await page.getByPlaceholder('Enter your full name').fill('Test Visitor');
  await page.getByPlaceholder('example@email.com').fill('visitor@example.com');
  await page.getByPlaceholder('+91 98765 43210').fill('9000000000');
  await page.getByRole('button', { name: 'Personal Use' }).click();
  await page.getByRole('button', { name: 'Request Quote' }).click();
  await expect(page.getByText('Your quote request has been submitted!')).toBeVisible();
  expect(sent.cartItems).toEqual([
    { name: 'Shade Nets - 50% Shade', specs: 'GSM: 130, Width: 3m', quantity: 250 },
    { name: 'Coco Peat - Standard Block', specs: '', quantity: 1 },
  ]);
});

test('the main Get Quote button selects the product and leaves the type open', async ({ page }) => {
  await page.goto('/products/pond-liners');
  await page.getByRole('link', { name: 'Get quote for Pond Liners', exact: true }).click();
  await expect(page.getByText('Pond Liners is selected under Add Products.')).toBeVisible();
  await page.getByRole('button', { name: 'Choose a product' }).click();
  await page.getByRole('button', { name: 'Pond Liners - HDPE Liners' }).click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await expect(page.getByLabel('Quantity of Pond Liners - HDPE Liners')).toHaveValue('1');
});

test('an unknown product opens the normal quotation page', async ({ page }) => {
  await page.goto('/quote-cart?product=nothing&type=here');
  await expect(page.getByText('No items in cart')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Choose a category' })).toBeVisible();
});

test('WhatsApp opens a chat with the business number', async ({ page }) => {
  await page.goto('/contact');
  for (const name of ['Chat with us on WhatsApp', 'Chat on WhatsApp']) {
    await expect(page.getByRole('link', { name })).toHaveAttribute('href', /^https:\/\/wa\.me\/919943377225\?text=/);
  }
});
