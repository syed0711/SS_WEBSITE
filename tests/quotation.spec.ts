import { test, expect } from '@playwright/test';
import { catalogue, quoteItems } from '../src/data/products';
import { enquiryEmail } from '../src/lib/enquiryEmail';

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

test('every product can be chosen', async ({ page }) => {
  await page.goto('/quote-cart');
  await page.getByRole('button', { name: 'Choose a category' }).click();
  for (const product of catalogue) {
    await expect(page.getByRole('button', { name: product.name, exact: true })).toBeVisible();
  }
  await page.getByRole('button', { name: 'All Categories' }).click();
  await page.getByRole('button', { name: 'Choose a product' }).click();
  for (const item of quoteItems) {
    await expect(page.getByText(item.name, { exact: true })).toBeVisible();
  }
});

test('sends the chosen products and quantities', async ({ page }) => {
  let sent: any;
  await page.route('**/api/send-email', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { success: true } });
  });

  await page.goto('/quote-cart');
  const add = async (category: string, product: string, quantity: string, current = 'Choose a category') => {
    await page.getByRole('button', { name: current, exact: true }).first().click();
    await page.getByRole('button', { name: category, exact: true }).last().click();
    await page.getByRole('button', { name: 'Choose a product' }).click();
    await page.getByRole('button', { name: product }).click();
    // Type over the number that is already there, as a person would.
    await page.getByRole('spinbutton').click();
    await page.getByRole('spinbutton').pressSequentially(quantity);
    await page.getByRole('button', { name: 'Add to Cart' }).click();
  };
  await add('Dripper', 'Dripper - Inline Dripper', '5000');
  await add('Coco Peat', 'Coco Peat - Standard Block', '20', 'Dripper');
  await add('Shade Nets', 'Shade Nets - 50% Shade', '3', 'Coco Peat');
  await page.getByRole('button', { name: 'Remove Coco Peat - Standard Block' }).click();

  await page.getByRole('button', { name: 'Request Quote' }).click();
  await expect(page.getByText('Please fill in all required fields: Name, Email, Phone, Purpose.')).toBeVisible();

  await page.getByPlaceholder('Enter your full name').fill('Test Visitor');
  await page.getByPlaceholder('example@email.com').fill('visitor@example.com');
  await page.getByPlaceholder('+91 98765 43210').fill('9000000000');
  await page.getByRole('button', { name: 'Personal Use' }).click();
  await page.getByRole('button', { name: 'Request Quote' }).click();

  await expect(page.getByText('Your quote request has been submitted!')).toBeVisible();
  expect(sent.cartItems).toEqual([
    { name: 'Dripper - Inline Dripper', specs: '', quantity: 5000 },
    { name: 'Shade Nets - 50% Shade', specs: 'GSM: 130, Width: 3m', quantity: 3 },
  ]);
});

test('the enquiry email lists the products and is safe to open', () => {
  const html = enquiryEmail({
    formType: 'Quote Request',
    name: '<b>Visitor</b>',
    email: 'visitor@example.com',
    phone: '9000000000',
    useType: 'business',
    companyName: 'A & B Farms',
    message: '',
    cartItems: [{ name: 'Dripper - Inline Dripper', specs: '', quantity: 5000 }],
  });
  expect(html).toContain('&lt;b&gt;Visitor&lt;/b&gt;');
  expect(html).toContain('<strong>Phone:</strong> 9000000000');
  expect(html).toContain('<strong>Company Name:</strong> A &amp; B Farms');
  expect(html).toContain('Requested Products (1)');
  expect(html).toMatch(/Dripper - Inline Dripper<\/td>.*5000<\/td>/);
});
