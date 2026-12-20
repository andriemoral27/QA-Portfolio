import { type Locator, type Page } from '@playwright/test'

export class SortPage {
    readonly sortSelect: Locator
    readonly itemNames: Locator
    readonly itemPrices: Locator

    constructor(page: Page) {
        this.sortSelect = page.locator('[data-test="product-sort-container"]')
        this.itemNames = page.locator('[data-test="inventory-item-name"]')
        this.itemPrices = page.locator('[data-test="inventory-item-price"]')
    }

    async sortBy(option: string) {
        await this.sortSelect.selectOption(option)
    }

    async getItemNames() {
        return this.itemNames.allTextContents()
    }

    async getItemPrices() {
        const prices = await this.itemPrices.allTextContents()
        return prices.map((text) => Number(text.replace(/[^0-9.]/g, '')))
    }
}