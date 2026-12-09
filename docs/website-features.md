# Application Under Test: Automation Exercise

**URL:** https://automationexercise.com/
**Type:** E-commerce demo website (clothing store) built for automation practice.

## 1. Product Catalog
- 34 products across Women, Men and Kids categories.
- Each product shows name, price (Rs.) and an "Add to cart" option.
- Recommended items section on the home page.

## 2. Navigation and Filters
- Category filter: Women (Dress, Tops, Saree), Men (Tshirts, Jeans), Kids (Dress, Tops & Shirts).
- Brand filter: Polo, H&M, Madame, Mast & Harbour, Babyhug, Allen Solly Junior, Kookie Kids, Biba.
- Product search by name.

## 3. Product Details
- Name, category, price, availability, condition and brand.
- Quantity selector.
- "Write Your Review" form (name, email, review).

## 4. Shopping Cart
- Add products from home, products, detail and recommended sections.
- Remove products, verify price, quantity and total.
- Cart contents persist after login.

## 5. User Account
- Signup: name, email, then full account form (title, password, date of birth, address, country, state, city, zipcode, mobile number).
- Login with valid and invalid credentials.
- Duplicate email signup validation.
- Logout and Delete Account.

## 6. Checkout and Orders
- Three flows: register during checkout, register before checkout, login before checkout.
- Delivery and billing address review, order comment.
- Payment form: name on card, card number, CVC, expiry.
- Order success confirmation and invoice download.

## 7. Other Pages
- Contact Us form with file upload.
- Newsletter subscription (home page and cart page).
- Scroll-up arrow button.

## 8. Public APIs (14)
- Products list, brands list, search product.
- Verify login (valid, invalid, missing parameters).
- Create, update, delete account and get user details by email.
- Unsupported methods return 405, missing parameters return 400.

## Test Approach
- Positive and negative scenarios for every feature above.
- UI automation with Playwright + TypeScript, plus API tests.
- Only dummy test data is used. No real personal information.