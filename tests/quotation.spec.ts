import { test, expect } from '@playwright/test';
import { catalogue, quoteItems } from '../src/data/products';
import { enquiryEmail, enquiryMail } from '../src/lib/enquiryEmail';

test('the quotation list matches the product pages', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/products');
  const hrefs = await page
    .getByRole('link', { name: 'View Details' })
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs.sort()).toEqual(catalogue.map((p) => `/products/${p.slug}`).sort());

  for (const product of catalogue) {
    await page.goto(`/products/${product.slug}`);
    await expect(page.getByRole('heading', { name: product.name, exact: true })).toBeVisible();
    const names = await page.getByRole('img').evaluateAll((imgs) => imgs.map((i) => i.getAttribute('alt')));
    const onPage = names.filter((n) => product.types.some((t) => t.name === n));
    expect(onPage, product.slug).toEqual(product.types.map((t) => t.name));
    for (const { description } of product.types) {
      if (description) await expect(page.getByText(description, { exact: true })).toBeVisible();
    }
  }
});

test('every product and type can be chosen', async ({ page }) => {
  await page.goto('/quote-cart');
  const product = page.getByLabel('Product', { exact: true });
  const type = page.getByLabel('Type', { exact: true });
  const categories = Array.from(new Set(quoteItems.map((i) => i.category)));
  await expect(product.locator('option')).toHaveText(['Choose a product', ...categories]);
  expect(categories).toEqual(expect.arrayContaining(catalogue.map((p) => p.name)));
  for (const name of categories) {
    await product.selectOption(name);
    const ids = quoteItems.filter((i) => i.category === name).map((i) => i.id);
    expect(await type.locator('option').evaluateAll((o) => o.map((e) => (e as HTMLOptionElement).value))).toEqual(['', ...ids]);
  }
});

test.describe('quotation form', () => {
  let sent: any;
  test.beforeEach(async ({ page }) => {
    sent = undefined;
    await page.route('**/api/send-email', async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { success: true } });
    });
  });

  test('sends products with their size, quantity and unit', async ({ page }) => {
    await page.goto('/quote-cart');
    const add = async (product: string, type: string) => {
      await page.locator('#quote-product').selectOption(product);
      await page.locator('#quote-type').selectOption(type);
      await page.getByRole('button', { name: 'Add to List' }).click();
    };
    await add('Shade Nets', '50% Shade');
    await add('Coco Peat', 'Standard Block');
    await page.getByLabel('Size of Shade Nets - 50% Shade').fill('3 m x 50 m');
    await page.getByLabel('Quantity of Shade Nets - 50% Shade').fill('300');
    await page.getByLabel('Unit of Shade Nets - 50% Shade').selectOption('sq. metres');
    await page.getByRole('button', { name: 'Remove Coco Peat - Standard Block' }).click();
    // Chosen but not added: it must not be lost.
    await page.locator('#quote-product').selectOption('Dripper');

    // Nothing is sent, and the first missing field is ready to fill in.
    await page.getByRole('button', { name: 'Request Quote' }).click();
    await expect(page.getByText('Please enter your name.')).toBeVisible();
    await expect(page.getByLabel('Name', { exact: false }).first()).toBeFocused();
    expect(sent).toBeUndefined();

    // A name and a phone number are enough.
    await page.locator('#quote-name').fill('Test Visitor');
    await page.locator('#quote-phone').fill('90000');
    await page.getByRole('button', { name: 'Request Quote' }).click();
    await expect(page.getByText('Please enter the full phone number')).toBeVisible();
    await page.locator('#quote-phone').fill('+91 90000 00000');
    await page.getByRole('button', { name: 'Request Quote' }).click();

    await expect(page.getByRole('heading', { name: 'Your quote request has been sent!' })).toBeVisible();
    expect(sent.need).toBe('Supplies');
    expect(sent.cartItems).toEqual([
      { name: 'Shade Nets - 50% Shade', specs: 'GSM: 130, Width: 3m', size: '3 m x 50 m', quantity: 300, unit: 'sq. metres' },
      { name: 'Dripper - type not decided', specs: '', size: '', quantity: 0, unit: '' },
    ]);
  });

  test('takes a construction request without any product', async ({ page }) => {
    await page.goto('/services/polyhouse-construction');
    await page.getByRole('link', { name: 'Get Quote', exact: true }).first().click();
    await expect(page.getByLabel('Construction or setup')).toBeChecked();
    await expect(page.getByLabel('Type of work')).toHaveValue('Polyhouse Construction');
    await page.getByLabel('Area').fill('1000 sq. m');
    await page.getByLabel('Crop or use').fill('Cucumber');
    await page.locator('#quote-name').fill('Test Visitor');
    await page.locator('#quote-phone').fill('9000000000');
    await page.getByLabel('Village or town, and district').fill('Pollachi, Coimbatore');
    await page.getByRole('button', { name: 'Request Quote' }).click();
    await expect(page.getByRole('heading', { name: 'Your quote request has been sent!' })).toBeVisible();
    expect(sent).toMatchObject({
      formType: 'Quote Request',
      need: 'Polyhouse Construction',
      area: '1000 sq. m',
      crop: 'Cucumber',
      location: 'Pollachi, Coimbatore',
      cartItems: [],
    });
  });

  test('asks for a product when supplies are requested without one', async ({ page }) => {
    await page.goto('/quote-cart');
    await page.locator('#quote-name').fill('Test Visitor');
    await page.locator('#quote-phone').fill('9000000000');
    await page.getByRole('button', { name: 'Request Quote' }).click();
    await expect(page.getByText('Please choose a product')).toBeVisible();
    await expect(page.locator('#quote-product')).toBeFocused();
    expect(sent).toBeUndefined();
  });
});

test('a failed request keeps what was typed and offers another way', async ({ page }) => {
  await page.route('**/api/send-email', (route) => route.fulfill({ status: 500, json: { success: false } }));
  await page.goto('/quote-cart?product=coco-peat&type=Standard+Block');
  await page.locator('#quote-name').fill('Test Visitor');
  await page.locator('#quote-phone').fill('9000000000');
  await page.getByRole('button', { name: 'Request Quote' }).click();
  const alert = page.getByRole('alert').filter({ hasText: '+91 99433 77225' });
  await expect(alert).toBeVisible();
  await expect(alert.getByRole('link', { name: 'Open WhatsApp' })).toHaveAttribute('href', /Coco%20Peat/);
  await expect(page.locator('#quote-name')).toHaveValue('Test Visitor');
  await expect(page.getByLabel('Quantity of Coco Peat - Standard Block')).toBeVisible();
});

test('the enquiry email lists the products and is safe to open', () => {
  const html = enquiryEmail({
    formType: 'Quote Request',
    name: '<b>Visitor</b>',
    email: 'visitor@example.com',
    phone: '9000000000',
    organisation: 'A & B Farms',
    message: '',
    cartItems: [{ name: 'Dripper - Inline Dripper', specs: '', size: '16 mm', quantity: 5000, unit: 'pieces' }],
  });
  expect(html).toContain('&lt;b&gt;Visitor&lt;/b&gt;');
  expect(html).toContain('<strong>Phone:</strong> 9000000000');
  expect(html).toContain('<strong>Company or Institution:</strong> A &amp; B Farms');
  expect(html).toContain('Requested Products (1)');
  expect(html).toMatch(/Dripper - Inline Dripper<\/td>.*16 mm<\/td><td[^>]*>5000 pieces<\/td>/);
});

test('a reply to the enquiry email goes to the customer', () => {
  const base = { formType: 'Quote Request', name: 'Test\r\nVisitor', phone: '9000000000' };
  expect(enquiryMail({ ...base, email: ' visitor@example.com ' })).toMatchObject({
    subject: 'Quote Request from Test Visitor, 9000000000',
    replyTo: 'visitor@example.com',
  });
  for (const email of ['', undefined, 'not an email', 'a@b.com, c@d.com']) {
    expect(enquiryMail({ ...base, email })).not.toHaveProperty('replyTo');
  }
});

test('the server refuses a request without a name and a phone number', async ({ request }) => {
  for (const data of [{}, { name: 'Visitor' }, { name: 'Visitor', phone: '123' }]) {
    expect((await request.post('/api/send-email', { data })).status()).toBe(400);
  }
});
