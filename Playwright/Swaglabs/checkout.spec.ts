import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { AddToCartPage } from './pages/addcart.page';
import { CheckoutPage } from './pages/checkout.page';

test.describe('Checkout Process', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach('Login, Add to cart and checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const addCart = new AddToCartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.Log('standard_user', 'secret_sauce');

    await addCart.addItem('Sauce Labs Backpack');
  });

  test('Checkout process', async ({ page }) => {
    await checkoutPage.openCartAndCheckout();
    await checkoutPage.fillShippingInfo('Arisa', 'Tsujii', '4113');
    await checkoutPage.completeOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});
