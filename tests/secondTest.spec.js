import {test, expect} from '@playwright/test'
test ('Verify Login', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');
    await page.locator('[name=username]').fill('Admin');
    const password = page.locator('[name=password]')
    await password.fill('admin123');
    await page.locator('.orangehrm-login-button').click;
    await expect(page).toHaveTitle('OrangeHRM');

})