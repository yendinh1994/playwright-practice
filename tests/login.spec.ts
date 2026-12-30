import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {invalidLogins} from '../data/LoginData';

//01 describe để gom all TC login lại thành 1 cụm
test.describe('Login',()=>{
  let loginPage: LoginPage;
  
  //02 beforeEach để đảm bảo start action này trước mỗi TC
  test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  //03 TC success để riêng
  test('TC01: login success',async({page})=>{
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  //04 list TC invalid dùng vòng lặp để gom lại
  for (const data of invalidLogins) {
    test(`${data.id}:${data.title}`, async()=>{
      await loginPage.login(data.user,data.pass);
      await expect(loginPage.error).toContainText(data.error);
    });
  }

  //05 TC06 đi riêng
  test('TC06: chưa login nên ko vào được inventory',async({page})=>{
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.error).toContainText('when you are logged in');
  });
});