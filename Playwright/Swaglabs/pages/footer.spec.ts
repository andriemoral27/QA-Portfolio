import { test, expect } from '@playwright/test'
import { LoginPage } from './pages/login.page'
import { footerSection } from './pages/footer.page'

test.describe('Footer Page', () => {
    let footerSec: footerSection

    test.beforeEach('Login credentials', async ({ page }) => {
        const loginPage = new LoginPage(page)
        footerSec = new footerSection(page)

        await loginPage.goto()
        await loginPage.Log('standard_user', 'secret_sauce')
    })

    test('X page', async ({ page }) => {
        const popupPromise = page.waitForEvent('popup') // start before click
        await footerSec.gotoX()
        const popup = await popupPromise

        await expect(popup).toHaveURL(/x\.com|twitter\.com/) //
    })

    test('Facebook page', async ({ page }) => {
        const popupPromise = page.waitForEvent('popup')
        await footerSec.gotofacebook()
        const popup = await popupPromise

        await expect(popup).toHaveURL(/facebook\.com/) //
    })

    test('Linkedin page', async ({ page }) => {
        const popupPromise = page.waitForEvent('popup')
        await footerSec.gotolinkedin()
        const popup = await popupPromise

        await expect(popup).toHaveURL(/linkedin\.com/) //
    })
})