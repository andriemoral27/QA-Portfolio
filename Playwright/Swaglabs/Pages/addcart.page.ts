import { type Page, type Locator } from '@playwright/test';

export class AddToCartPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('#add-to-cart');
    this.removeButton = page.getByText('Remove');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addItem(productName: string) {
    await this.page.getByText(productName).click();
    await this.addToCartButton.click();
  }

  async removeItem() {
    await this.removeButton.click();
  }
}
