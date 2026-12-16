import { test, expect } from '@playwright/test';

test.beforeEach('Login', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
})


test.afterEach('Logout', async ({ page }) => {
    await page.locator('.oxd-userdropdown-tab').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

})


test('Validation 1', async ({ page }) => {
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(page).toHaveTitle('OrangeHRM');
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
})


test('Validation 2', async ({ page }) => {
    await page.getByText('PIM').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
    const columnHeaderCheckBox = page.locator('.oxd-icon.bi-check').first();
    await expect(columnHeaderCheckBox).not.toBeChecked();
    await columnHeaderCheckBox.check();
    await expect(columnHeaderCheckBox).toBeChecked();
    await expect(page.getByRole('button', { name: 'Add' })).toBeEnabled();
})
