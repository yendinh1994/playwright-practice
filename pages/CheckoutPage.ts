import { type Page, type Locator} from '@playwright/test';

export class CheckoutPage {
  readonly completeHeader: Locator;

  constructor(readonly page: Page) {
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async fillInfo(firstName: string, lastName: string, zip: string) {
    // TODO: điền 3 ô, rồi bấm Continue
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(zip);

    await this.page.locator('[data-test="continue"]').click();
    // gợi ý: getByPlaceholder('First Name'), 'Last Name', 'Zip/Postal Code'
    // nút: page.locator('[data-test="continue"]')
  }

  async finish() {
    // TODO: bấm page.locator('[data-test="finish"]')
    await this.page.locator('[data-test="finish"]').click();
  }
}