import {test,expect} from '../fixtures/pages';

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
