import { test, expect } from '@playwright/test'

test('Double click copies Field1 text into Field2', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    const field1 = page.locator('#field1')
    await field1.scrollIntoViewIfNeeded()
    await field1.focus()
    await expect(field1).toBeVisible()
    await field1.fill('Logeshwaran')

    await page.waitForTimeout(2000)

    const copyTextButton = page.getByRole('button', { name: 'Copy Text', exact: true })
    await expect(copyTextButton).toBeVisible()
    await copyTextButton.dblclick()

    const field2 = page.locator('#field2')
    await expect(field2).toHaveValue('Logeshwaran')
})
