import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { PimPage } from './pages/pim.page';

test.describe('PIM Employee Management', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('Admin', 'admin123');
    });

    test('should add a new employee and find them in Employee List', async ({ page }) => {
        const pimPage = new PimPage(page);
        const uniqueId = `${Math.floor(1000 + Math.random() * 9000)}`;

        await pimPage.addEmployee('Juan', 'Dela Cruz', uniqueId);
        await expect(pimPage.successToast).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();

        await pimPage.searchEmployeeById(uniqueId);
        await expect(pimPage.tableRows).toHaveCount(1);
        await expect(pimPage.tableRows.first()).toContainText('Juan');
        await expect(pimPage.tableRows.first()).toContainText('Dela Cruz');
    });
});
