import {test,expect} from '@playwright/test'

test('Test input',async ({page}) =>{
    await page.goto('https://www.qa-practice.com/elements/input/simple')

    const textInput = page.getByRole('textbox', {name: 'Text string'})
    await textInput.fill('Hello')
    await textInput.press('Enter')

    await expect(page.locator('#result-text')).toHaveText('Hello')
})

test('Email field',async ({page}) =>{
    await page.goto('https://www.qa-practice.com/elements/input/email')  

    const emailField = page.getByRole('textbox', {name: 'Email'})
    await emailField.fill('johndoe23@gmail.com')
    await emailField.press('Enter')

    await expect(page.locator('#result-text')).toHaveText('johndoe23@gmail.com')
})

test('Password field',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/input/passwd')
    
    const passwordField = page.getByRole('textbox', {name: 'Password'})
    await passwordField.fill('Arisa_nyan66@')
    await passwordField.press('Enter')

    await expect(page.locator('#result-text')).toHaveText('Arisa_nyan66@')
})