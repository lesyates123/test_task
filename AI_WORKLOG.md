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
2. **API status and cleanup assumptions.** The first missing-booking update expectation was 404, but the service returned 405. A DELETE response alone also did not prove removal. Actual responses were checked, the observed behavior was documented as a bug, and the lifecycle now follows DELETE with GET and expects 404.
3. **Generator template precedence and output drift.** Checkout input contains words that matched the add-to-cart template, and initial generated formatting differed from checked-in output. The checkout template now has priority, and outputs are compared with all examples.
4. **Incomplete POM/data extraction.** The first refactor left some selectors and test values in specs. Locator names were centralized in `tests/pages/locators.ts`, test inputs and expected values moved to fixtures, and specs were searched for remaining literal arguments.
5. **External-site readiness and timeout mismatch.** Sauce Demo intermittently returned a blank page; the readiness retry initially exceeded the default test timeout. The retry was bounded and Playwright's timeout was aligned with it. If the external site remains unavailable, the test still fails explicitly.
