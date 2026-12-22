import { test, expect } from '@playwright/test';
import { SITE_URL } from '../src/lib/site';

test('every page in the sitemap has its own title, description, heading and address', async ({ request }) => {
  test.setTimeout(90_000);
  expect(await (await request.get('/robots.txt')).text()).toContain(`${SITE_URL}/sitemap.xml`);
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(SITE_URL.length));
  expect(paths.length).toBe(53);

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    const res = await request.get(path || '/');
    expect(res.status(), path).toBe(200);
    const html = await res.text();
    titles.add(html.match(/<title>([^<]+)<\/title>/)![1]);
    descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)![1]);
    expect(html.match(/<h1/g), path).toHaveLength(1);
    expect(html.match(/<link rel="canonical" href="([^"]+)"/)![1].replace(/\/$/, ''), path).toBe(`${SITE_URL}${path}`);
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
});

test('a filled-in quotation link points search engines to the plain page', async ({ request }) => {
  const html = await (await request.get('/quote-cart?product=coco-peat')).text();
  expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/quote-cart"`);
});

test('the blog is hidden', async ({ page }) => {
  await page.goto('/blog');
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('link', { name: 'Blog' })).toHaveCount(0);
});
