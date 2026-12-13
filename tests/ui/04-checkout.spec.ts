import { test, expect } from "../fixtures/ui";

test("checkout completes successfully", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.fillCustomerDetails(testData.checkoutCustomer);
  await checkoutPage.continueCheckout();

  await expect(checkoutOverviewPage.getPageTitle()).toBeVisible();
  await checkoutOverviewPage.finishCheckout();
  await expect(checkoutCompletePage.getConfirmationMessage()).toBeVisible();
});

test("checkout rejects an empty required field", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.continueCheckout();

  await expect(checkoutPage.getErrorMessage()).toHaveText(
    testData.expected.checkoutRequiredFieldError,
  );
});
