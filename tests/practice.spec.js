import { test, expect } from '@playwright/test'

test('Checkbox Validation', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    const hobby1 = page.locator('#hobbies-checkbox-1');
    await expect(hobby1).toBeEnabled();
    await hobby1.check();
    await page.waitForTimeout(2000);
    expect(await hobby1.isChecked()).toBeTruthy();
    await hobby1.uncheck();
    await page.waitForTimeout(2000);
    const checkboxes = await page.locator('//div[@class="form-check form-check-inline"]//input[@type="checkbox"]').all();
    for (const checkbox of checkboxes) {
        if (!await checkbox.isChecked()) {
            await checkbox.check();
        }
        else {
            console.log(`Field is already checked`)
        }
    }
    await page.waitForTimeout(2000);
    await expect(checkboxes).isChecked;
    for (const checkbox of checkboxes) {
        await checkbox.uncheck();
    }
    await page.waitForTimeout(2000);

    const index = [0, 2];
    for (const i of index) {
        await checkboxes[i].check();
    }
    await page.waitForTimeout(2000);
})



test('Validating Radio Buttons', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    const genderMale = page.locator('#gender-radio-1');
    await expect(genderMale).toBeVisible();
    await expect(genderMale).toBeEnabled();
    await genderMale.check();
    await expect(genderMale).toBeChecked();
    await page.waitForTimeout(2000);

})


