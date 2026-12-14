import { test, expect } from '@playwright/test'
test('Date Picker', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    /*
    //Method 1 : Directly fill the date in date field
    await page.fill('#datepicker', '08/04/1999')
    await page.waitForTimeout(5000)
*/

    //Method 2 : Select the date using date picker
    const date = '4'
    const month = 'August'
    const year = '2028'

    await page.locator('#datepicker').click();

    while (true) {
        const currentMonth = await page.locator('.ui-datepicker-month').textContent()
        const currentYear = await page.locator('.ui-datepicker-year').textContent()
        if (currentMonth == month && currentYear == year) {
            break
        }
        await page.locator('[title="Next"]').click()
    }
       
    // const dates = await page.$$('.ui-state-default')
    // for (const dt of dates) {
    //     if (await dt.textContent() == date) {
    //         await dt.click()
    //         break
    //     }
    // }

    const currentDate = await page.locator(`//a[@class="ui-state-default"][text()='${date}']`)
    await currentDate.click()
    await page.waitForTimeout(5000)
})