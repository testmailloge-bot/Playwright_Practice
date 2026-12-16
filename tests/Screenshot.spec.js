import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { test, expect } from '@playwright/test'

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
const dashboardUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
const screenshotsDirectory = path.join(process.cwd(), 'Screenshots')

test.describe('Valid login screenshot', () => {
    test.beforeAll(async () => {
        await mkdir(screenshotsDirectory, { recursive: true })
    })

    test('logs in and captures the current viewport', async ({ page }) => {
        await page.goto(loginUrl)

        await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible()
        await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
        await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
        await page.getByRole('button', { name: 'Login', exact: true }).click()

        await expect(page).toHaveURL(dashboardUrl)
        await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible()

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
        const screenshotPath = path.join(
            screenshotsDirectory,
            `valid-login-dashboard-viewport-${timestamp}.png`
        )
        await page.screenshot({ path: screenshotPath, fullPage: false })
        console.log(`Saved screenshot: ${screenshotPath}`)
    })
})
