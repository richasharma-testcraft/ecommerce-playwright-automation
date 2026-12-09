# Test Cases: Automation Exercise

**Priority:** P1 = critical, P2 = important, P3 = nice to have
**Type:** Pos = positive, Neg = negative
**Status:** all cases start as "Planned" and will change to "Automated" as scripts are written.

## 1. Authentication

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-001 | Register a new user with valid details | Pos | P1 | "ACCOUNT CREATED!" shown, user logged in | Planned |
| TC-002 | Login with correct email and password | Pos | P1 | "Logged in as username" shown | Planned |
| TC-003 | Login with incorrect email and password | Neg | P1 | Error "Your email or password is incorrect!" | Planned |
| TC-004 | Logout | Pos | P1 | User lands on login page | Planned |
| TC-005 | Register with an already registered email | Neg | P1 | Error "Email Address already exist!" | Planned |
| TC-101 | Login with correct email and wrong password | Neg | P2 | Login error shown | Planned |
| TC-102 | Login with empty email and password | Neg | P2 | User stays on login page | Planned |
| TC-103 | Signup with empty name or email | Neg | P2 | User stays on signup page | Planned |

## 2. Products

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-006 | Open All Products page and view product list | Pos | P1 | Product list is visible | Planned |
| TC-007 | Open product detail page | Pos | P1 | Name, category, price, availability, condition, brand visible | Planned |
| TC-008 | Search product with a valid keyword | Pos | P1 | "SEARCHED PRODUCTS" shown with matching items | Planned |
| TC-009 | View products by category | Pos | P2 | Category page opens with correct heading | Planned |
| TC-010 | View products by brand | Pos | P2 | Brand page opens with brand products | Planned |
| TC-011 | Add a review on a product | Pos | P3 | "Thank you for your review." shown | Planned |
| TC-104 | Search with a keyword that matches nothing | Neg | P2 | No products shown, page does not break | Planned |
| TC-105 | Search with special characters | Neg | P3 | No error page | Planned |

## 3. Cart

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-012 | Add two products to cart | Pos | P1 | Both in cart with correct price, quantity, total | Planned |
| TC-013 | Add product with quantity 4 from detail page | Pos | P1 | Cart shows quantity 4 | Planned |
| TC-014 | Remove a product from cart | Pos | P1 | Product removed | Planned |
| TC-015 | Add to cart from Recommended items | Pos | P2 | Product appears in cart | Planned |
| TC-016 | Cart items remain after login | Pos | P2 | Same products visible after login | Planned |
| TC-106 | Remove all products from cart | Neg | P2 | Empty cart message shown | Planned |
| TC-107 | Verify cart total equals sum of price x quantity | Pos | P1 | Total is correct | Planned |

## 4. Checkout and Orders

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-016A | Place order: register during checkout | Pos | P1 | "Your order has been placed successfully!" | Planned |
| TC-017 | Place order: register before checkout | Pos | P1 | Order placed successfully | Planned |
| TC-018 | Place order: login before checkout | Pos | P1 | Order placed successfully | Planned |
| TC-019 | Delivery and billing address match registration | Pos | P2 | Addresses match | Planned |
| TC-020 | Download invoice after order | Pos | P2 | Invoice file downloaded | Planned |
| TC-108 | Place order with empty card details | Neg | P2 | Order is not placed | Planned |

## 5. Other Features

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-021 | Submit Contact Us form with file upload | Pos | P2 | Success message shown | Planned |
| TC-022 | Subscribe from home page footer | Pos | P3 | "You have been successfully subscribed!" | Planned |
| TC-023 | Subscribe from cart page footer | Pos | P3 | Success message shown | Planned |
| TC-024 | Scroll up using arrow button | Pos | P3 | Page scrolls to top | Planned |

## 6. API Tests

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| API-001 | GET all products list | Pos | P1 | Status 200, products in response | Planned |
| API-002 | POST to products list | Neg | P2 | Status 405 | Planned |
| API-003 | GET all brands list | Pos | P2 | Status 200 | Planned |
| API-004 | POST search product with valid keyword | Pos | P1 | Status 200, matching products | Planned |
| API-005 | POST search product without parameter | Neg | P1 | Status 400 | Planned |
| API-006 | POST verify login with valid details | Pos | P1 | Status 200, "User exists!" | Planned |
| API-007 | POST verify login with invalid details | Neg | P1 | Status 404, "User not found!" | Planned |
| API-008 | POST verify login without email | Neg | P2 | Status 400 | Planned |
| API-009 | POST create account | Pos | P1 | Status 201, "User created!" | Planned |
| API-010 | DELETE account | Pos | P1 | Status 200, "Account deleted!" | Planned |