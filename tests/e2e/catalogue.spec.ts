import { expect, test } from '@playwright/test';

test('search filters products, shows an empty state and resets', async ({ page }) => {
  await page.goto('/products');
  const results = page.locator('#product-results li');
  await expect(results).toHaveCount(15);
  await page.getByLabel('Search products').fill('kapenta');
  await expect(results).toHaveCount(1);
  await expect(page.getByRole('status').first()).toContainText('Showing 1 product');
  await page.getByLabel('Search products').fill('fish');
  await expect(results).toHaveCount(4);
  await page.getByLabel('Search products').fill('zzzz');
  await expect(page.getByRole('heading', { name: 'No products match your search' })).toBeVisible();
  await page.locator('#product-results').getByRole('link', { name: 'Clear filters' }).click();
  await expect(page.getByLabel('Search products')).toHaveValue('');
  await expect(results).toHaveCount(15);
});

test('category filter narrows the catalogue', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('navigation', { name: 'Product categories' }).getByRole('link', { name: 'Flours and Powders' }).click();
  await expect(page).toHaveURL(/category\/flours-powders/);
  await expect(page.locator('#product-results li')).toHaveCount(3);
  await expect(page.locator('#product-results')).toContainText('Moringa Powder');
  await expect(page.locator('#product-results')).toContainText('Cassava Flour');
  await expect(page.locator('#product-results')).toContainText('Baobab Powder');
});

test('product detail page shows honest specifications and preselects the quote', async ({ page }) => {
  await page.goto('/products/baobab-powder');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Baobab Powder');
  await expect(page.getByText('Contact us for product specifications')).toBeVisible();
  await expect(page.locator('dl')).toContainText('Malawi');
  await expect(page.getByRole('heading', { name: 'Related products' })).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/\$\s?\d/); // no invented prices
  await page.locator('main').getByRole('link', { name: 'Request a quote' }).first().click();
  await expect(page).toHaveURL(/request-a-quote\?product=baobab-powder/);
  await expect(page.getByRole('combobox', { name: 'Product' }).first()).toHaveValue('Baobab Powder');
});

test('wholesale inquiry link preselects subject and product on the contact form', async ({ page }) => {
  await page.goto('/products/cassava-flour');
  await page.getByRole('link', { name: 'Wholesale inquiry' }).click();
  await expect(page.getByLabel('Inquiry subject')).toHaveValue('Wholesale Inquiry');
  await expect(page.getByText('Product: Cassava Flour')).toBeVisible();
});

test('FAQ accordion opens and closes', async ({ page }) => {
  await page.goto('/faqs');
  const q = page.getByText('Is there a minimum order?');
  const answer = page.getByText('Minimum quantities depend on the product');
  await expect(answer).toBeHidden();
  await q.click();
  await expect(answer).toBeVisible();
  await q.click();
  await expect(answer).toBeHidden();
});

test('dried hibiscus flowers shows its confirmed origin', async ({ page }) => {
  await page.goto('/products/dried-hibiscus-flowers');
  await expect(page.locator('dl')).toContainText('Malawi');
  await page.goto('/');
  const card = page.locator('article', { has: page.getByRole('link', { name: 'Dried Hibiscus Flowers' }) });
  await expect(card.getByText('Origin: Malawi')).toBeVisible();
});

test('new categories list their products, and products without photos show the placeholder', async ({ page }) => {
  await page.goto('/products/category/fresh-produce');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fresh Produce');
  await expect(page.locator('#product-results li')).toHaveCount(4);
  await page.goto('/products/category/fruits-flowers');
  for (const n of ['Baobab Fruit (Whole Pods)', 'Dried Hibiscus Flowers', 'Tamarind Paste']) await expect(page.locator('#product-results')).toContainText(n);
  await page.goto('/products/tamarind-paste');
  await expect(page.locator('main section').first().getByText('Photo coming soon')).toBeVisible();
});
