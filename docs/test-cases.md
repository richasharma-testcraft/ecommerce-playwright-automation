# Test Cases: Practice Software Testing (Toolshop)

**Application:** https://practicesoftwaretesting.com/
**Priority:** P1 = critical, P2 = important, P3 = nice to have
**Type:** Pos = positive, Neg = negative
**Status:** all cases start as "Planned" and change to "Automated" as scripts are written.
**Test data:** only dummy data is used. Exact error messages are confirmed on the site while writing each test.

## 1. Home Page and Navigation

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-001 | Open the home page | Pos | P1 | Page loads and the product list is visible | Automated |
| TC-002 | Header menu shows Home, Categories, Contact and Sign in | Pos | P1 | All menu items are visible | Automated |
| TC-003 | Open the Categories dropdown | Pos | P2 | Hand Tools, Power Tools, Other, Special Tools and Rentals are listed | Automated |
| TC-004 | Open the Contact page from the menu | Pos | P2 | Contact form is shown | Automated |
| TC-005 | Open the Sign in page from the menu | Pos | P1 | Login form is shown | Automated |
| TC-006 | Go to the second page of products using pagination | Pos | P2 | A different set of products is sTC-028hown | Planned |

## 2. Product Search, Sort and Filters

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-007 | Search for a product using a valid keyword (for example "hammer") | Pos | P1 | Matching products are listed | Automated |
| TC-008 | Search for a keyword with no matching product | Neg | P2 | No products are shown and the page does not break | Automated |
| TC-009 | Search with special characters | Neg | P3 | No error page is shown | Planned |
| TC-010 | Clear the search box | Pos | P3 | Full product list returns | Planned |
| TC-011 | Sort products by name and by price | Pos | P2 | Products are ordered as selected | Planned |
| TC-012 | Filter products by a category | Pos | P1 | Only products of that category are shown | Planned |
| TC-013 | Filter products by a sub-category (for example Hammer) | Pos | P2 | Only matching products are shown | Planned |
| TC-014 | Filter products by brand | Pos | P2 | Only products of that brand are shown | Planned |
| TC-015 | Change the price range slider | Pos | P2 | Products outside the range are not shown | Planned |
| TC-016 | Show only eco-friendly products | Pos | P3 | Product list changes according to the filter | Pl$1Automated |anned |

## 3. Product Details

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-017 | Open a product from the list | Pos | P1 | Name, price, description and specifications are visible | Automated |
| TC-018 | Product page shows related products | Pos | P3 | Related products list is visible | Planned |
| TC-019 | Increase and decrease quantity with the plus and minus buttons | Pos | P2 | Quantity value changes correctly | Planned |
| TC-020 | Try to set quantity below 1 | Neg | P2 | Quantity does not go below 1 | Planned |
| TC-021 | Out-of-stock product is labelled on the list | Pos | P3 | Out of stock label is visible on the card | Planned |

## 4. Shopping Cart

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-022 | Add one product to the cart | Pos | P1 | Product appears in the cart | Automated |
| TC-023 | Add a product with quantity 3 | Pos | P1 | Cart shows quantity 3 | Automated |
| TC-024 | Add two different products | Pos | P1 | Both products are in the cart | Planned |
| TC-025 | Verify cart total equals sum of price x quantity | Pos | P1 | Total is correct | Planned |
| TC-026 | Change quantity inside the cart | Pos | P2 | Line total and cart total update | Planned |
| TC-027 | Delete an item from the cart | Pos | P1 | Item is removed | Automated |
| TC-028 | Open the cart when it is empty | Neg | P3 | Empty cart state is shown without errors | Planned |
| TC-044 | Add Thor Hammer with quantity 2 (only one per customer is allowed) | Neg | P2 | Error says only one Thor Hammer can be in the cart | Automated |

## 5. Authentication

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-029 | Register a new user with valid dummy details | Pos | P1 | Account is created and user is taken to login | Planned |
| TC-030 | Login with the new user's valid credentials | Pos | P1 | User reaches the account area | Planned |
| TC-031 | Login with a valid email and a wrong password | Neg | P1 | Login fails with an error message | Planned |
| TC-032 | Login with an unregistered email | Neg | P2 | Login fails with an error message | Planned |
| TC-033 | Login with empty email and password | Neg | P2 | Validation messages are shown | Planned |
| TC-034 | Register with an already registered email | Neg | P2 | Registration is rejected | Planned |
| TC-035 | Register with required fields left empty | Neg | P2 | Validation messages are shown | Planned |
| TC-036 | Logout | Pos | P1 | User is signed out and Sign in is shown again | Planned |
| TC-037 | Password visibility (eye icon) on the login form | Pos | P3 | Password text is shown and hidden | Planned |

## 6. Contact Form

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-038 | Submit the contact form with valid details | Pos | P2 | Form is accepted and a confirmation is shown | Planned |
| TC-039 | Submit the contact form with all fields empty | Neg | P2 | Validation messages are shown | Planned |
| TC-040 | Submit the contact form with an invalid email | Neg | P2 | Email validation message is shown | Planned |

## 7. Favourites and Compare

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| TC-041 | Add a product to favourites while logged in | Pos | P3 | Product appears in the favourites list | Planned |
| TC-042 | Add a product to favourites while logged out | Neg | P3 | Behaviour is checked on the site and documented | Planned |
| TC-043 | Compare a product from the product page | Pos | P3 | Comparison view opens | Planned |

## 8. API Tests

Endpoints and status codes are confirmed in the Swagger documentation (https://api.practicesoftwaretesting.com/api/documentation) before each test is written.

| ID | Scenario | Type | Priority | Expected Result | Status |
|---|---|---|---|---|---|
| API-001 | GET products list | Pos | P1 | Success status and a list of products | Planned |
| API-002 | GET a single product by id | Pos | P2 | Success status and the matching product | Planned |
| API-003 | GET a product with an id that does not exist | Neg | P2 | Not found style error status | Planned |
| API-004 | GET brands list | Pos | P2 | Success status and brands | Planned |
| API-005 | GET categories list | Pos | P2 | Success status and categories | Planned |
| API-006 | POST register a new user | Pos | P1 | User is created | Planned |
| API-007 | POST login with valid credentials | Pos | P1 | Token is returned | Planned |
| API-008 | POST login with wrong password | Neg | P1 | Login is rejected | Planned |
| API-009 | GET current user details without a token | Neg | P2 | Request is rejected as unauthorised | Planned |