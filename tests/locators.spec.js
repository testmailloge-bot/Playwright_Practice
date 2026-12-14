import{test,expect} from '@playwright/test'

// //Locating the elements using CSS locators
// test('Check Login (with CSS locators)', async({page})=>{
// await page.goto('https://www.demoblaze.com/index.html');
// await page.locator('#login2').click();
// await page.locator('#loginusername').fill('logeshwi');
// await page.locator('#loginpassword').fill('LoGe@6060');
// await page.locator('[onclick="logIn()"]').click();
// const userLoggedin = page.locator('#nameofuser');
// await expect(userLoggedin).toBeVisible();
// })

// //Locating the element using Xpath
// test('Check Login (with Xpath)', async({page})=>{
// await page.goto('https://www.demoblaze.com/index.html');
// await page.locator('a[class="nav-link"][id="login2"]').click();
// await page.locator('//input[contains(@id,"loginusername")]').fill('logeshwi');
// await page.locator('//input[contains(@id,"loginpassword")]').fill('LoGe@6060');
// await page.locator('//button[text()="Log in"]').click();
// const userLoggedin = page.locator('//a[starts-with(@id,"name")]');
// await expect(userLoggedin).toBeVisible();
// })


//Locating the element with in-built locators

test('Locating the element with in-built locators', async({page})=>{
await page.goto('https://automationtestingportal.com/index.html');
await page.getByPlaceholder('Enter username').fill('administrator');
await page.getByPlaceholder('Enter password').fill('Admin@123');
await page.getByRole('button', {type: 'submit'}).click();
await expect(page.locator('#dashboardTitle')).toBeVisible();
})