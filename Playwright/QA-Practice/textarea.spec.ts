import {test,expect} from '@playwright/test'

test('Text area',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/textarea/single')

    await page.getByRole('textbox', {name: 'Text area'}).fill('Hello World')
    await page.getByRole('button', {name: "Submit"}).click()

    await expect(page.locator('#result-text')).toHaveText('Hello World')
})

test('Multiple text area',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/textarea/textareas')

    const textArea = [
        ['#id_first_chapter','Hello Wold'],
        ['#id_second_chapter','Hello Universe'],
        ['#id_third_chapter', 'Hello Dogs']
    ]

    for(const [selector, value] of textArea){
        await page.locator(selector).fill(value)       
    }
    
    await page.getByRole('button', {name: 'Submit'}).click()
})