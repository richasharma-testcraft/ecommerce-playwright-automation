import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly homeLink: Locator;
  readonly categoriesMenu: Locator;
  readonly contactLink: Locator;
  readonly signInLink: Locator;
  readonly searchBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
    this.categoriesMenu = page.getByText('Categories', { exact: true });
    this.contactLink = page.getByRole('link', { name: 'Contact', exact: true });
    this.signInLink = page.getByRole('link', { name: 'Sign in', exact: true });
    this.searchBox = page.getByPlaceholder('Search');
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async verifyHomePageLoaded() {
    await expect(this.page).toHaveTitle(/Practice Software Testing/);
    await expect(this.searchBox).toBeVisible();
  }

  async openCategories() {
    await this.categoriesMenu.click();
  }

  async openContact() {
    await this.contactLink.click();
  }

  async openSignIn() {
    await this.signInLink.click();
  }
}