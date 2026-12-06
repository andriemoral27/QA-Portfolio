import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { AdminPage } from './pages/admin.page';

test.describe('Admin User Management', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('Admin', 'admin123');
    });

    test('should search and find the Admin system user', async ({ page }) => {
        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();
        await adminPage.searchByUsername('Admin');

        await expect(adminPage.tableRows).toHaveCount(1);
        await expect(adminPage.tableRows.first()).toContainText('Admin');
    });

    test('should filter users by ESS role', async ({ page }) => {
        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();
        await adminPage.filterByRole('ESS');

        await expect(adminPage.tableRows.first()).toContainText('ESS');
    });
});
