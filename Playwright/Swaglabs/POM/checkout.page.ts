import {type Page, type Locator} from '@playwright/test'

export class CheckoutPage{
    readonly page: Page
    readonly cartIcon: Locator
    readonly checkoutButton: Locator
    readonly firstName: Locator
    readonly lastName: Locator
    readonly zipCode: Locator
    readonly continueButton: Locator
    readonly finishButton: Locator

    constructor(page: Page){
        this.page = page
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]')
        this.checkoutButton = page.locator('#checkout')
        this.firstName = page.getByPlaceholder('First Name')
        this.lastName = page.getByPlaceholder('Last Name')
        this.zipCode = page.getByPlaceholder('Zip/Postal Code')
        this.continueButton = page.getByRole('button', {name: 'Continue'})
        this.finishButton = page.getByRole('button', {name: 'Finish'})
    }
    // divides the functions to three because of three page process
    async openCartAndCheckout(){
        await this.cartIcon.click()
        await this.checkoutButton.click()
    }
    async fillShippingInfo(firstName: string, lastName: string, zipCode: string){
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
        await this.zipCode.fill(zipCode)
        await this.continueButton.click()
    }
    async completeOrder(){
        await this.finishButton.click()
    }
}