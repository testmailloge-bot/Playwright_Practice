import { test, expect } from '@playwright/test'

test('Mouse Hover', async ({ page }) => {
    await page.goto('https://www.vivekafoundations.com/')
    await page.locator('#closeModal').click();
    await page.waitForTimeout(2000)
    const topNavigations = page.locator('//li[@class="menu-item-has-children"]')

    const aboutUsMenu = menu(topNavigations, page,'About Us')
    const academicsMenu = menu(topNavigations, page, 'Academics')
    const boardingHouseMenu = menu(topNavigations, page, 'Boarding House')
    const alumniMenu = menu(topNavigations, page, 'Alumni')
    const galleryMenu = menu(topNavigations, page, 'Gallery')

    await expect(aboutUsMenu).toHaveCount(1)
    await aboutUsMenu.hover()

    const subMenu_About_Viveka_Foundations = subMenu(aboutUsMenu, 'About Viveka Foundations')
    await expect(subMenu_About_Viveka_Foundations).toHaveCount(1)
    await subMenu_About_Viveka_Foundations.click()
    await expect(page.locator('//div[@class="internal-seg"]/h1')).toContainText('About Viveka Foundations')
    await page.waitForTimeout(4000)

    // await page.waitForTimeout(2000)
    // await expect(academicsMenu).toHaveCount(1)
    // await academicsMenu.hover()
    // await page.waitForTimeout(2000)
    // await expect(boardingHouseMenu).toHaveCount(1)
    // await boardingHouseMenu.hover()
    // await page.waitForTimeout(2000)
    // await expect(alumniMenu).toHaveCount(1)
    // await alumniMenu.hover()
    // await page.waitForTimeout(2000)
    // await expect(galleryMenu).toHaveCount(1)
    // await galleryMenu.hover()
    // await page.waitForTimeout(2000)
})

const menu = (topNavigations,page, menuName) => {
   return topNavigations.filter({
        has: page.getByRole('link', {
            name: menuName,
            exact: true
        })
    })
}

const subMenu = (mainMenu, subMenuName) => {
   return mainMenu.getByRole('link', {
        name: subMenuName,
        exact: true
    });
}