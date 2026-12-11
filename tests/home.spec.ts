import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home page and navigation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('TC-001 home page loads with product search', async () => {
    await homePage.verifyHomePageLoaded();
  });

  test('TC-002 header menu shows main links', async () => {
    await expect(homePage.homeLink).toBeVisible();
    await expect(homePage.categoriesMenu).toBeVisible();
    await expect(homePage.contactLink).toBeVisible();
    await expect(homePage.signInLink).toBeVisible();
  });

  test('TC-003 categories dropdown lists the categories', async ({ page }) => {
    await homePage.openCategories();
    await expect(page.getByRole('link', { name: 'Hand Tools' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Power Tools' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Rentals' })).toBeVisible();
  });

  test('TC-004 contact page opens from the menu', async ({ page }) => {
    await homePage.openContact();
    await expect(page).toHaveURL(/contact/);
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();
  });

  test('TC-005 sign in page opens from the menu', async ({ page }) => {
    await homePage.openSignIn();
    await expect(page).toHaveURL(/login/);
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  });
});