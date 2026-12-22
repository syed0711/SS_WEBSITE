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
      // The buttons at the top and the end of the page, one for each type, and the phone bar.
      Array(product.types.length + 3).fill(product.slug),
    );
    expect(links.map((l) => l.get('type')), product.slug).toEqual([null, ...product.types.map((t) => t.name), null, null]);
  }
});

test('Get Quote on a type puts it in the list and sends the edited quantity', async ({ page }) => {
  let sent: any;
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/products/shade-nets');
  await page.getByRole('link', { name: 'Get quote for Shade Nets - 50% Shade' }).click();
  await expect(page.getByText('Shade Nets - 50% Shade is in your list.')).toBeVisible();
  await page.getByLabel('Quantity of Shade Nets - 50% Shade').fill('250');

  // A second product joins the first one.
  await page.goto('/products/coco-peat');
  await page.getByRole('link', { name: 'Get quote for Coco Peat - Standard Block' }).click();
  await expect(page.getByLabel('Quantity of Coco Peat - Standard Block')).toHaveValue('');
  await expect(page.getByLabel('Quantity of Shade Nets - 50% Shade')).toHaveValue('250');

  await page.locator('#quote-name').fill('Test Visitor');
  await page.locator('#quote-phone').fill('9000000000');
  await page.getByRole('button', { name: 'Request Quote' }).click();
  await expect(page.getByText('Your quote request has been sent!')).toBeVisible();
  expect(sent.cartItems).toEqual([
    { name: 'Shade Nets - 50% Shade', specs: 'GSM: 130, Width: 3m', size: '', quantity: 250, unit: '' },
    { name: 'Coco Peat - Standard Block', specs: '', size: '', quantity: 0, unit: '' },
  ]);
});

test('the main Get Quote button selects the product and leaves the type open', async ({ page }) => {
  await page.goto('/products/pond-liners');
  await page.getByRole('link', { name: 'Get quote for Pond Liners', exact: true }).first().click();
  await expect(page.getByText('Pond Liners is selected.')).toBeVisible();
  await page.locator('#quote-type').selectOption('HDPE Liners');
  await page.getByRole('button', { name: 'Add to List' }).click();
  await expect(page.getByLabel('Quantity of Pond Liners - HDPE Liners')).toBeVisible();
});

test('an unknown product opens the normal quotation page', async ({ page }) => {
  await page.goto('/quote-cart?product=nothing&type=here');
  await expect(page.locator('#quote-product')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Request Quote' })).toBeVisible();
});

test('WhatsApp opens a chat that names the product', async ({ page }) => {
  await page.goto('/products/coco-peat');
  await expect(page.getByRole('link', { name: 'Chat with us on WhatsApp' })).toHaveAttribute(
    'href',
    /^https:\/\/wa\.me\/919943377225\?text=.*Coco%20Peat/,
  );
  await page.goto('/contact');
  for (const name of ['Chat with us on WhatsApp', 'Chat on WhatsApp']) {
    await expect(page.getByRole('link', { name })).toHaveAttribute('href', /^https:\/\/wa\.me\/919943377225\?text=/);
  }
});
