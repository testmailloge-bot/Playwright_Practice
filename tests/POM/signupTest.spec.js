import { test, expect } from '@playwright/test'
import { Signup } from './signup.js'

test('Signup Validation with new user', async ({ page }) => {
    const signup_page = new Signup(page)
    await signup_page.goto()
    await signup_page.signup('magizhan123', 'MAGIzhan')

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('alert')
        const message = dialog.message()
        await page.waitForTimeout(2000)
        expect(message).toBe('Sign up successful.')
        dialog.accept()
    })
    await signup_page.clickSignUpButton()
})

test('Signup Validation with existing user', async ({ page }) => {
    const signup_page = new Signup(page)
    await signup_page.goto()
    await signup_page.signup('logesh', 'logeshwi')

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('alert')
        const message = dialog.message()
        await page.waitForTimeout(2000)
        expect(message).toBe('This user already exist.')
        dialog.accept()
    })
    await signup_page.clickSignUpButton()
})