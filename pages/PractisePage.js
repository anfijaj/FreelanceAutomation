import { expect } from '@playwright/test';

export class PractisePage
{
    constructor(page)
    {
        this.page = page;

        this.enableButton = page.getByRole('button', { name: 'Enable field',
            exact: true
        });

        this.enabledField = page.getByPlaceholder('Now you can write');
        this.disableField = page.getByPlaceholder('Click below to enable this field');

        this.hideButton = page.getByRole('button', {
            name: 'Hide',
            exact: true
        });

        this.showButton = page.getByRole('button', {
            name: 'Show',
            exact: true
        });

        this.nameField = page.getByRole('textbox', {
            name: 'Enter your name'
        });

        this.doubleClickButton = page.getByRole('button', {
            name: 'Double Click me to see magic'
        });

        this.rightClickButton = page.getByRole('button', {
            name: 'Right Click me to see magic'
        });

        this.dragSource = page.locator('#drag1');
        this.dropTarget = page.locator('#div1');
    }
    
    async navigate(url)
    {
        await this.page.goto(url);
    }

    async verifyPractisePage()
    {
        await expect(this.enableButton).toBeVisible();
    }
    
    async verifyFieldDisabled()
    {
        await expect(this.disableField).toBeDisabled();
    }

    async enableField()
    {
        await this.enableButton.click();
        await this.page.waitForTimeout(7000);
        await expect(this.enabledField).toBeEnabled();
    }

    async enterEnabledFieldText(text)
    {
        await this.enabledField.fill(text);
        await this.page.waitForTimeout(5000);

        await expect(this.enabledField).toHaveValue(text);
    }

    async hideField()
    {
        await this.hideButton.click();
         await this.page.waitForTimeout(5000);

        await expect(this.nameField).toBeHidden();
    }

    async showField()
    {
        await this.showButton.click();
         await this.page.waitForTimeout(5000);

        await expect(this.nameField).toBeVisible();
    }

    async enterName(name)
    {
        await this.nameField.fill(name);
         await this.page.waitForTimeout(5000);

        await expect(this.nameField).toHaveValue(name);
    }

    async doubleClick()
    {
        const dialogPromise = this.page.waitForEvent('dialog');

        const clickPromise = this.doubleClickButton.dblclick();
         await this.page.waitForTimeout(5000);

        const dialog = await dialogPromise;

        const message = dialog.message();

        console.log('Double click dialog:', message);
         await this.page.waitForTimeout(5000);

        await dialog.accept();

        await clickPromise;

        return message;
    }

    async rightClick()
{
    const dialogPromise = this.page.waitForEvent('dialog');

    const clickPromise = this.rightClickButton.click({
        button: 'right'
    });

    const dialog = await dialogPromise;

    const message = dialog.message();

    console.log('Right click dialog:', message);

    await this.page.waitForTimeout(7000);

    await dialog.dismiss();

    await clickPromise;

    return message;
}
    async dragAndDrop()
    {
        await expect(this.dragSource).toBeVisible();

        await expect(this.dropTarget).toBeVisible();

        await this.dragSource.dragTo(this.dropTarget);
          await this.page.waitForTimeout(7000);
    }   
    async verifyDragAndDrop()
    {
        await expect(this.dropTarget.locator('#drag1')).toBeVisible();
    }
}