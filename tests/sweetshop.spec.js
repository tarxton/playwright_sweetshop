import { test, expect } from '@playwright/test';

test.describe('Sweet Shop Automated Tests', () => {

  test('TC-01 Verify Login with Valid Credentials', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/login');

    await page.fill('input[type="email"]', 'test@user.com');
    await page.fill('input[type="password"]', 'qwerty');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Your Account').first()).toBeVisible();
  });

  test('TC-02 Verify Login with Invalid Credentials', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/login');

    await page.fill('input[type="email"]', 'test@user.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=error')).toBeVisible();
  });

  test('TC-03 Verify Homepage Loads Successfully', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');

    await expect(page.locator('text=Add to Basket').first()).toBeVisible();
  });

  test('TC-06 Verify Add Product to Basket', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');

    const basketCount = page.locator('nav >> text=0');
    await expect(basketCount).toBeVisible();

    await page.click('text=Add to Basket');

    await expect(page.locator('nav >> text=1')).toBeVisible();
  });

  test('TC-07 Verify Empty Basket Message', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/basket');

    await expect(page.locator('nav >> text=0').first()).toBeVisible();
  });

});