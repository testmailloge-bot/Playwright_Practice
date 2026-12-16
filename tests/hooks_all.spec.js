import { test, expect } from '@playwright/test'

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'

test.describe('OrangeHRM workflows with beforeAll and afterAll', () => {
    test.describe.configure({ mode: 'serial' })

    let context
    let page

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext()
        page = await context.newPage()

        await page.goto(loginUrl)
        await expect(page.getByRole('heading', { name: 'Login', exact: true }))
            .toBeVisible({ timeout: 15000 })
        await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
        await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
        await page.getByRole('button', { name: 'Login', exact: true }).click()

        await expect(page.getByRole('heading', { name: 'Dashboard', exact: true }))
            .toBeVisible({ timeout: 15000 })
    })

    test.afterAll(async () => {
        try {
            const userMenu = page.locator('.oxd-userdropdown-tab')
            if (await userMenu.isVisible()) {
                await userMenu.click()

                const logoutOption = page.getByRole('menuitem', { name: 'Logout', exact: true })
                await expect(logoutOption).toBeVisible()
                await logoutOption.click()
                await expect(page.getByRole('heading', { name: 'Login', exact: true }))
                    .toBeVisible({ timeout: 15000 })
            } else {
                await expect(page.getByRole('heading', { name: 'Login', exact: true }))
                    .toBeVisible({ timeout: 15000 })
            }
        } finally {
            await context.close()
        }
    })

    test('Dashboard landing page verification', async () => {
        const expectedSections = [
            'Time at Work',
            'My Actions',
            'Quick Launch',
            'Buzz Latest Posts',
            'Employees on Leave Today',
            'Employee Distribution by Sub Unit',
            'Employee Distribution by Location'
        ]

        const sectionHeadings = page.locator('.orangehrm-dashboard-widget-name p')
        await expect(sectionHeadings).toHaveCount(expectedSections.length)

        const actualSections = (await sectionHeadings.allTextContents()).map(section => section.trim())
        //console.log('Dashboard sections:', actualSections)
        expect(actualSections).toEqual(expectedSections)
    })

    test('PIM employee search returns no matching records', async () => {
        const pimLink = page.getByRole('link', { name: 'PIM', exact: true })
        await expect(pimLink).toBeVisible()
        await pimLink.click()

        await expect(page.getByRole('heading', { name: 'PIM', exact: true })).toBeVisible()
        await expect(page.getByRole('heading', { name: 'Employee Information', exact: true })).toBeVisible()

        const filterForm = page.locator('.oxd-table-filter-area .oxd-form')
        if (!(await filterForm.isVisible())) {
            await page.locator('.oxd-table-filter-header button').click()
        }
        await expect(filterForm).toBeVisible()

        const fieldGroup = label => filterForm.locator('.oxd-input-group').filter({ hasText: label })
        const selectOption = async (label, option) => {
            await fieldGroup(label).locator('.oxd-select-text').click()
            await page.getByRole('option', { name: option, exact: true }).click()
        }

        await fieldGroup('Employee Name').locator('input').fill('Logesh')
        await fieldGroup('Employee Id').locator('input').fill('1122334455')
        await selectOption('Employment Status', 'Full-Time Permanent')
        await selectOption('Include', 'Current and Past Employees')

        const supervisorField = fieldGroup('Supervisor Name').locator('input')
        await supervisorField.fill('Amelia')
        const supervisorOption = page.getByRole('option', { name: 'Amelia Brown', exact: true })
        await expect(supervisorOption).toBeVisible()
        await supervisorOption.click()

        await selectOption('Job Title', 'Software Engineer')
        await selectOption('Sub Unit', 'Quality Assurance')
        await page.getByRole('button', { name: 'Search', exact: true }).click()

        const infoToast = page.locator('.oxd-toast--info')
        await expect(infoToast).toBeVisible()
        await expect(infoToast).toContainText('Info')
        await expect(infoToast).toContainText('No Records Found')
    })
})
