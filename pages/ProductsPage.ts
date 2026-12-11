import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.productCards = page.locator('[data-test^="product-"]');
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async searchFor(keyword: string) {
    await this.searchBox.fill(keyword);
    await this.searchButton.click();
  }

  async openFirstProduct() {
    await this.productCards.first().click();
  }
    async openProductByName(name: string) {
    await this.productCards.filter({ hasText: name }).first().click();
  }

  async verifyProductsVisible() {
    await expect(this.productCards.first()).toBeVisible();
  }
}