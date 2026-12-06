import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { SortItem } from './pages/sort.page';

test.describe('Sort inventory items', () => {
  let sortItem: SortItem;

  test.beforeEach('Login to Swag Labs', async ({ page }) => {
    const loginPage = new LoginPage(page);
    sortItem = new SortItem(page);

    await loginPage.goto();
    await loginPage.Log('standard_user', 'secret_sauce');
  });

  test('Sort products by Name (Z to A)', async ({ page }) => {
    await sortItem.itemOptions('za');

    const names = await page.locator('.inventory_item_name').allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('Sort products by Name (A to Z)', async ({ page }) => {
    // Switch away from default A-Z first so we know 'az' actively re-sorts
    await sortItem.itemOptions('za');
    await sortItem.itemOptions('az');

    const names = await page.locator('.inventory_item_name').allTextContents();
    expect(names).toEqual([...names].sort());
  });

  test('Sort products by Price (low to high)', async ({ page }) => {
    await sortItem.itemOptions('lohi');

    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map((price) => Number(price.replace('$', '')));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('Sort products by Price (high to low)', async ({ page }) => {
    await sortItem.itemOptions('hilo');

    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map((price) => Number(price.replace('$', '')));
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
