import { test, expect } from '@playwright/test';

test('Assertions', async ({ page }) => {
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
    await page.getByText('PIM').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
    const columnHeaderCheckBox = page.locator('.oxd-icon.bi-check').first();
    await expect(columnHeaderCheckBox).not.toBeChecked();
    await columnHeaderCheckBox.check();
    await expect(columnHeaderCheckBox).toBeChecked();
    await expect(page.getByRole('button', { name: 'Add' })).toBeEnabled();

});