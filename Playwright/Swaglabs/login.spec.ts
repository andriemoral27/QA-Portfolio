import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';

test('Login page verification', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.Log('standard_user', 'secret_sauce');

  // 1. Verify URL changed to the inventory page
  await expect(page).toHaveURL(/.*inventory\.html/);

  // 2. Verify main Products page header is visible
  await expect(page.locator('.title')).toHaveText('Products');
});
