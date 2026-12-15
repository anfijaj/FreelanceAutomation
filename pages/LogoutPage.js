import { expect } from '@playwright/test';

export class LogoutPage
{
    constructor(page)
    {
        this.page = page;
        this.hamburgerMenu = page.locator('img[alt="menu"]');
       this.logoutButton = page.getByRole('button', {name: 'Sign out'});

        this.loginButton = page.getByRole('button', {
            name: 'Sign in',
            exact: true
        });
    }

 async openMenu()
{
    await this.hamburgerMenu.click();

    await this.page.waitForTimeout(2000);
}


   
async logout()
{
    await expect(this.logoutButton).toBeVisible();

    await expect(this.logoutButton).toBeEnabled();

    await this.logoutButton.click({ timeout: 10000 });
     await this.page.waitForTimeout(2000);
}
    async verifyLogout()
    {
        await expect(this.loginButton).toBeVisible();

        console.log('Logout successful');
    }
}