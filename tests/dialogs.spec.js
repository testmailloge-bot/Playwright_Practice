import { test, expect } from '@playwright/test'

//Simple Alert

test('Validating Simple Dialog', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts')
    page.on('dialog', async dialog => {
        console.log(dialog.type())
        console.log(dialog.message())
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toBe('You clicked a button')
        await page.waitForTimeout(2000)
        dialog.accept()
    })
    await page.locator('#alertButton').click()
})

//Confirmation Alert

test('Validating Confirmation Dialog', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts')
    page.on('dialog', async dialog => {
        const dialogType = dialog.type()
        const dialogMessage = dialog.message()
        console.log(dialogType)
        console.log(dialogMessage)
        expect(dialogType).toBe('confirm')
        expect(dialogMessage).toBe('Do you confirm action?')
        await page.waitForTimeout(2000)
        dialog.accept()

    })
    await page.locator('#confirmButton').click()
    const confirmResult = page.locator('#confirmResult')
    await confirmResult.isEnabled();
    await expect(confirmResult).toHaveText('You selected Ok')
})

//Prompt Alert
test('Validating Prompt Dialog', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts')
    page.on('dialog', async dialog => {
        const dialogType = dialog.type()
        const dialogMessage = dialog.message()
        console.log(dialogType)
        console.log(dialogMessage)
        expect(dialogType).toBe('prompt')
        expect(dialogMessage).toBe('Please enter your name')
        expect(dialog.defaultValue()).toBe('')
        await page.waitForTimeout(2000)
        dialog.accept('Logesh')

    })
    await page.locator('#promtButton').click()
    const promptResult = page.locator('#promptResult')
    await promptResult.isEnabled();
    await expect(promptResult).toHaveText('You entered Logesh')
})
