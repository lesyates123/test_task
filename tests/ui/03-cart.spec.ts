import { test, expect } from "../fixtures/auth";

test("adding a product updates the cart badge and cart contents", async ({
  authenticatedPage,
}) => {
  await authenticatedPage
    .getByRole("button", { name: "Add to cart" })
    .first()
    .click();

  await expect(authenticatedPage.locator(".shopping_cart_badge")).toHaveText("1");
  await authenticatedPage.locator(".shopping_cart_link").click();
  await expect(authenticatedPage.locator(".cart_item")).toHaveCount(1);
  await expect(
    authenticatedPage.locator(".inventory_item_name"),
  ).toHaveText("Sauce Labs Backpack");
});

test("removing a product clears the cart", async ({ authenticatedPage }) => {
  await authenticatedPage
    .getByRole("button", { name: "Add to cart" })
    .first()
    .click();
  await authenticatedPage.locator(".shopping_cart_link").click();
  await authenticatedPage.getByRole("button", { name: "Remove" }).click();

  await expect(authenticatedPage.locator(".cart_item")).toHaveCount(0);
  await expect(authenticatedPage.locator(".shopping_cart_badge")).toHaveCount(0);
});
