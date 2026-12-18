import { test, expect } from '@playwright/test'
import { LoginPage } from './pages/login.page'
import { menuPage } from './pages/menu.page'
import { AddToCartPage } from './pages/addcart.page'

test.describe('Menu Options', () => {
    let menupage: menuPage
    let addCart: AddToCartPage

    test.beforeEach('Login', async ({ page }) => {
        const loginPage = new LoginPage(page)
        addCart = new AddToCartPage(page)
        menupage = new menuPage(page)

        await loginPage.goto()
        await loginPage.Log('standard_user', 'secret_sauce')
    })

    test('All items page', async ({ page }) => {
        await menupage.openMenu()
        await menupage.allitems()
        await expect(page).toHaveURL(/inventory/)
    })
    test('Dynamic Catalog', async ({ page }) => {
        await menupage.openMenu()
        await menupage.dynamicOpen()
        await expect(page).toHaveURL(/inventory/)
    })
    test('Dynamic Catalog - Lazy Load', async ({ page }) => {
        await menupage.openMenu()
        await menupage.dynamicOpen()
        await menupage.lazyloadOpen()
        await expect(page).toHaveURL(/dynamic-catalog-lazy-load/)
    })
    test('Dynamic Catalog - Spinner', async ({ page }) => {
        await menupage.openMenu()
        await menupage.dynamicOpen()
        await menupage.spinnerOpen()
        await expect(page).toHaveURL(/dynamic-catalog-spinner/)
    })
    test('Dynamic Catalog - Slider', async ({ page }) => {
        await menupage.openMenu()
        await menupage.dynamicOpen()
        await menupage.sliderOpen()
        await expect(page).toHaveURL(/dynamic-catalog-slider/)
    })

    test('About Page', async ({ page }) => {
        await menupage.openMenu()
        await menupage.aboutOption()
        await expect(page).toHaveURL(/saucelabs/)
    })

    test('Logout Option', async ({ page }) => {
        await menupage.openMenu()
        await menupage.logoutOption()
        await expect(page).toHaveURL(/saucedemo/)
    })

    test('Reset App State', async ({ page }) => {
        await addCart.addItem('Sauce Labs Backpack')
        await expect(addCart.cartBadge).toHaveText('1')

        await menupage.openMenu()
        await menupage.resetappstateOption()
        await expect(page).toHaveURL(/inventory/)
        await expect(addCart.cartBadge).toBeHidden()
    })
})
