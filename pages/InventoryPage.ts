import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly badge: Locator;
  readonly cartLink: Locator;

  constructor(readonly page: Page) {
    this.badge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  item(name: string) {
    return this.page.locator('[data-test="inventory-item"]')
      .filter({
        has:this.page.locator('[data-test="inventory-item-name"]').getByText(name,{exact:true})
      });
  }

  async addToCart(name: string) {
    await this.item(name)
        .getByRole('button',{name: 'Add to cart'})
        .click();
  }

  async removeFromCart(name: string) {
    await this.item(name)
        .getByRole('button',{name: 'Remove'})
        .click();
  }

  async openCart(){
    await this.cartLink.click();
  }

  async getPrice(name: string){
    return await this.item(name)
      .locator('[data-test="inventory-item-price"]')
      .innerText();
  }
}