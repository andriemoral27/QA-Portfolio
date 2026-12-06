import { test, expect } from '@playwright/test';
import { LoginPage } from './pom/login.page';
import { AddToCartPage } from './pom/addcart.page';

test.describe('Add and remove items in cart', () => {
  let addCart: AddToCartPage;

  test.beforeEach('Run login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    addCart = new AddToCartPage(page);

    await loginPage.goto();
    await loginPage.Log('standard_user', 'secret_sauce');
  });

  test('Add and remove Sauce Labs Backpack from cart', async () => {
    await addCart.addItem('Sauce Labs Backpack');
    await expect(addCart.cartBadge).toHaveText('1');

    await addCart.removeItem();
    await expect(addCart.cartBadge).toBeHidden();
  });
});