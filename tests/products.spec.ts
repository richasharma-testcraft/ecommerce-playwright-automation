import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Product search and details', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('TC-007 search with a valid keyword shows matching products', async () => {
    await productsPage.searchFor('hammer');
    await productsPage.verifyProductsVisible();
    await expect(productsPage.productCards.first()).toContainText(/hammer/i);
  });

    test('TC-008 search with a keyword that matches nothing', async ({ page }) => {
    await productsPage.searchFor('zzzzqqqq');
    await expect(page.getByText('Searched for: zzzzqqqq')).toBeVisible();
    await expect(page.getByText('There are no products found.')).toBeVisible();
    await expect(productsPage.productCards).toHaveCount(0);
  });

  test('TC-017 open a product shows its details', async ({ page }) => {
    await productsPage.verifyProductsVisible();
    await productsPage.openFirstProduct();
    await expect(page).toHaveURL(/product/);
    await expect(page.getByRole('button', { name: /add to cart/i })).toBeVisible();
  });
});