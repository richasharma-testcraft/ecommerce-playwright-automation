# Application Under Test: Practice Software Testing (Toolshop)

**URL:** https://practicesoftwaretesting.com/
**Type:** E-commerce demo web application (hand and power tools shop) built for learning software testing and test automation.
**Technology (as documented):** Angular front end, Laravel REST API, MariaDB database.

## 1. Product Catalog
- Product cards on the home page with name, price and CO2 rating.
- Out-of-stock products are labelled on the card.
- Pagination across multiple pages.

## 2. Search, Sort and Filters
- Search box for products by name.
- Sorting of the product list.
- Price range slider.
- Filter by category (Hand Tools, Power Tools, Other) and sub-category.
- Filter by brand.
- Sustainability filter (eco-friendly products only).

## 3. Product Details
- Product name, brand and category labels, price and description.
- Quantity selector (plus and minus).
- Add to cart, Add to favourites and Compare actions.
- Specifications table and related products list.

## 4. Shopping Cart and Checkout
- Add products to the cart and change quantity.
- Delete items from the cart.
- Checkout flow with address details and payment options.

## 5. Navigation
- Menu: Home, Categories (Hand Tools, Power Tools, Other, Special Tools, Rentals), Contact, Sign in and language selector.
- Rentals section for rental products.

## 6. User Account
- Login with email and password, plus Sign in with Google.
- Register a new account and Forgot password.
- Customer account area: update profile, change password, invoices, favourites and contact messages.

## 7. Contact Form
- Fields: first name, last name, email, subject (dropdown) and message.
- Optional file attachment.

## 8. Public APIs
- REST API documented with Swagger (https://api.practicesoftwaretesting.com/api/documentation).
- GraphQL API for the same data (products, brands, categories, users, invoices, carts and favourites).

## 9. Test Environment Notes
- The application is a public demo. No real personal data is used in any test.
- A separate "with bugs" version exists for bug hunting practice.

## Test Approach
- Positive and negative scenarios for every feature above.
- UI automation with Playwright and TypeScript using the Page Object Model.
- API tests for the REST endpoints.
- Dummy test data only.