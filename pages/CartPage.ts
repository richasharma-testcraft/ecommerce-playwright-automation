import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly deleteButtons: Locator;
  readonly quantityInputs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.deleteButtons = page.locator('.btn.btn-danger');
    this.quantityInputs = page.getByRole('spinbutton');
  }

  async deleteFirstItem() {
    await this.deleteButtons.first().click();
  }
}