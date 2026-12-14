import { test, expect } from '@playwright/test'

/*
test('Dropdown interaction', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const userNameField = page.getByPlaceholder('Username');
    await userNameField.fill('Admin');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('admin123');
    await expect(userNameField).toHaveValue('Admin');
    await expect(passwordField).toHaveValue('admin123');
    await page.locator('.orangehrm-login-button').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(page).toHaveTitle('OrangeHRM');
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
    await page.waitForTimeout(2000);
    await page.getByText('Directory').click();
    await page.waitForTimeout(2000);
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Directory');
    const firstDropDown = page.locator('.oxd-select-text-input').first();
    await firstDropDown.click();
    await page.waitForTimeout(2000);
    const options = page.locator('.oxd-select-option');
    await expect(options.first()).toBeVisible();
    console.log(await options.allTextContents());
    console.log(await options.count());
    await expect(options).toHaveCount(26);
    await page.getByText('QA Engineer', { exact: true }).click();
    await page.waitForTimeout(2000);
    await expect(firstDropDown).toHaveText('QA Engineer');

})
    */

//Searchable dropdown
/*
test('Searchable Dropdown', async ({ page }) => {
    await page.goto('https://semantic-ui.com/modules/dropdown.html');
    const dropdown = page.locator('.ui.fluid.search.selection.dropdown').first();
    const searchDropdown = dropdown.locator('//input[@class="search"]');
    await searchDropdown.click();
    await page.waitForTimeout(1000);
    await searchDropdown.fill('India');
    const selectOption = page.locator(
    "xpath=//div[contains(@class,'menu') and contains(@class,'visible')]//div[contains(@class,'item') and normalize-space(.)='India']"
);

await expect(selectOption).toBeVisible();

await selectOption.click();


    await page.waitForTimeout(2000);
})
*/

/*
test('Dropdown Validation', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const dropdown = page.locator('#animals');
    await dropdown.selectOption('Elephant');
    await page.waitForTimeout(3000);
    const dropdownOptions = (await page.locator('//select[@id="animals"]/option').allTextContents()).map(text => text.trim());
    console.log(dropdownOptions);
    expect((dropdownOptions.includes('Lion'))).toBeTruthy();
    await expect(dropdown).toHaveValue('elephant');
})
*/

/*
//Multi-select custom dropdowns

test('Multiple select from dropdown', async({page})=>{
await page.goto('https://vinothqaacademy.com/drop-down/')
const dropdown = page.locator('//select[@class="select2-hidden-accessible"]').last();
await expect(dropdown).toBeAttached();
await dropdown.selectOption([{label :"Java"}, {label :"Python"}, {label :"Javascript"} ])
await page.waitForTimeout(3000);
})
*/

/*
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/drop-down/');
// Open the custom dropdown
await page.locator('.select2-selection--multiple').click();

// Select 'Java'
await page.locator('.select2-results__option', { hasText: 'Java' }).click();

// Open the dropdown again for the next selection
await page.locator('.select2-selection--multiple').click();

// Select 'Python'
await page.locator('.select2-results__option', { hasText: 'Python' }).click();

// Open the dropdown again for the next selection
await page.locator('.select2-selection--multiple').click();

// Select 'Javascript'
await page.locator('.select2-results__option', { hasText: 'Javascript' }).click();
});

*/

/*
test('Multi Select dropdown', async({page})=>{
await page.goto('https://demoqa.com/select-menu')
await page.locator('#cars').selectOption(['Volvo', 'Opel', 'Audi'])
await page.waitForTimeout(4000)
const options = await page.locator('#cars option').allTextContents();
console.log(options)
})

*/


/*
test('Custom Dropdown', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');
    const dropdown = page.locator('div:nth-child(8) > .col-md-6 > .css-b62m3t-container');
    const listbox = page.locator('#react-select-4-listbox');
    await dropdown.click();
    //   await page.locator('#react-select-4-option-0').click();
    await listbox.getByRole('option', { name: 'Green' }).click();
    //   await page.locator('#react-select-4-option-1').click();
    await listbox.getByRole('option', { name: 'Blue' }).click();
    //   await page.locator('#react-select-4-option-3').click();
    await listbox.getByRole('option', { name: 'Red' }).click();
    await page.waitForTimeout(4000)
})
*/

/*
test('Bootstrap Dropdown', async ({ page }) => {
    await page.goto('https://www.automationtestinginsider.com/2019/12/bootstrap-dropdown-example_12.html#google_vignette')
    const dropdown = page.locator('#bootstrapmenu')
    await dropdown.click()
    await page.waitForTimeout(2000)
    const dropdownMenu = page.locator('.dropdown-menu')
    await expect(dropdownMenu).toBeVisible()
    const menuItems = dropdownMenu.locator('a')
    console.log(await menuItems.count())
    console.log(await menuItems.allInnerTexts())
    await dropdownMenu.getByText('CONTACT US', { exact: true }).click();
    await page.waitForTimeout(2000)

})

*/

test('Auto suggestion dropdown', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-bootstrap-dropdown')
    const dropdown = page.locator('//input[@placeholder="Search for Products"]')
    await dropdown.fill('smart')
    //await page.waitForTimeout(3000)
    const dropdownMenuLocator = '//ul[@class="as-results"]/li[@class="as-item"]'
    await page.waitForSelector(dropdownMenuLocator)
    const dropdownMenu = page.locator(dropdownMenuLocator)
    console.log(await dropdownMenu.count())
    await expect(dropdownMenu).toHaveCount(8)
    //console.log(await dropdownMenu.allTextContents())
    const dropdownMenuLables = await dropdownMenu.allTextContents()
    console.log(dropdownMenuLables)
    await expect(dropdownMenuLables.includes('Smart Speaker')).toBeTruthy();
    await dropdownMenu.getByText('Smart Speaker',{exact:true}).click()
    await page.waitForTimeout(3000)
    await expect(dropdown).toHaveValue('Smart Speaker')


})