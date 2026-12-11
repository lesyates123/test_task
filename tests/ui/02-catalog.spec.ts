import { test, expect } from "../fixtures/ui";

test("catalog displays six products with names and prices", async ({
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");

  await expect(inventoryPage.getInventoryItems()).toHaveCount(6);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Backpack",
  );
  await expect(inventoryPage.getFirstProductPrice()).toHaveText("$29.99");
});

test("catalog supports all four sort orders", async ({
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");

  await inventoryPage.sortBy("za");
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Test.allTheThings() T-Shirt (Red)",
  );

  await inventoryPage.sortBy("az");
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Backpack",
  );

  await inventoryPage.sortBy("lohi");
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Onesie",
  );

  await inventoryPage.sortBy("hilo");
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Fleece Jacket",
  );
});
