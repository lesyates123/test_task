import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

type CliOptions = {
  input: string;
  output: string;
};

function parseArgs(argv: string[]): CliOptions {
  const inputIndex = argv.indexOf("--case");
  const outputIndex = argv.indexOf("--out");
  const input = inputIndex >= 0 ? argv[inputIndex + 1] : undefined;
  const output = outputIndex >= 0 ? argv[outputIndex + 1] : undefined;

  if (!input || !output) {
    throw new Error("Usage: npm run generate:test -- --case <file> --out <file>");
  }

  return { input, output };
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function renderTest(caseText: string): string {
  const text = normalize(caseText);
  const title = caseText
    .split(/\r?\n/, 1)[0]
    ?.replace(/^(test case|tc)\s*:?\s*/i, "")
    .trim() || "Generated test";
  const titleLiteral = JSON.stringify(title);

  if (text.includes("login") && text.includes("standard_user")) {
    return `import { test, expect } from "../../tests/fixtures/ui";

test(${titleLiteral}, async ({ testData, loginPage, inventoryPage }) => {
  await loginPage.login(testData.users.standard);
  await expect(inventoryPage.getUrl()).toMatch(testData.expected.inventoryUrl);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
});
`;
  }

  if (text.includes("checkout") && text.includes("complete")) {
    return `import { test, expect } from "../../tests/fixtures/ui";

test(${titleLiteral}, async ({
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
  await expect(
    checkoutCompletePage.getConfirmationMessage(),
  ).toBeVisible();
});
`;
  }

  if (text.includes("add") && text.includes("cart")) {
    return `import { test, expect } from "../../tests/fixtures/ui";

test(${titleLiteral}, async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await expect(inventoryPage.getCartBadge()).toHaveText(
    testData.expected.cartBadgeCount,
  );
  await inventoryPage.openCart();
  await expect(cartPage.getCartItems()).toHaveCount(
    testData.expected.cartItemCount,
  );
});
`;
  }

  throw new Error(
    "Unsupported test case. Use a login, add-to-cart, or complete-checkout scenario.",
  );
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  const inputPath = resolve(options.input);
  const outputPath = resolve(options.output);
  const caseText = await readFile(inputPath, "utf8");
  const testSource = renderTest(caseText);

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, testSource, "utf8");
  console.log(`Generated ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
