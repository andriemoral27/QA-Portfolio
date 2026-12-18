import { type Page, type Locator } from '@playwright/test'

export class menuPage {
    readonly page: Page
    readonly menuButton: Locator
    readonly allItems: Locator
    readonly dynamicCatalog: Locator
    readonly lazyloadOption: Locator
    readonly spinnerOption: Locator
    readonly sliderOption: Locator
    readonly aboutPage: Locator
    readonly logoutButton: Locator
    readonly resetappState: Locator

    constructor(page: Page) {
        this.page = page
        this.menuButton = page.locator('#react-burger-menu-btn')
        this.allItems = page.locator('#inventory_sidebar_link')
        this.dynamicCatalog = page.locator('#dynamic_catalog_sidebar_link')
        this.lazyloadOption = page.locator('#dynamic_catalog_lazy_load_link')
        this.sliderOption = page.locator('#dynamic_catalog_slider_link')
        this.spinnerOption = page.locator('#dynamic_catalog_spinner_link')
        this.aboutPage = page.getByRole('link', { name: 'About' })
        this.logoutButton = page.locator('#logout_sidebar_link')
        this.resetappState = page.locator('#reset_sidebar_link')
    }

    async openMenu() {
        await this.menuButton.click()
        await this.logoutButton.waitFor({ state: 'visible' })
    }

    async allitems() {
        await this.allItems.click()
    }

    async dynamicOpen(){
        await this.dynamicCatalog.click()
    }
    async lazyloadOpen(){
        await this.lazyloadOption.click()
    }
    async spinnerOpen(){
        await this.spinnerOption.click()
    }
    async sliderOpen(){
        await this.sliderOption.click()
    }

    async aboutOption() {
        await this.aboutPage.click()
    }

    async logoutOption() {
        await this.logoutButton.click()
    }

    async resetappstateOption() {
        await this.resetappState.click()
    }
}
