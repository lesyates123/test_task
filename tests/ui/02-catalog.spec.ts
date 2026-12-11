import { test, expect } from "../fixtures/ui";

test("catalog displays six products with names and prices", async ({
  testData,
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login(testData.users.standard);

  await expect(inventoryPage.getInventoryItems()).toHaveCount(6);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Backpack",
  );
  await expect(inventoryPage.getFirstProductPrice()).toHaveText("$29.99");
});

test("catalog supports all four sort orders", async ({
  testData,
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login(testData.users.standard);

  await inventoryPage.sortBy(testData.sortOptions.nameDescending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Test.allTheThings() T-Shirt (Red)",
  );

  await inventoryPage.sortBy(testData.sortOptions.nameAscending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Backpack",
  );

  await inventoryPage.sortBy(testData.sortOptions.priceAscending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Onesie",
  );

  await inventoryPage.sortBy(testData.sortOptions.priceDescending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    "Sauce Labs Fleece Jacket",
  );
});
