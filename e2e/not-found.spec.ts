import { test, expect } from '@playwright/test';
import { mockApi } from './mock-api';

test.describe('Not found page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('shows the 404 page for an unknown route', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');

    await expect(page.getByRole('heading', { name: '404', exact: true })).toBeVisible();
  });

  test('shows the 404 page for an unknown nested route', async ({ page }) => {
    await page.goto('/about/unknown/deep');

    await expect(page.getByRole('heading', { name: '404', exact: true })).toBeVisible();
  });

  test('does not render the catalog on the 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { name: '404', exact: true })).toBeVisible();

    await expect(page.getByRole('textbox', { name: 'Character name' })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toBeHidden();
  });

  test('returns to the catalog by the back link', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await page.getByRole('link', { name: 'Back to the catalog' }).click();

    await expect(page).toHaveURL(/page=1/u);
    await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '404', exact: true })).toBeHidden();
  });
});
