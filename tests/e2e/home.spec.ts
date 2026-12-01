import { expect, test } from '@playwright/test';

test.describe('homepage', () => {
  test('sections and featured products appear in the reference order', async ({ page }) => {
    await page.goto('/');
    const sections = await page.locator('main > section').evaluateAll((els) =>
      els.map((e) => e.getAttribute('aria-labelledby') || e.getAttribute('aria-label')),
    );
    // Order from the homepage content brief; News & Insights stays hidden until an article is published.
    expect(sections).toEqual([
      'hero-title',
      'What Lamza Foods offers',
      'products-title',
      'serve-title',
      'why-title',
      'about-title',
      'testimonials-title',
      'ordering-title',
      'final-cta-title',
    ]);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    const names = await page.locator('section[aria-labelledby="products-title"] ul h3').allInnerTexts();
    expect(names).toEqual([
      'Dried Salted Chambo',
      'Dried Usipa (Lake Malawi Sardines)',
      'Dried Kapenta',
      'Smoked Catfish',
      'Cassava Flour',
      'Baobab Powder',
      'Dried Hibiscus Flowers',
      'Dried Caterpillars',
    ]);
    await expect(page.locator('body')).not.toContainText(/African Spices|100%|50\+|Nutritious|123 4567/);
  });

  test('uses the official logo artwork, brand colours and fonts', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header img[src="/brand/logo-primary.svg"]')).toBeVisible();
    await expect(page.locator('footer img[src="/brand/logo-dark.svg"]')).toBeVisible();
    const hero = page.locator('section[aria-labelledby="hero-title"]');
    expect(await hero.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgb(26, 36, 83)');
    const btn = page.getByRole('link', { name: 'Request a Wholesale Quote' }).first();
    expect(await btn.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgb(56, 133, 63)');
    expect(await page.locator('body').evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Hind Siliguri|hindSiliguri/);
    expect(await page.locator('h1').evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Libre Baskerville|libreBaskerville/);
    await page.evaluate(() => document.fonts.ready);
    const loaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
    expect(loaded.some((f) => /hind/i.test(f))).toBe(true);
    expect(loaded.some((f) => /baskerville/i.test(f))).toBe(true);
  });

  for (const width of [1920, 1440, 1280, 1024, 768, 390, 375, 320]) {
    test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('hero buttons lead to the quote form and the catalogue', async ({ page }) => {
    await page.goto('/');
    const hero = page.locator('section[aria-labelledby="hero-title"]');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Wholesale African dried fish and foods for Canadian businesses/);
    await hero.getByRole('link', { name: 'Request a Wholesale Quote' }).click();
    await expect(page).toHaveURL(/\/request-a-quote$/);
    await page.goto('/');
    await hero.getByRole('link', { name: 'View our products' }).click();
    await expect(page).toHaveURL(/\/products$/);
  });

  test('every product card shows its photo, origin and its own link text', async ({ page }) => {
    await page.goto('/');
    const kapenta = page.locator('article', { has: page.getByRole('link', { name: 'Dried Kapenta' }) });
    await expect(kapenta.getByRole('img', { name: /kapenta/ })).toBeVisible();
    await expect(kapenta.getByText('Origin: Mozambique')).toBeVisible();
    await expect(kapenta.getByText('View dried kapenta')).toBeVisible();
    const chambo = page.locator('article', { has: page.getByRole('link', { name: 'Dried Salted Chambo' }) });
    await expect(chambo.getByRole('img', { name: /salted and dried chambo/ })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="products-title"]').getByText('Photo coming soon')).toHaveCount(0);
  });

  test('who we serve cards preselect the business type on the quote form', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Request a foodservice quote' }).click();
    await expect(page).toHaveURL(/type=Restaurant/);
    await expect(page.getByLabel('Business type')).toHaveValue('Restaurant');
  });

  test('testimonials show each quote with name and role, and the reseller button preselects the form', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('section[aria-labelledby="testimonials-title"]');
    await expect(section.getByRole('heading', { level: 2 })).toHaveText('Trusted by Small Businesses. Valued by Resellers.');
    await expect(section.locator('figure')).toHaveCount(3);
    for (const name of ['Patrick', 'Sarah', 'Naomi']) {
      const fig = section.locator('figure', { hasText: name });
      await expect(fig.locator('figcaption')).toContainText('Home-Based Food Reseller');
    }
    await expect(section.locator('blockquote').first()).toContainText('Finding quality dried salted Chambo');
    await section.getByRole('link', { name: 'Become a Reseller' }).click();
    await expect(page).toHaveURL(/become-a-partner\?type=Home-based(%20|\+)reseller/);
    await expect(page.getByLabel('Business type')).toHaveValue('Home-based reseller');
  });

  test('footer shows confirmed contact details only', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByRole('link', { name: 'contact.lamzafoods@gmail.com' })).toBeVisible();
    await expect(footer.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(footer).toContainText('© ' + new Date().getFullYear() + ' Lamza Global Holdings Inc.');
    const social = footer.getByRole('list', { name: 'Social media' }).getByRole('link');
    await expect(social).toHaveCount(3);
    expect(await social.evaluateAll((a) => a.map((x) => [x.getAttribute('aria-label'), x.getAttribute('href'), x.getAttribute('target')]))).toEqual([
      ['Lamza Foods on Facebook', 'https://www.facebook.com/lamzafoods/', '_blank'],
      ['Lamza Foods on TikTok', 'https://www.tiktok.com/@lamzafoods', '_blank'],
      ['Lamza Foods on Instagram', 'https://www.instagram.com/lamzafoods/', '_blank'],
    ]);
  });
});
