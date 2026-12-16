import { test, expect } from '@playwright/test'

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'

test.describe('OrangeHRM login scenarios', () => {
    test.describe.configure({ mode: 'serial' })

    let context
    let page

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext()
        page = await context.newPage()
        await page.goto(loginUrl)
    })

    test.afterAll(async () => {
        await context.close()
    })

    test.describe('Valid credentials', () => {
        test('logs in, verifies the dashboard, and logs out', async () => {
            await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible()
            await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
            await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
            await page.getByRole('button', { name: 'Login', exact: true }).click()

            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
            await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible()

            await page.locator('.oxd-userdropdown-tab').click()
            const logoutOption = page.getByRole('menuitem', { name: 'Logout', exact: true })
            await expect(logoutOption).toBeVisible()
            await logoutOption.click()

            await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible()
            await expect(page).toHaveURL(loginUrl)
        })
    })

    test.describe('Invalid credentials', () => {
        const assertInvalidCredentials = async (username, password) => {
            await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible()
            await page.getByRole('textbox', { name: 'Username' }).fill(username)
            await page.getByRole('textbox', { name: 'Password' }).fill(password)
            await page.getByRole('button', { name: 'Login', exact: true }).click()

            const errorMessage = page.locator('.oxd-alert-content-text')
            await expect(errorMessage).toBeVisible()
            await expect(errorMessage).toHaveText('Invalid credentials')
        }

        test('displays the invalid credentials message', async () => {
            await assertInvalidCredentials('logesh', 'Loge@1234')
        })

        test('displays the invalid credentials message for the second account', async () => {
            await assertInvalidCredentials('qweqrew', '83jjkdewjiu9')
        })

        test('rejects random credentials set 1', async () => {
            await assertInvalidCredentials('random_user_01', 'WrongPass!A47')
        })

        test('rejects random credentials set 2', async () => {
            await assertInvalidCredentials('sample.login02', 'Invalid!Pass#82')
        })

        test('rejects random credentials set 3', async () => {
            await assertInvalidCredentials('test_account_03', 'NoAccess$731')
        })

        test('rejects random credentials set 4', async () => {
            await assertInvalidCredentials('unknown.user04', 'BadLogin%596')
        })
    })
})
