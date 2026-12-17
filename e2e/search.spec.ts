import { test, expect, type Page } from '@playwright/test';
import { mockApi } from './mock-api';

async function search(page: Page, query: string) {
  await page.getByRole('textbox', { name: 'Character name' }).fill(query);
  await page.getByRole('button', { name: 'Search', exact: true }).click();
}

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('shows only matching characters', async ({ page }) => {
    await page.goto('/');
    await search(page, 'rick');

    await expect(page).toHaveURL(/search=rick/u);
    await expect(page.getByText('Rick Sanchez')).toBeVisible();
    await expect(page.getByText('Morty Smith')).toHaveCount(0);
  });

  test('submits by pressing Enter', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Character name' }).fill('morty');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/search=morty/u);
    await expect(page.getByText('Morty Smith')).toBeVisible();
  });

  test('keeps the query in the input', async ({ page }) => {
    await page.goto('/');
    await search(page, 'rick');

    await expect(page.getByRole('textbox', { name: 'Character name' })).toHaveValue('rick');
  });

  test('resets to the first page', async ({ page }) => {
    await page.goto('/?page=2');
    await search(page, 'rick');

    await expect(page).toHaveURL(/page=1/u);
  });

  test('shows no characters for an unknown name', async ({ page }) => {
    await page.goto('/');
    await search(page, 'zzz');

    await expect(page).toHaveURL(/search=zzz/u);
    await expect(page.getByText('Characters not found', { exact: true })).toBeVisible();
    await expect(page.getByRole('status', { name: 'Loading characters' })).toBeHidden();
    await expect(page.getByRole('alert')).toBeHidden();
    await expect(page.getByRole('listitem')).toHaveCount(0);
  });
});

test.describe('Search from URL', () => {
  test('fills the input from the query param', async ({ page }) => {
    await mockApi(page);
    await page.goto('/?search=morty&page=1');

    await expect(page.getByRole('textbox', { name: 'Character name' })).toHaveValue('morty');
    await expect(page.getByText('Morty Smith')).toBeVisible();
    await expect(page.getByText('Rick Sanchez')).toHaveCount(0);
  });
});
