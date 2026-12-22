import { test, expect } from '@playwright/test';
import { productContent } from '../src/data/productContent';
import { catalogue } from '../src/data/products';
import { allServices } from '../src/data/services';

test('every product has its own complete text, with links to real pages', () => {
  const products = catalogue.map((p) => p.slug);
  const services = allServices.map((s) => s.slug);
  expect(Object.keys(productContent).sort()).toEqual([...products].sort());
  for (const [slug, content] of Object.entries(productContent)) {
    for (const related of content.products) expect(products.filter((p) => p !== slug), slug).toContain(related);
    for (const service of content.services) expect(services, slug).toContain(service.slug);
    for (const list of [content.about, content.usedFor, content.choose, content.tips, content.prepare, content.faqs]) {
      expect(list.length, slug).toBeGreaterThan(1);
    }
  }
  const about = Object.values(productContent).flatMap((c) => c.about);
  expect(new Set(about).size).toBe(about.length);
});

for (const slug of ['mulch-films', 'greenhouse-accessories']) {
  test(`${slug} explains the product and shows its types inside the page`, async ({ page }) => {
    const product = catalogue.find((p) => p.slug === slug)!;
    const content = productContent[slug];
    await page.goto(`/products/${slug}`);
    await expect(page.getByText(content.about[0])).toBeVisible();

    const types = page.getByRole('region', { name: 'Choose Your Type' });
    await expect(types.getByRole('heading', { level: 3 })).toHaveText(product.types.map((t) => t.name));
    await expect(types.getByRole('link')).toHaveCount(product.types.length);

    const { question, answer } = content.faqs[0];
    await expect(page.getByText(answer)).toBeHidden();
    await page.getByText(question).click();
    await expect(page.getByText(answer)).toBeVisible();

    const service = allServices.find((s) => s.slug === content.services[0].slug)!;
    await page.getByRole('region', { name: 'Related Services' }).getByRole('link').first().click();
    await expect(page.getByRole('heading', { level: 1, name: service.name })).toBeVisible();
  });
}

test('specs still to be confirmed stay off the product page', async ({ page }) => {
  await page.goto('/products/mulch-films');
  await expect(page.getByText('Thickness: 25 micron, Width: 1.2m').first()).toBeVisible();
  await page.goto('/products/shade-nets');
  await expect(page.getByText('GSM: 130')).toHaveCount(0);
});

test('an unknown product is not found', async ({ request }) => {
  expect((await request.get('/products/nothing')).status()).toBe(404);
});
