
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

        await page.goto('http://localhost:5173')
    })

    test('Login form is shown', async ({ page }) => {
        await expect(page.getByText('Log in to application')).toBeVisible()
        await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await page.locator('input').nth(0).fill('testuser')
            await page.locator('input').nth(1).fill('password123')

            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Test User logged in')).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await page.locator('input').nth(0).fill('testuser')
            await page.locator('input').nth(1).fill('wrongpassword')

            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Log in to application')).toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await page.locator('input').nth(0).fill('testuser')
            await page.locator('input').nth(1).fill('password123')
            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Test User logged in')).toBeVisible()
        })

        test('a new blog can be created', async ({ page }) => {
            await page.getByRole('button', { name: 'create new blog' }).click()

            await page.locator('input').nth(0).fill('Learning Playwright')
            await page.locator('input').nth(1).fill('Abdullah')
            await page.locator('input').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            await expect(
                page.getByText('A new blog "Learning Playwright" by Abdullah added')
            ).toBeVisible()

            await expect(
                page.locator('.blog-summary').filter({ hasText: 'Learning Playwright' })
            ).toBeVisible()
        })


        test('a blog can be liked', async ({ page }) => {
            await page.getByRole('button', { name: 'create new blog' }).click()

            await page.locator('input').nth(0).fill('Blog for Likes')
            await page.locator('input').nth(1).fill('Abdullah')
            await page.locator('input').nth(2).fill('https://example.com')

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
            await page.getByRole('button', { name: 'create new blog' }).click()

            await page.locator('input').nth(0).fill('Blog to Delete')
            await page.locator('input').nth(1).fill('Abdullah')
            await page.locator('input').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            const blog = page.locator('.blog').filter({
                hasText: 'Blog to Delete',
            })

            await blog.getByRole('button', { name: 'view' }).click()

            page.on('dialog', dialog => dialog.accept())

            await blog.getByRole('button', { name: 'remove' }).click()

            await expect(blog).toHaveCount(0)
        })



        test('blogs are ordered by likes', async ({ page }) => {
            const createBlog = async (title) => {
                await page.getByRole('button', { name: 'create new blog' }).click()

                await page.locator('input').nth(0).fill(title)
                await page.locator('input').nth(1).fill('Abdullah')
                await page.locator('input').nth(2).fill('https://example.com')

                await page.getByRole('button', { name: 'create', exact: true }).click()

                const blog = page.locator('.blog').filter({ hasText: title })
                await expect(blog).toBeVisible()
                return blog
            }

            const blogA = await createBlog('Blog A')
            const blogB = await createBlog('Blog B')
            const blogC = await createBlog('Blog C')

            // Blog A: 1 like
            await blogA.getByRole('button', { name: 'view' }).click()
            await blogA.getByRole('button', { name: 'like' }).click()

            // Blog B: 2 likes
            await blogB.getByRole('button', { name: 'view' }).click()
            await blogB.getByRole('button', { name: 'like' }).click()
            await blogB.getByRole('button', { name: 'like' }).click()

            // Blog C: 0 likes

            await expect(page.locator('.blog').nth(0)).toContainText('Blog B')
            await expect(page.locator('.blog').nth(1)).toContainText('Blog A')
            await expect(page.locator('.blog').nth(2)).toContainText('Blog C')
        })


        test('only the creator can delete a blog', async ({ page, request }) => {
            // Create a blog as the first user
            await page.getByRole('button', { name: 'create new blog' }).click()

            await page.locator('input').nth(0).fill('Owner Only Blog')
            await page.locator('input').nth(1).fill('Abdullah')
            await page.locator('input').nth(2).fill('https://example.com')

            await page.getByRole('button', { name: 'create', exact: true }).click()

            // Create another user
            const response = await request.post('http://localhost:3003/api/users', {
                data: {
                    name: 'Another User',
                    username: 'anotheruser',
                    password: 'password123',
                },
            })

            expect(response.status()).toBe(201)

            // Logout first user
            await page.getByRole('button', { name: 'logout' }).click()

            // Login as another user
            await page.locator('input').nth(0).fill('anotheruser')
            await page.locator('input').nth(1).fill('password123')
            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Another User logged in')).toBeVisible()

            // Check that the other user cannot delete the blog
            const blog = page.locator('.blog').filter({ hasText: 'Owner Only Blog' })

            await blog.getByRole('button', { name: 'view' }).click()

            await expect(blog.getByRole('button', { name: 'remove' })).toHaveCount(0)
        })

    })
})
