import { test, expect } from "../fixtures/auth";

test("catalog displays six products with names and prices", async ({
  authenticatedPage,
}) => {
  const items = authenticatedPage.locator(".inventory_item");

  await expect(items).toHaveCount(6);
  await expect(items.first().locator(".inventory_item_name")).toHaveText(
    "Sauce Labs Backpack",
  );
  await expect(items.first().locator(".inventory_item_price")).toHaveText("$29.99");
});

test("catalog supports all four sort orders", async ({ authenticatedPage }) => {
  const sort = authenticatedPage.getByRole("combobox", {
    name: "Sort products",
  });
  const names = authenticatedPage.locator(".inventory_item_name");

  await sort.selectOption("za");
  await expect(names.first()).toHaveText("Test.allTheThings() T-Shirt (Red)");

  await sort.selectOption("az");
  await expect(names.first()).toHaveText("Sauce Labs Backpack");

  await sort.selectOption("lohi");
  await expect(names.first()).toHaveText("Sauce Labs Onesie");

  await sort.selectOption("hilo");
  await expect(names.first()).toHaveText("Sauce Labs Fleece Jacket");
});
