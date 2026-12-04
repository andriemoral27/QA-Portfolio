import {test, expect} from '@playwright/test'

test('Select language',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/select/single_select')
    
    const chooseLanguage = page.locator('#id_choose_language')

    await chooseLanguage.selectOption('Python')
    await page.getByRole('button', {name: 'Submit'}).click()
    await expect(page.locator('#result-text')).toHaveText('Python')

    await page.waitForTimeout(3000)
})

test('Multiple select',async ({page}) =>{
    await page.goto('https://www.qa-practice.com/elements/select/mult_select')

    const choices = [
        ['#id_choose_the_place_you_want_to_go', 'Sea'],
        ['#id_choose_how_you_want_to_get_there', 'Car'],
        ['#id_choose_when_you_want_to_go', 'Tomorrow']
    ] 

    for(const [selector, option] of choices){
        await page.locator(selector).selectOption(option)
    } 
    await page.getByRole('button', {name: 'Submit'}).click()
    
    await page.waitForTimeout(3000)

    await expect(page.locator('#result-text')).toHaveText('to go by car to the sea tomorrow')
})