import { type Page, type Locator } from '@playwright/test';

export class HeaderPage {
    readonly page: Page;
    readonly userDropdown: Locator;
    readonly logoutOption: Locator;
    readonly pageTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userDropdown = page.locator('.oxd-userdropdown-tab');
        this.logoutOption = page.getByRole('menuitem', { name: 'Logout' });
        this.pageTitle = page.locator('.oxd-topbar-header-breadcrumb-module');
    }

    async logout() {
        await this.userDropdown.click();
        await this.logoutOption.click();
    }
}