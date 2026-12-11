# Toolshop Playwright Automation Framework

## Project Overview

This project is an End-to-End QA automation framework built with Playwright and TypeScript. It automates and validates important e-commerce user workflows and REST API behaviour on a public demo shop made for testing practice.

## Application Under Test

- Application: Practice Software Testing (Toolshop)
- URL: https://practicesoftwaretesting.com/
- Type: E-commerce demo web application (hand and power tools shop)
- API documentation: https://api.practicesoftwaretesting.com/api/documentation

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Git and GitHub

## Testing Scope

The planned automation coverage includes:

- Home page and navigation
- Product search, sorting and filters
- Product details
- Shopping cart operations
- User registration and login
- Contact form
- Favourites and product comparison
- REST API tests
- Positive and negative scenarios

The full list is in [docs/test-cases.md](docs/test-cases.md) and the application features are described in [docs/website-features.md](docs/website-features.md).

## Framework Goals

- Build a maintainable automation framework.
- Follow the Page Object Model (POM).
- Create reusable test utilities and test data.
- Generate detailed test reports.
- Support cross-browser testing.
- Integrate automated execution with CI/CD.

## Project Structure

```
docs/          Application features and test cases
pages/         Page Objects
tests/         Automated test specs
utils/         Helper functions
test-data/     Dummy test data
playwright.config.ts
```

## How to Run the Tests

```
npm install
npx playwright install
npx playwright test
```

## Project Status

Test planning is complete. UI automation is in progress.

---

**Note:** This repository contains QA automation code, test scripts, test data and testing documentation only. It does not contain the source code of the application under test.