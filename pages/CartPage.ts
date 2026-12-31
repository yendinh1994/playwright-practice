import { type Page, type Locator} from '@playwright/test';

export class CartPage {
  readonly names: Locator;
  readonly prices: Locator;

  constructor(readonly page: Page) {
    // TODO: gán names và prices
    const cartList = page.locator('[data-test="cart-list"]');
    this.names = cartList.locator('[data-test="inventory-item-name"]');
    this.prices = cartList.locator('[data-test="inventory-item-price"]');
    // data-test giống bên inventory
  }

  async checkout(){
    await this.page.locator('[data-test="checkout"]').click();
  }
}