import { test, expect } from '@playwright/test';
import { mockApi } from './mock-api';

test.describe('Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('goes to the next page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Next page' }).click();

    await expect(page).toHaveURL(/page=2/u);
    await expect(page.getByRole('link', { name: 'Page 2', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('goes back to the previous page', async ({ page }) => {
    await page.goto('/?page=2');
    await page.getByRole('link', { name: 'Previous page' }).click();

    await expect(page).toHaveURL(/page=1/u);
    await expect(page.getByRole('link', { name: 'Page 1', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('opens a page by its number', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Page 2', exact: true }).click();

    await expect(page).toHaveURL(/page=2/u);
  });

  test('does not go before the first page', async ({ page }) => {
    await page.goto('/');
    const prev = page.getByRole('link', { name: 'Previous page' });

    await expect(prev).toHaveAttribute('aria-disabled', 'true');
    await prev.click({ force: true });

    await expect(page).not.toHaveURL(/page=0/u);
    await expect(page.getByRole('link', { name: 'Page 1', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
