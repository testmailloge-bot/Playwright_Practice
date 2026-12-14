import { test, expect } from '@playwright/test';

test('Single file upload', async ({ page }) => {
    await page.goto('https://autopractice.in/upload')
    const file1 = 'tests/file_data/Logesh QA Resume.pdf'
    await page.waitForTimeout(2000)
    await page.locator('#singleFile').setInputFiles(file1)
    await page.waitForTimeout(2000)
    await expect(page.locator('//div[@id="singleInfo"]/div[@class="kv"]')).toHaveCount(3)
    const fileInfo = await page.locator('.kv span').allTextContents();
    const name = fileInfo[0];
    const fileName = fileInfo[1]
    const size = fileInfo[2]
    const fileSize = fileInfo[3]
    const type = fileInfo[4]
    const file_type = fileInfo[5]
    await expect(file_type).toBe('application/pdf')
})

test('Multiple file upload', async ({ page }) => {
    await page.goto('https://autopractice.in/upload')
    const file1 = 'tests/file_data/Logesh QA Resume.pdf'
    const file2 = 'tests/file_data/Logeshwaran_QA_Engineer_Resume.pdf'
    await page.waitForTimeout(2000)
    await page.locator('#multiFile').setInputFiles([file1, file2])
    await page.waitForTimeout(3000)
    const uploadedFiles = page.locator('#multiList li.kv');
    await expect(uploadedFiles).toHaveCount(2);
    await expect(uploadedFiles.nth(0)).toBeVisible();
    await expect(uploadedFiles.nth(1)).toBeVisible();
    await expect(uploadedFiles.nth(0)).toContainText('Logesh QA Resume.pdf');
    await expect(uploadedFiles.nth(1)).toContainText('Logeshwaran_QA_Engineer_Resume.pdf');
})