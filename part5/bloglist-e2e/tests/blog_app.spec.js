
const { test, expect, beforeEach, describe } = require('@playwright/test')

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await request.delete('http://localhost:3003/api/testing/reset')

        await request.post('http://localhost:3003/api/users', {
            data: {
                name: 'Test User',
                username: 'testuser',
                password: 'password123',
            },
        })

        await page.goto('http://localhost:5173/login')
    })

    test('Login form is shown', async ({ page }) => {
        await expect(page.getByText('Log in to application')).toBeVisible()
        await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await page.getByRole('textbox').nth(0).fill('testuser')
            await page.locator('input[type="password"]').fill('password123')

            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Test User logged in')).toBeVisible()
            await expect(page).toHaveURL('http://localhost:5173/')
        })

        test('fails with wrong credentials', async ({ page }) => {
            await page.getByRole('textbox').nth(0).fill('testuser')
            await page.locator('input[type="password"]').fill('wrongpassword')

            await page.getByRole('button', { name: 'login' }).click()

            await expect(
                page.getByText('Wrong username or password')
            ).toBeVisible()

            await expect(page.getByText('Log in to application')).toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await page.goto('http://localhost:5173/login')

            await page.getByRole('textbox').nth(0).fill('testuser')
            await page.locator('input[type="password"]').fill('password123')

            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Test User logged in')).toBeVisible()
        })

        test('a new blog can be created', async ({ page }) => {
            await page.getByRole('link', { name: 'create new blog' }).click()

            await expect(
                page.getByRole('heading', { name: 'Create new blog', level: 2 })
            ).toBeVisible()

            await page.getByRole('textbox').nth(0).fill('Learning Playwright')
            await page.getByRole('textbox').nth(1).fill('Abdullah')
            await page.getByRole('textbox').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            await expect(
                page.getByText('A new blog "Learning Playwright" by Abdullah added')
            ).toBeVisible()

            await expect(
                page.locator('.blog-summary').filter({ hasText: 'Learning Playwright' })
            ).toBeVisible()
        })

        test('a blog can be liked', async ({ page }) => {
            await page.getByRole('link', { name: 'create new blog' }).click()

            await page.getByRole('textbox').nth(0).fill('Blog for Likes')
            await page.getByRole('textbox').nth(1).fill('Abdullah')
            await page.getByRole('textbox').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            const blog = page.locator('.blog').filter({
                hasText: 'Blog for Likes',
            })

            await expect(blog).toBeVisible()

            await blog.getByRole('button', { name: 'view' }).click()

            await expect(blog.locator('.blog-details')).toContainText('likes 0')

            await blog.getByRole('button', { name: 'like' }).click()

            await expect(blog.locator('.blog-details')).toContainText('likes 1')
        })

        test('the owner can delete a blog', async ({ page }) => {
            await page.getByRole('link', { name: 'create new blog' }).click()

            await page.getByRole('textbox').nth(0).fill('Blog to Delete')
            await page.getByRole('textbox').nth(1).fill('Abdullah')
            await page.getByRole('textbox').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            const blog = page.locator('.blog').filter({
                hasText: 'Blog to Delete',
            })

            await expect(blog).toBeVisible()

            await blog.getByRole('button', { name: 'view' }).click()

            page.once('dialog', dialog => dialog.accept())

            await blog.getByRole('button', { name: 'remove' }).click()

            await expect(blog).toHaveCount(0)
        })
    })
})
