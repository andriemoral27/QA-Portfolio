import {test, expect} from '@playwright/test'

test('New tab',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/new_tab/link')

    await page.getByRole('link', {name: 'New page will be opened on a new tab'}).click()
})