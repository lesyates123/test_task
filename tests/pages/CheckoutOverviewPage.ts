import { AuthenticatedPage } from "./AuthenticatedPage";
import { locators } from "./locators";

export class CheckoutOverviewPage extends AuthenticatedPage {
  private readonly pageTitle = this.page.getByText(
    locators.checkout.overviewTitle,
    { exact: true },
  );
  private readonly finishButton = this.page.getByRole(
    locators.roles.button,
    {
    name: locators.checkout.finishButton,
    },
  );

  getPageTitle() {
    return this.pageTitle;
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }
}
