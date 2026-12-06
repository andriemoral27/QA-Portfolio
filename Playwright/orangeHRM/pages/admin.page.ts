import { type Page, type Locator } from '@playwright/test';

export class AdminPage {
    readonly page: Page;
    readonly adminMenu: Locator;
    readonly usernameSearchInput: Locator;
    readonly userRoleDropdown: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly tableRows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.usernameSearchInput = page.locator('.oxd-input-group:has-text("Username") input');
        this.userRoleDropdown = page.locator('.oxd-input-group:has-text("User Role") .oxd-select-text');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
    }

    async navigateToAdmin() {
        await this.adminMenu.click();
    }

    async searchByUsername(username: string) {
        await this.usernameSearchInput.fill(username);
        await this.searchButton.click();
    }

    async filterByRole(role: 'Admin' | 'ESS') {
        await this.userRoleDropdown.click();
        await this.page.getByRole('option', { name: role }).click();
        await this.searchButton.click();
    }
}