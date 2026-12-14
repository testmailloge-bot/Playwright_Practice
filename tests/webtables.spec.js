import { test, expect } from '@playwright/test'
test('Web Tables', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table = page.locator('#productTable')

    //Fetching column count and validation
    const columns = table.locator('thead tr th')
    console.log('Number of columns : ', await columns.count())
    expect(await columns.count()).toBe(4)

    //Fetching row count and validation
    const rows = table.locator('tbody tr')
    console.log('Number of rows : ', await rows.count())
    expect(await rows.count()).toBe(5)

    /*
    //Selecting particular row and check the checkbox 
    const matchedRow = await rows.filter({
        has: page.locator('td'),
        hasText: 'Smartwatch'
    })
    await matchedRow.locator('input').check()
    await page.waitForTimeout(3000)
    */

    //Selecting multiple rows and check their checkbox
    const products = ['Smartphone', 'Tablet', 'Wireless Earbuds']
    //Calling selectProduct() function 
    for (const product of products) {
        await selectProduct(rows, page, product)
    }

    //Calling checkedProduct() function 
    await checkedProduct(rows, page, products);

    await page.waitForTimeout(4000)
    /*
        //Fetching and Printing the data from the table
        for (let i = 0; i < await rows.count(); i++) {
            const row = rows.nth(i)
            const tds = row.locator('td')
            for (let j = 0; j < await tds.count() - 1; j++) {
                console.log(await tds.nth(j).innerText())
            }
            console.log('')
        }
    */
    //Handling pagination - Fetching and printing data from all the pages
    const pages = page.locator('.pagination li a')
    console.log('Number of pages : ', await pages.count())
    for (let p = 0; p < await pages.count(); p++) {
        if (p > 0) {
            await pages.nth(p).click()
        }
        for (let i = 0; i < await rows.count(); i++) {
            const row = rows.nth(i)
            const tds = row.locator('td')
            for (let j = 0; j < await tds.count() - 1; j++) {
                console.log(await tds.nth(j).innerText())
            }
            console.log('')
        }
        await page.waitForTimeout(2000)
    }

})

//Function to check the checkbox of filtered rows
const selectProduct = async (rows, page, product) => {
    const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: product
    })
    await matchedRow.locator('input').check()
}

//Funcion to expect the checkbox is checked for each row 
const checkedProduct = async (rows, page, products) => {
    for (const product of products) {

        const checkedRows = rows.filter({
            has: page.locator('td'),
            hasText: product
        })

        await expect(checkedRows).toHaveCount(1);
        const checked = checkedRows.locator('input')
        await expect(checked).toBeChecked()
    }
}


