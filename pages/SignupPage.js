import { expect } from '@playwright/test';

export class SignupPage
{
    constructor(page)
    {
        this.page = page;

        this.name = page.getByRole('textbox', {
            name: 'Name'
        });

        this.email = page.getByRole('textbox', {
            name: 'Email'
        });

        this.password = page.getByRole('textbox', {
            name: 'Password must be atleast 6'
        });

        this.gender = page.locator('#gender2');

        this.state = page.locator('#state');

        this.hobbies = page.locator('#hobbies');

        this.signupButton = page.getByRole('button', {
            name: 'Sign up'
        });
    }

    async navigate(url)
    {
        await this.page.goto(url);
    }

    async verifySignupPage()
    {
        await expect(this.signupButton).toBeVisible();
    }

    async enterDetails(name, email, password)
    {
        await this.name.fill(name);

        await this.email.fill(email);

        await this.password.fill(password);
    }

    async selectInterest(interest)
    {
        await this.page.getByRole('checkbox', {
            name: interest,
            exact: true
        }).check();
    }

    async selectGender()
    {
        await this.gender.check();
    }

    async selectState(state)
    {
        await this.state.selectOption(state);
    }

    async selectHobbies(hobbies)
    {
        await this.hobbies.selectOption(hobbies);
    }

    async clickSignup()
    {
        await this.signupButton.click();
    }
}