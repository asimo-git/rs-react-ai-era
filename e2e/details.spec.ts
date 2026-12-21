import { test, expect } from '@playwright/test';
import { mockApi } from './mock-api';

test.describe('Details view', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('opens when a card is clicked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Rick Sanchez' }).click();

    await expect(page).toHaveURL(/\/details\/1/u);
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  });

  test('closes by the close link', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Rick Sanchez' }).click();
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

    await page.getByRole('link', { name: 'Close' }).click();

    await expect(page).not.toHaveURL(/details/u);
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toBeVisible();
  });

  test('keeps the search query when opening and closing', async ({ page }) => {
    await page.goto('/?search=rick&page=1');
    await page.getByRole('link', { name: 'Rick Sanchez' }).click();
    await expect(page).toHaveURL(/search=rick/u);

    await page.getByRole('link', { name: 'Close' }).click();

    await expect(page).toHaveURL(/search=rick/u);
    await expect(page).not.toHaveURL(/details/u);
  });
});

test.describe('Details view by URL', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('shows the character from a direct link', async ({ page }) => {
    await page.goto('/details/2');

    await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
  });

  test('shows a message for an unknown character', async ({ page }) => {
    await page.goto('/details/9999');

    await expect(page.getByText('Character not found', { exact: true })).toBeVisible();
  });
});
