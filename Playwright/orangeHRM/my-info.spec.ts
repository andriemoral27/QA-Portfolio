import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { MyInfoPage } from './pages/my-info.page';

test.describe('My Info Personal Details', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('Admin', 'admin123');
    });

    test('should update middle name and persist after reload', async ({ page }) => {
        const myInfoPage = new MyInfoPage(page);
        const updatedMiddleName = `QA${Date.now().toString().slice(-4)}`;

        await myInfoPage.navigateToMyInfo();
        await myInfoPage.updateMiddleName(updatedMiddleName);

        await expect(myInfoPage.successToast).toBeVisible();

        await page.reload();
        await expect(myInfoPage.middleNameInput).toHaveValue(updatedMiddleName);
    });
});
