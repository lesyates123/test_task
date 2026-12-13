import { test, expect } from "../fixtures/ui";

test("catalog displays six products with names and prices", async ({
  testData,
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login(testData.users.standard);

  await expect(inventoryPage.getInventoryItems()).toHaveCount(
    testData.expected.catalogItemCount,
  );
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    testData.expected.firstProductName,
  );
  await expect(inventoryPage.getFirstProductPrice()).toHaveText(
    testData.expected.firstProductPrice,
  );
});

test("catalog supports all four sort orders", async ({
  testData,
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login(testData.users.standard);

  await inventoryPage.sortBy(testData.sortOptions.nameDescending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    testData.expected.sortedProductNames.nameDescending,
  );

  await inventoryPage.sortBy(testData.sortOptions.nameAscending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    testData.expected.sortedProductNames.nameAscending,
  );

  await inventoryPage.sortBy(testData.sortOptions.priceAscending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    testData.expected.sortedProductNames.priceAscending,
  );

  await inventoryPage.sortBy(testData.sortOptions.priceDescending);
  await expect(inventoryPage.getFirstProductName()).toHaveText(
    testData.expected.sortedProductNames.priceDescending,
  );
});
