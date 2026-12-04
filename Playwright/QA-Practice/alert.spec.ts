import {test,expect} from '@playwright/test'

test('Alert box',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/alert/alert')

    page.on('dialog',async dialog =>{
        console.log(dialog.message())
        await dialog.accept()
    })

    await page.getByRole('link', {name: 'Click'}).click()

})

test.describe('Confirmation box',async ()=>{
    test.beforeEach('URL of the page', async({page})=>{
        await page.goto('https://www.qa-practice.com/elements/alert/confirm#')
    })
    test('Accept dialog',async ({page})=>{
        page.on('dialog',async dialog =>
            await dialog.accept()
        )
        await page.getByRole('link', {name: 'Click'}).click()
        await expect(page.locator('#result-text')).toHaveText('Ok')
    })
    test('Reject dialog', async ({page})=>{
        page.on('dialog',async dialog =>
            await dialog.dismiss()
        )
        await page.getByRole('link', {name: 'Click'}).click()
        await expect(page.locator('#result-text')).toHaveText('Cancel')
    })
})


test('Prompt box',async ({page})=>{
    await page.goto('https://www.qa-practice.com/elements/alert/prompt#')

    page.on('dialog',async dialog=>{
        console.log(dialog.message())
        await dialog.accept('Playwright test')

        await expect(page.locator('#result-text')).toHaveText('Playwright test')
    })
})