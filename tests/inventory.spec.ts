import {test,expect} from '../fixtures/pages';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('TC07: add 1', async({inventoryPage})=>{
    // Act
    await inventoryPage.addToCart('Sauce Labs Backpack');

    // Assert
    await expect(inventoryPage.badge).toHaveText('1');
});

test('TC08: add 2, remove 1', async ({ inventoryPage }) => {
  // 1. thêm 'Sauce Labs Backpack'
  await inventoryPage.addToCart('Sauce Labs Backpack');
  // 2. thêm 'Sauce Labs Bike Light'
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  // 3. xóa 1 trong 2
  await inventoryPage.removeFromCart('Sauce Labs Bike Light');
  // 4. kiểm tra badge
  await expect(inventoryPage.badge).toHaveText('1');
});

test('TC09: cart shows correct name and price', async ({ page, inventoryPage }) => {
  const name = 'Sauce Labs Backpack';
  // 1. lấy giá bằng getPrice(name)
  const price = await inventoryPage.getPrice(name);
  // 2. addToCart, rồi openCart
  await inventoryPage.addToCart(name);
  
  await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart/);
  // 3. tạo new CartPage(page)
  const cartPage = new CartPage(page)
  // 4. expect names và prices bằng toHaveText
  await expect(cartPage.names).toHaveText(name);
  await expect(cartPage.prices).toHaveText(price);
});

test('TC10: checkout successfully', async ({ page, inventoryPage }) => {
  // 1. thêm 1 sản phẩm, mở giỏ
  const name = 'Sauce Labs Backpack';
  await inventoryPage.addToCart(name);
  await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart/);
  // 2. cartPage.checkout()
  const cartPage = new CartPage(page);
  await cartPage.checkout();
  await expect(page).toHaveURL(/checkout-step-one/);
  // 3. checkoutPage.fillInfo(...), rồi finish()
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillInfo('Yen','Dinh','700000');
  await expect(page).toHaveURL(/checkout-step-two/);
  await checkoutPage.finish();
  await expect(page).toHaveURL(/checkout-complete/);
  // 4. expect completeHeader có text 'Thank you for your order!'
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');  
});

