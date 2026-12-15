import { test, expect } from '@playwright/test'

test('Mouse Right Click', async ({ page }) => {
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html')

    const trigger = page.getByText('right click me', { exact: true })
    await expect(trigger).toBeVisible()
    await trigger.click({ button: 'right' })
    await page.waitForTimeout(3000)

    const contextMenu = page.locator('.context-menu-list')
    await expect(contextMenu).toBeVisible()

    const options = (await contextMenu.locator('.context-menu-item').allTextContents())
        .map(option => option.trim())
        .filter(Boolean)
    console.log('Context menu options:', options)
    expect(options).toEqual(['Edit', 'Cut', 'Copy', 'Paste', 'Delete', 'Quit'])
    expect(options).toContain('Copy')

    const copyOption = contextMenu.getByText('Copy', { exact: true })
    await expect(copyOption).toBeVisible()

    const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
        await new Promise(resolve => setTimeout(resolve, 3000))
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toBe('clicked: copy')
        await dialog.accept()
    })

    await Promise.all([copyOption.click(), dialogPromise])
})
