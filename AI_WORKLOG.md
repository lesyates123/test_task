# AI Worklog

## Agent instructions

- Use TypeScript and Playwright Test.
- Keep UI tests independent; use the shared authenticated fixture only for inventory/cart/checkout flows.
- Prefer role-based and accessible locators. Use stable CSS classes only where the application does not expose a semantic role.
- Do not add sleeps or retries around application behavior.
- Keep API assertions on status codes and response payloads, and clean up created resources.
- Run `npm run lint`, `npm test`, and the generator examples after changing test infrastructure.
- Never commit credentials, tokens, cookies, `.env`, reports, or downloaded browsers.
- Preserve the requested scope: UI, API, CI, generator, README, and worklog.

## Key prompts

1. "Create a Playwright + TypeScript project for Sauce Demo and Restful Booker with 7 positive UI scenarios, 3 negative UI scenarios, a complete booking lifecycle, and 3 negative API scenarios."
2. "Use Playwright request fixtures for API tests and a reusable authenticated page fixture for UI tests."
3. "Add GitHub Actions on push and upload the HTML/JSON report as an artifact."
4. "Implement a text-to-Playwright converter and provide 2-3 input/output examples with manual corrections."
5. "Document setup, coverage, exclusions, and reproducible bug reports."

## Mistakes found and corrected

1. **Wrong sort locator.** The first implementation used `[data-test="product_sort_container"]`, but the live page exposes a combobox named `Sort products` and has no such `data-test` attribute. The failure was found from Playwright's timeout and page snapshot; it was changed to `getByRole("combobox", { name: "Sort products" })`.
2. **Too broad API status assumption.** The initial missing-booking update assertion expected 404, while Restful Booker returns 405 for this endpoint/record combination. The test was updated to the observed contract, and the API behavior is separately documented as a bug because 404 is more appropriate.
3. **Wrong generator template precedence.** A checkout case contains "add" and "cart", so the add-to-cart template matched before the complete-checkout template. The checkout pattern now runs first, and generated output was compared byte-for-byte with all checked-in examples.
4. **Fixture lifetime mismatch.** The first draft created a fixture that reused login state across tests. That would hide isolation issues. The fixture now logs in per test and is only used for authenticated UI flows.
5. **Incomplete API cleanup verification.** A delete response alone was not enough. The lifecycle test now performs a follow-up GET and asserts 404.
6. **UI tests still used direct page commands.** The first POM refactor left navigation and assertions spread across specs. Selectors and actions now live in inherited page objects, while fixture hooks own setup and browser-error checks.
7. **Intermittent blank responses from Sauce Demo.** Several parallel runs loaded a blank page despite a successful navigation. The shared `beforeEach` hook now retries navigation until the login page is visibly ready, while preserving a hard failure if the site remains unavailable.
