import { test, expect, Page } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping cart', () => {
  let productsPage: ProductsPage;
  let detailsPage: ProductDetailsPage;
  let cartPage: CartPage;

  const openProduct = async (page: Page, name: string) => {
    await productsPage.searchFor(name);
    await productsPage.openProductByName(name);
    await expect(page.getByRole('heading', { name })).toBeVisible();
    await expect(detailsPage.addToCartButton).toBeEnabled();
  };

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    detailsPage = new ProductDetailsPage(page);
    cartPage = new CartPage(page);
    await productsPage.goto();
  });

  test('TC-022 add one product to the cart', async ({ page }) => {
    await openProduct(page, 'Slip Joint Pliers');
    await detailsPage.addToCart();
    await detailsPage.openCart();
    await expect(page.getByText('Slip Joint Pliers').first()).toBeVisible();
    await expect(cartPage.deleteButtons.first()).toBeVisible();
  });

  test('TC-023 add a product with quantity 3', async ({ page }) => {
    await openProduct(page, 'Slip Joint Pliers');
    await detailsPage.increaseQuantity(2);
    await detailsPage.addToCart();
    await detailsPage.openCart();
    await expect(cartPage.quantityInputs.first()).toHaveValue('3');
  });

  test('TC-027 delete an item from the cart', async ({ page }) => {
    await openProduct(page, 'Slip Joint Pliers');
    await detailsPage.addToCart();
    await detailsPage.openCart();
    await cartPage.deleteFirstItem();
    await expect(cartPage.deleteButtons).toHaveCount(0);
  });

  test('TC-044 Thor Hammer cannot be added more than once', async ({ page }) => {
    await openProduct(page, 'Thor Hammer');
    await detailsPage.increaseQuantity(1);
    await detailsPage.addToCart();
    await expect(page.getByText(/only have one Thor Hammer/i)).toBeVisible();
  });
});