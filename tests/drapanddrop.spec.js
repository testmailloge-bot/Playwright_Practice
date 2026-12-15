import { test, expect } from '@playwright/test'

test('Drag source into target and verify its dropped state', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    const source = page.locator('#draggable')
    const target = page.locator('#droppable')

    // The drag-and-drop widget is lower on the page, so bring the source into view.
    await source.scrollIntoViewIfNeeded()
    await expect(source).toContainText('Drag me to my target')
    await expect(target).toContainText('Drop here')

    await source.dragTo(target)

    // The drop handler updates the target text and applies its highlight class.
    await expect(target).toContainText('Dropped!')
    await expect(target).toHaveClass(/ui-state-highlight/)

    const targetColor = await target.evaluate(element => getComputedStyle(element).backgroundColor)
    console.log('Target background color after drop:', targetColor)
    // Confirm the computed color matches the target's dropped-state highlight.
    expect(targetColor).toBe('rgb(255, 250, 144)')
})
