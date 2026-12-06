import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { HeaderPage } from './pages/header.page';

test.describe('OrangeHRM Login & Logout', () => {
    test('should login successfully with valid admin credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login('Admin', 'admin123');

        await expect(page).toHaveURL(/dashboard/);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    test('should show error message on invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login('Admin', 'wrongpassword');

        await expect(loginPage.errorMessage).toContainText('Invalid credentials');
    });

    test('should logout back to login screen', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const headerPage = new HeaderPage(page);

        await loginPage.goto();
        await loginPage.login('Admin', 'admin123');
        await headerPage.logout();

        await expect(page).toHaveURL(/auth\/login/);
        await expect(loginPage.loginButton).toBeVisible();
    });
});
