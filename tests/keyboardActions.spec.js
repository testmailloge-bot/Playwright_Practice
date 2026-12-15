import { test, expect } from '@playwright/test'

test('Copy and paste text using keyboard actions', async ({ page }) => {
    await page.goto('https://gotranscript.com/text-compare')

    const text = 'This text comparison tool helps you to compare text between two text documents. It marks down text differences and returns a percentage of text similarity. A 100% percent means that the text is identical. To check text differences, enter the text and click the Compare button.'
    const firstTextField = page.getByPlaceholder('Paste one version of the text here.')
    const secondTextField = page.getByPlaceholder('Paste another version of the text here.')

    await expect(firstTextField).toBeVisible()
    await firstTextField.click()
    await page.keyboard.type(text)
    await expect(firstTextField).toHaveValue(text)
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')

    await expect(secondTextField).toBeFocused()
    await page.keyboard.press('Control+V')
    await expect(secondTextField).toHaveValue(text)
})
