import { test, expect, type Page } from '@playwright/test';

const NAME = 'Healing Potion';

const button = (page: Page, name: string) => page.getByRole('button', { name });

const quantity = (page: Page) =>
  page.getByRole('group', { name: `Cart, ${NAME}` }).getByRole('status');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('cart', () => {
  test.beforeEach(async ({ page }) => {
    await button(page, `Add to cart, ${NAME}`).click();
  });

  test('adds a product', async ({ page }) => {
    await expect(quantity(page)).toHaveText(`${NAME} in cart: 1`);
    await expect(button(page, 'Cart, 1 item')).toBeVisible();
  });

  test('changes the quantity', async ({ page }) => {
    await button(page, `Increase quantity of ${NAME}`).click();
    await expect(quantity(page)).toHaveText(`${NAME} in cart: 2`);

    await button(page, `Decrease quantity of ${NAME}`).click();
    await expect(quantity(page)).toHaveText(`${NAME} in cart: 1`);
  });

  test('removes a product', async ({ page }) => {
    await button(page, `Remove ${NAME} from cart`).click();

    await expect(button(page, `Add to cart, ${NAME}`)).toBeVisible();
    await expect(button(page, 'Cart, 0 items')).toBeVisible();
  });

  test('shows the total in the summary', async ({ page }) => {
    await button(page, `Increase quantity of ${NAME}`).click();
    await button(page, 'Cart, 1 item').click();

    await expect(page.getByRole('dialog', { name: 'Cart summary' })).toContainText('Total: $40.00');
  });

  test('persists after reload', async ({ page }) => {
    await page.reload();

    await expect(quantity(page)).toHaveText(`${NAME} in cart: 1`);
  });
});

test.describe('theme', () => {
  test('toggles and persists after reload', async ({ page }) => {
    const themeSwitch = page.getByRole('switch', { name: 'Dark theme' });
    const html = page.locator('html');
    await expect(themeSwitch).not.toBeChecked();

    await themeSwitch.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(themeSwitch).toBeChecked();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
