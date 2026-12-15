import { test, expect } from '@playwright/test'

test('navigate to the Python Applications page from About menu', async ({ page }) => {
    await page.goto('https://www.python.org/')

    const mainNavigation = page.getByRole('menubar', { name: 'Main Navigation' })
    const aboutMenu = mainNavigation.locator('#about')
    const aboutLink = aboutMenu.getByRole('link', { name: 'About', exact: true })
    await expect(aboutLink).toBeVisible()
    await aboutMenu.hover()

    const applicationsLink = aboutMenu.getByRole('link', {
        name: 'Applications',
        exact: true,
        includeHidden: true
    })
    await expect(applicationsLink).toBeVisible()
    await applicationsLink.click()

    await expect(page).toHaveURL(/\/about\/apps\/?$/)
    await expect(page.getByRole('heading', { name: 'Applications for Python', level: 1 })).toBeVisible()
})
