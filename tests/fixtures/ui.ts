import { expect, test as base } from "@playwright/test";
import { CartPage } from "../pages/CartPage";
import { CheckoutCompletePage } from "../pages/CheckoutCompletePage";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

type UiFixtures = {
  testData: TestData;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

type Credentials = {
  username: string;
  password: string;
};

type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

type TestData = {
  users: {
    standard: Credentials;
    invalidPassword: Credentials;
    lockedOut: Credentials;
  };
  checkoutCustomer: CheckoutCustomer;
  sortOptions: {
    nameDescending: "za";
    nameAscending: "az";
    priceAscending: "lohi";
    priceDescending: "hilo";
  };
  expected: {
    inventoryUrl: RegExp;
    catalogItemCount: number;
    firstProductName: string;
    firstProductPrice: string;
    sortedProductNames: {
      nameDescending: string;
      nameAscending: string;
      priceAscending: string;
      priceDescending: string;
    };
    cartItemCount: number;
    emptyCartItemCount: number;
    cartBadgeCount: string;
    emptyCartBadgeCount: number;
    checkoutRequiredFieldError: string;
    invalidCredentialsError: string;
    lockedOutUserError: string;
  };
};

const pageErrors = new WeakMap<import("@playwright/test").Page, string[]>();

export const test = base.extend<UiFixtures>({
  testData: {
    users: {
      standard: {
        username: "standard_user",
        password: "secret_sauce",
      },
      invalidPassword: {
        username: "standard_user",
        password: "wrong_password",
      },
      lockedOut: {
        username: "locked_out_user",
        password: "secret_sauce",
      },
    },
    checkoutCustomer: {
      firstName: "Ada",
      lastName: "Lovelace",
      postalCode: "01001",
    },
    sortOptions: {
      nameDescending: "za",
      nameAscending: "az",
      priceAscending: "lohi",
      priceDescending: "hilo",
    },
    expected: {
      inventoryUrl: /inventory\.html$/,
      catalogItemCount: 6,
      firstProductName: "Sauce Labs Backpack",
      firstProductPrice: "$29.99",
      sortedProductNames: {
        nameDescending: "Test.allTheThings() T-Shirt (Red)",
        nameAscending: "Sauce Labs Backpack",
        priceAscending: "Sauce Labs Onesie",
        priceDescending: "Sauce Labs Fleece Jacket",
      },
      cartItemCount: 1,
      emptyCartItemCount: 0,
      cartBadgeCount: "1",
      emptyCartBadgeCount: 0,
      checkoutRequiredFieldError: "Error: First Name is required",
      invalidCredentialsError: "Username and password do not match",
      lockedOutUserError: "Sorry, this user has been locked out",
    },
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

async function setupUiPage(
  page: import("@playwright/test").Page,
  loginPage: LoginPage,
): Promise<void> {
  const errors: string[] = [];
  pageErrors.set(page, errors);
  page.on("pageerror", (error) => errors.push(error.message));

  await expect(async () => {
    await loginPage.navigate();
    await loginPage.waitUntilReady();
  }).toPass({
    timeout: 60_000,
    intervals: [1_000, 2_000, 5_000],
  });
}

async function assertNoPageErrors(
  page: import("@playwright/test").Page,
): Promise<void> {
  expect(pageErrors.get(page) ?? []).toEqual([]);
}

test.beforeEach(async ({ page, loginPage }) => {
  await setupUiPage(page, loginPage);
});

test.afterEach(async ({ page }) => {
  await assertNoPageErrors(page);
});

export { expect };
