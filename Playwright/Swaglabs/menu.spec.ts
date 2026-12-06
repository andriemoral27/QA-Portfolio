import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { AddToCartPage } from './pages/addcart.page';
import { MenuPage } from './pages/menu.page';

test.describe('Burger Menu Navigation', () => {
  let menuPage: MenuPage;
  let addCart: AddToCartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    addCart = new AddToCartPage(page);
    menuPage = new MenuPage(page);

    await loginPage.goto();
    await loginPage.Log('standard_user', 'secret_sauce');
  });

  test('Open and close burger menu', async () => {
    await menuPage.openMenu();
    await expect(menuPage.menuContainer).toBeVisible();

    await menuPage.closeMenu();
    await expect(menuPage.menuContainer).toBeHidden();
  });

  test('Navigate back to All Items from cart page', async ({ page }) => {
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);

    await menuPage.goToAllItems();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Reset App State clears the shopping cart badge', async ({ page }) => {
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

    await addCart.addItem('Sauce Labs Backpack');
    await expect(cartBadge).toHaveText('1');

    await menuPage.resetAppState();
    await expect(cartBadge).toBeHidden();
  });

  test('Logout redirects user back to login page', async ({ page }) => {
    await menuPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
