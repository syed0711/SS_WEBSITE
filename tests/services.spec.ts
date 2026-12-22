import { test, expect } from '@playwright/test';
import { serviceContent } from '../src/data/serviceContent';
import { allServices, relatedProducts, services } from '../src/data/services';

test.describe('Services Page', () => {
  test('should load the services page', async ({ page }) => {
    await page.goto('/services');
    await expect(page).toHaveTitle(/Services/i);
  });

  test('should list every service with a photo and a link', async ({ page }) => {
    await page.goto('/services');

    for (const service of services) {
      await expect(page.getByRole('heading', { name: service.name, exact: true })).toBeVisible();
      await expect(page.getByRole('img', { name: `${service.name}: ${service.photos[0].caption}` })).toBeVisible();
      await expect(page.getByRole('link', { name: `Learn more about ${service.name}`, exact: true })).toHaveAttribute(
        'href',
        `/services/${service.slug}`,
      );
    }
  });
});

test.describe('Service detail pages', () => {
  for (const service of allServices) {
    test(`${service.name} shows its details, photos and working links`, async ({ page, request }) => {
      await page.goto(`/services/${service.slug}`);

      await expect(page).toHaveTitle(`${service.name} | S & S AGENCIES`);
      await expect(page.getByRole('heading', { level: 1, name: service.name, exact: true })).toBeVisible();

      const content = serviceContent[service.slug];
      expect(content.work.map((w) => w.title)).toEqual(service.features);
      for (const { slug, reason } of content.related) {
        expect(slug).not.toBe(service.slug);
        const card = page.getByRole('link').filter({ hasText: reason });
        await expect(card).toHaveAttribute('href', `/services/${slug}`);
        await expect(card.getByRole('heading')).toHaveText(allServices.find((s) => s.slug === slug)!.name);
      }
      const { question, answer } = content.faqs[0];
      await expect(page.getByText(answer)).toBeHidden();
      await page.getByText(question).click();
      await expect(page.getByText(answer)).toBeVisible();

      const second = service.photos[1];
      await page.getByRole('button', { name: `Show photo: ${second.caption}` }).click();
      await expect(page.getByRole('img', { name: `${service.name}: ${second.caption}` })).toBeVisible();

      for (const { src } of service.photos) expect((await request.get(src)).ok(), src).toBe(true);
      for (const id of service.products) {
        await expect(page.getByRole('link', { name: relatedProducts[id].name, exact: true })).toHaveAttribute(
          'href',
          `/products/${id}`,
        );
        expect((await request.get(`/products/${id}`)).ok(), id).toBe(true);
        expect((await request.get(relatedProducts[id].image)).ok(), id).toBe(true);
      }
    });
  }
});

test.describe('Consultation form', () => {
  test('opens with the service chosen and sends it', async ({ page }) => {
    let sent: Record<string, string> = {};
    await page.route('**/api/send-email', async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { success: true } });
    });

    await page.goto('/services/solar-dryer');
    await page.getByRole('button', { name: 'Book a Consultation' }).first().click();
    const dialog = page.getByRole('dialog', { name: 'Book a Consultation' });
    await expect(dialog.getByLabel('Service')).toHaveValue('Solar Dryer');

    await dialog.getByLabel('Name').fill('Test Visitor');
    await dialog.getByLabel('Email').fill('visitor@example.com');
    await dialog.getByLabel('Phone').fill('9000000000');
    await dialog.getByLabel('Preferred Date').fill('2099-01-15');
    await dialog.getByRole('button', { name: 'HH' }).click();
    await dialog.getByRole('option', { name: '09' }).click();
    await dialog.getByRole('button', { name: 'AM', exact: true }).click();
    await dialog.getByLabel('Mode').selectOption('Zoom');
    await dialog.getByRole('button', { name: 'Book Consultation' }).click();

    await expect(dialog.getByText('Consultation booked!')).toBeVisible();
    expect(sent).toMatchObject({ service: 'Solar Dryer', date: '2099-01-15', time: '09:00 PM' });
  });

  test('offers every service and gives a phone number when sending fails', async ({ page }) => {
    await page.route('**/api/send-email', (route) => route.fulfill({ status: 500, json: { success: false } }));

    await page.goto('/services');
    await page.getByRole('button', { name: 'Book a Consultation' }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByLabel('Service').locator('option')).toHaveCount(allServices.length + 1);

    await dialog.getByLabel('Name').fill('Test Visitor');
    await dialog.getByLabel('Email').fill('visitor@example.com');
    await dialog.getByLabel('Phone').fill('9000000000');
    await dialog.getByLabel('Service').selectOption('Mist Chamber');
    await dialog.getByLabel('Preferred Date').fill('2099-01-15');
    await dialog.getByLabel('Mode').selectOption('Zoom');
    await dialog.getByRole('button', { name: 'Book Consultation' }).click();
    await expect(dialog.getByText('+91 99433 77225')).toBeVisible();
  });

  test('can be scrolled to the submit button on a phone and closed with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/services');
    await page.getByRole('button', { name: 'Book a Consultation' }).first().click();
    const dialog = page.getByRole('dialog');

    await expect(dialog.getByRole('button', { name: 'Close' })).toBeInViewport();
    await dialog.getByRole('button', { name: 'Book Consultation' }).scrollIntoViewIfNeeded();
    await expect(dialog.getByRole('button', { name: 'Book Consultation' })).toBeInViewport();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});
