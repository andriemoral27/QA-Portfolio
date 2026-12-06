import { type Page, type Locator } from '@playwright/test';

export class PimPage {
    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addEmployeeTab: Locator;
    readonly employeeListTab: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly saveButton: Locator;
    readonly searchButton: Locator;
    readonly tableRows: Locator;
    readonly successToast: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimMenu = page.getByRole('link', { name: 'PIM' });
        this.addEmployeeTab = page.getByRole('link', { name: 'Add Employee' });
        this.employeeListTab = page.getByRole('link', { name: 'Employee List' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.employeeIdInput = page.locator('.oxd-input-group:has-text("Employee Id") input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
        this.successToast = page.locator('.oxd-toast--success');
    }

    async addEmployee(firstName: string, lastName: string, employeeId: string) {
        await this.pimMenu.click();
        await this.addEmployeeTab.click();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.employeeIdInput.fill(employeeId);
        await this.saveButton.click();
    }

    async searchEmployeeById(employeeId: string) {
        await this.pimMenu.click();
        await this.employeeListTab.click();
        await this.employeeIdInput.fill(employeeId);
        await this.searchButton.click();
    }
}