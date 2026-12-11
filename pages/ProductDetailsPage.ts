import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly increaseQuantityButton: Locator;
  readonly addToCartButton: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.increaseQuantityButton = page.locator('[data-test="increase-quantity"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartIcon = page.locator('[data-test="nav-cart"]');
  }

  async increaseQuantity(times: number) {
    for (let i = 0; i < times; i++) {
      await this.increaseQuantityButton.click();
    }
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}