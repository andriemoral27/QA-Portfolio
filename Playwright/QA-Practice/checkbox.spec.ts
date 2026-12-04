import {test, expect} from '@playwright/test'

test('Single checkbox',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/checkbox/single_checkbox')

    await page.getByRole('checkbox', {name: 'select me or not'}).check()
    await page.getByRole('button', {name: 'Submit'}).click()

    await expect(page.locator('#result-text')).toHaveText('select me or not')

    await page.waitForTimeout(2000)
})

test('Multiple checboxes',async ({page}) =>{
    await page.goto('https://www.qa-practice.com/elements/checkbox/mult_checkbox')
    
    const options = [
        'one',
        'two',
        'three'
    ]

    for(const value of options){
        await page.getByRole('checkbox', {name: value}).check()
    }

    await page.getByRole('button', {name: 'Submit'}).click()

    await page.waitForTimeout(2000)
})