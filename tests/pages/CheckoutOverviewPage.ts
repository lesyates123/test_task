import { AuthenticatedPage } from "./AuthenticatedPage";

export class CheckoutOverviewPage extends AuthenticatedPage {
  private readonly pageTitle = this.page.getByText("Checkout: Overview", {
    exact: true,
  });
  private readonly finishButton = this.page.getByRole("button", {
    name: "Finish",
  });

  getPageTitle() {
    return this.pageTitle;
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }
}
