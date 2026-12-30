//01 import data type
import {Page,Locator} from '@playwright/test';

//02 declare attribute
export class LoginPage{
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly error: Locator;

    //03 set value for the attribute
    constructor(page: Page){
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button',{name:'Login'});
        this.error = page.locator('[data-test="error"]')
    }
    //04 method
    async goto(){
        await this.page.goto('https://www.saucedemo.com');
    }
    async login(user:string, pass:string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    } 
}