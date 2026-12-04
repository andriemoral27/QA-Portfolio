import {test,expect} from '@playwright/test'

test('Simple button',async ({page}) => {
    await page.goto('https://www.qa-practice.com/elements/button/simple')
    await page.getByRole('button', {name: 'Click'}).click()
    
    await expect(page.locator('#result-text')).toHaveText('Submitted')
})

test('Link that looks like a button',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/button/like_a_button')
    await page.getByRole('link', {name: 'Click'}).click()

    await expect(page.locator('#result-text')).toHaveText('Submitted')
})

test('Disable and Enambled button',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/button/disabled')

    await page.locator('#id_select_state').selectOption('Enabled')
    await page.getByRole('button', {name: 'Submit'}).click()

    await expect(page.locator('#result-text')).toHaveText('Submitted')
})