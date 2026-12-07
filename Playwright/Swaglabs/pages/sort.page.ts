import { type Page, type Locator } from '@playwright/test';

export class SortItem {
  readonly page: Page;
  readonly sortOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortOption = page.locator('[data-test="product-sort-container"]');
  }

  async itemOptions(itemSort: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortOption.selectOption(itemSort);
  }
}