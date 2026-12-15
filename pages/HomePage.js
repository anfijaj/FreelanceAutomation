import { expect } from '@playwright/test';

export class HomePage
{
    constructor(page)
    {
        this.page = page;
        //this.cartButton = page.getByRole('button', {name: 'Cart',exact: true});
        this.cartButton = page.locator('button.cartBtn');
        this.courseCards = page.locator('.course-card');
    }

    async verifyHomePage()
    {
        await expect(this.cartButton).toBeVisible();
    }

    async selectCourse(courseName)
    {
        const course = this.courseCards.filter({
            hasText: courseName
        });

        await expect(course).toHaveCount(1);

        await expect(course).toBeVisible();

        return course;
    }

    async verifyCourseName(courseName)
    {
        const course = await this.selectCourse(courseName);

        await expect(course).toContainText(courseName);
    }

    async addToCart(courseName)
    {
        const course = await this.selectCourse(courseName);

        await course.getByRole('button', {name: /add to cart/i}).click();
    }

    async openCart()
    {
        await this.cartButton.click();
    }
}