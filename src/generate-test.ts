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
    return `import { test, expect } from "@playwright/test";

test(${titleLiteral}, async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory\\.html$/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});
`;
  }

  if (text.includes("checkout") && text.includes("complete")) {
    return `import { test, expect } from "@playwright/test";

test(${titleLiteral}, async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.locator(".shopping_cart_link").click();
  await page.getByRole("button", { name: "Checkout" }).click();
  await page.getByPlaceholder("First Name").fill("Ada");
  await page.getByPlaceholder("Last Name").fill("Lovelace");
  await page.getByPlaceholder("Zip/Postal Code").fill("01001");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Finish" }).click();
  await expect(
    page.getByText("Thank you for your order!", { exact: true }),
  ).toBeVisible();
});
`;
  }

  if (text.includes("add") && text.includes("cart")) {
    return `import { test, expect } from "@playwright/test";

test(${titleLiteral}, async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  await page.locator(".shopping_cart_link").click();
  await expect(page.locator(".cart_item")).toHaveCount(1);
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
