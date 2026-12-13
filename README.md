# Sauce Demo + Restful Booker QA

Playwright Test + TypeScript suite for:

- UI: <https://www.saucedemo.com>
- API: <https://restful-booker.herokuapp.com>

## Requirements

- Node.js 24+
- npm

## Setup and run

```bash
npm ci
npx playwright install --with-deps chromium
npm run lint
npm test
```

Useful commands:

```bash
npm run test:ui
npm run test:api
npm run test:generated
npm run generate:test -- --case examples/cases/login.txt --out tests/generated/login.spec.ts
```

Optional overrides:

```bash
UI_BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://restful-booker.herokuapp.com
```

Reports are written to `playwright-report/` and `test-results/`. GitHub Actions uploads both directories on every push and pull request.

## Coverage

### Page Object Model

UI tests use a layered POM:

- `BasePage` contains shared navigation and page access.
- `AuthenticatedPage` inherits from `BasePage` and owns the cart header controls.
- `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`, `CheckoutOverviewPage`, and `CheckoutCompletePage` own page-specific selectors and actions.
- All locator names and CSS selectors are centralized in `tests/pages/locators.ts`.
- `tests/fixtures/ui.ts` provides page objects through fixtures and adds `beforeEach`/`afterEach` hooks.
- `testData` fixture owns credentials, checkout customer details, sort options, and expected assertion values (texts, counts, and URL pattern); specs do not pass those values as literals.

The `beforeEach` hook retries navigation until the login page is ready; `afterEach` fails tests on uncaught browser page errors.

### UI: 9 tests

Positive/main scenarios:

- successful login and six-item catalog
- catalog content and prices
- all four sort modes
- add to cart and badge/content update
- remove from cart
- successful checkout
- checkout form submission

Negative/boundary scenarios:

- invalid credentials
- locked-out user
- missing required checkout field

### API: 4 tests

- authorization -> create -> update -> delete -> verify 404
- bad credentials
- create with a missing required field
- update a nonexistent booking

### Deliberately not covered

- visual regression and screenshots comparison
- cross-browser and mobile-device matrices
- accessibility audits
- performance/load testing
- real payment processing
- destructive or stateful tests against a custom production environment
- comprehensive Restful Booker endpoint coverage

The suite uses public demo environments and does not require application credentials beyond the documented public test account.

## Text-to-Playwright converter

`src/generate-test.ts` accepts a text case with steps and an expected result, recognizes the supported scenario patterns, and emits runnable Playwright TypeScript using the shared POM fixtures. It is deterministic and headless; no external model or secret is required. The converter currently supports successful login, add-to-cart, and complete checkout. Unsupported patterns fail explicitly instead of emitting a guess.

The three checked-in examples are in [examples/cases/](examples/cases/) and [examples/generated/](examples/generated/). Run all generated examples with:

```bash
npm run test:generated
```

### Example 1: login

Input:

```text
Test case: Successful login
Steps:
1. Open the Sauce Demo login page.
2. Enter standard_user and secret_sauce.
3. Click Login.
Expected result: The inventory page opens and Products is visible.
```

Generated: [examples/generated/login.spec.ts](examples/generated/login.spec.ts)  
Result: passed without manual changes.

### Example 2: add to cart

Input:

```text
Test case: Add a product to the cart
Steps:
1. Log in as standard_user.
2. Click Add to cart for the first product.
3. Open the cart.
Expected result: The cart badge is 1 and the cart contains one item.
```

Generated: [examples/generated/add-to-cart.spec.ts](examples/generated/add-to-cart.spec.ts)  
Result: passed without manual changes.

### Example 3: complete checkout

Input:

```text
Test case: Complete checkout
Steps:
1. Log in as standard_user.
2. Add the first product to the cart.
3. Proceed to checkout and enter Ada Lovelace and ZIP 01001.
4. Continue and finish the order.
Expected result: The confirmation Thank you for your order! is visible.
```

Generated: [examples/generated/checkout.spec.ts](examples/generated/checkout.spec.ts)  
Result: passed. An initial manual formatting adjustment was later incorporated into the generator template; the generated output now matches the checked-in example.

## Bug reports

### BUG-001: Missing required booking field returns 500

**Environment:** Restful Booker public API, `POST /booking`

**Steps to reproduce:**

1. Send a booking payload without `firstname`.
2. Send the request with valid values for the remaining fields.

**Expected result:** The API returns `400 Bad Request` and describes the invalid/missing field.

**Actual result:** The API returns `500 Internal Server Error`.

**Automated coverage:** `tests/api/booking.spec.ts` (`booking without required fields is rejected`)

### BUG-002: Invalid credentials return 200

**Environment:** Restful Booker public API, `POST /auth`

**Steps to reproduce:**

1. Send username `admin` and password `incorrect`.
2. Inspect the response status and body.

**Expected result:** The API returns `401 Unauthorized` and does not issue a token.

**Actual result:** The API returns `200 OK` with `{ "reason": "Bad credentials" }`.

**Automated coverage:** `tests/api/booking.spec.ts` (`bad credentials are rejected`)

### BUG-003: Updating a nonexistent booking returns 405

**Environment:** Restful Booker public API, `PUT /booking/999999999`

**Steps to reproduce:**

1. Authenticate successfully.
2. Send a valid booking payload to a nonexistent booking ID.
3. Inspect the response status.

**Expected result:** The API returns `404 Not Found`.

**Actual result:** The API returns `405 Method Not Allowed`.

**Automated coverage:** `tests/api/booking.spec.ts` (`updating a missing booking returns not found`)
