import {type Page, type Locator} from '@playwright/test'

export class LoginPage{
    readonly page: Page
    readonly userName: Locator
    readonly passWord: Locator
    readonly LoginButton: Locator

    constructor(page: Page){
        this.page = page
        this.userName = page.locator('#user-name')
        this.passWord = page.locator('#password')
        this.LoginButton = page.locator('#login-button')
    }

    async goto(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async Log(userName: string, passWord: string){
        await this.userName.fill(userName)
        await this.passWord.fill(passWord)
        await this.LoginButton.click()
    }
}
