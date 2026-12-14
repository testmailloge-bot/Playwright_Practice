import { test, expect } from '@playwright/test'

test('Handling Frames', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const allFrames = await page.frames()
    console.log(allFrames.length)
    const frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' })
    await frame1.locator('[name="mytext1"]').fill('Hello Logesh')
    await page.waitForTimeout(5000)
})

test('Handling Frames with frameLocator', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame1 = page.frameLocator('frame[src="frame_1.html"]')
    await frame1.locator('[name="mytext1"]').fill('Hello Logesh')
    await page.waitForTimeout(5000)
})

test('Handling Child Frames (iframe)', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });
    const childFrames = await frame3.childFrames()
    console.log(childFrames.length)
    await childFrames[0].locator('//*[@id="i21"]/div[2]').check()
    await page.waitForTimeout(5000)
})
