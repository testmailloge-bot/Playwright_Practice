import{test, expect} from '@playwright/test'
test('My first test', async({page})=>{
 await page.goto('https://www.google.com/?zx=1794978305585');
 await expect(page).toHaveTitle('Google')
})