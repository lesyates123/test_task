import { test, expect } from "../fixtures/auth";

async function addOneItemAndOpenCheckout(
  page: import("@playwright/test").Page,
): Promise<void> {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.locator(".shopping_cart_link").click();
  await page.getByRole("button", { name: "Checkout" }).click();
}

test("checkout completes successfully", async ({ authenticatedPage }) => {
  await addOneItemAndOpenCheckout(authenticatedPage);
  await authenticatedPage.getByPlaceholder("First Name").fill("Ada");
  await authenticatedPage.getByPlaceholder("Last Name").fill("Lovelace");
  await authenticatedPage.getByPlaceholder("Zip/Postal Code").fill("01001");
  await authenticatedPage.getByRole("button", { name: "Continue" }).click();

  await expect(
    authenticatedPage.getByText("Checkout: Overview", { exact: true }),
  ).toBeVisible();
  await authenticatedPage.getByRole("button", { name: "Finish" }).click();
  await expect(
    authenticatedPage.getByText("Thank you for your order!", { exact: true }),
  ).toBeVisible();
});

test("checkout rejects an empty required field", async ({
  authenticatedPage,
}) => {
  await addOneItemAndOpenCheckout(authenticatedPage);
  await authenticatedPage.getByRole("button", { name: "Continue" }).click();

  await expect(authenticatedPage.locator('[data-test="error"]')).toHaveText(
    "Error: First Name is required",
  );
});
