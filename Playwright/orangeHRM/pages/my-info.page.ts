import { type Page, type Locator, expect } from '@playwright/test';

export class MyInfoPage {
    readonly page: Page;
    readonly myInfoMenu: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly savePersonalDetailsButton: Locator;
    readonly successToast: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myInfoMenu = page.getByRole('link', { name: 'My Info' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.middleNameInput = page.getByPlaceholder('Middle Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.savePersonalDetailsButton = page.locator('form').first().getByRole('button', { name: 'Save' });
        this.successToast = page.locator('.oxd-toast--success');
    }

    async navigateToMyInfo() {
        await this.myInfoMenu.click();
    }

    async updateMiddleName(middleName: string) {
        await expect(this.firstNameInput).not.toHaveValue('');
        await this.middleNameInput.fill(middleName);
        await this.savePersonalDetailsButton.click();
    }
}