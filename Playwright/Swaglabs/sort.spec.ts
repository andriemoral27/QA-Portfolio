import { test, expect } from '@playwright/test'
import { LoginPage } from './pages/login.page'
import { SortPage } from './pages/sort.page'

test.describe('Inventory Sort', () => {
    let sortPage: SortPage

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        sortPage = new SortPage(page)

        await loginPage.goto()
        await loginPage.Log('standard_user', 'secret_sauce')
    })

    test('Sort by Name (A to Z)', async () => {
        await sortPage.sortBy('az')
        const names = await sortPage.getItemNames()
        expect(names).toEqual([...names].sort())
    })

    test('Sort by Name (Z to A)', async () => {
        await sortPage.sortBy('za')
        const names = await sortPage.getItemNames()
        expect(names).toEqual([...names].sort().reverse())
    })

    test('Sort by Price (low to high)', async () => {
        await sortPage.sortBy('lohi')
        const prices = await sortPage.getItemPrices()
        expect(prices).toEqual([...prices].sort((a, b) => a - b))
    })

    test('Sort by Price (high to low)', async () => {
        await sortPage.sortBy('hilo')
        const prices = await sortPage.getItemPrices()
        expect(prices).toEqual([...prices].sort((a, b) => b - a))
    })
})