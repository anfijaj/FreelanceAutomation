import { expect } from '@playwright/test';

export class LoginPage
{
    constructor(page)
    {
        this.page = page;

        this.email = page.getByRole('textbox', {
            name: 'Enter Email'
        });

        this.password = page.getByRole('textbox', {
            name: 'Enter Password'
        });

        this.signinButton = page.getByRole('button', {
            name: 'Sign in'
        });

        this.errorMessage = page.getByText(
            "USER Email Doesn't Exist",
            { exact: true }
        );
    }

    async navigate(url)
    {
        await this.page.goto(url);
    }

    async verifyLoginPage()
    {
        await expect(this.signinButton).toBeVisible();
    }

    async enterEmail(email)
    {
        await this.email.fill(email);
    }

    async enterPassword(password)
    {
        await this.password.fill(password);
    }

    async clickSignin()
    {
        await this.signinButton.click();
    }

    async login(email, password)
    {
        await this.enterEmail(email);

        await this.enterPassword(password);

        await this.clickSignin();
    }

    async verifyInvalidLogin()
    {
        await expect(this.errorMessage).toBeVisible();

        await expect(this.signinButton).toBeVisible();
    }
}