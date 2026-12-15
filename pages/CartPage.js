
import { expect } from '@playwright/test';

export class CartPage
{
    constructor(page)
    {
        this.page = page;

        // Cart page locators

        this.enrollButton = page.getByRole('button', {
            name: 'Enroll Now',
            exact: true
        });

        // Enrollment popup locators

        this.enrollmentPopup = page.getByRole('dialog');

        this.address = this.enrollmentPopup.locator('textarea');

        this.phoneNumber = this.enrollmentPopup.locator('input');

        this.totalPrice = this.enrollmentPopup.getByText(
            'Total Price:',
            { exact: false });

            this.enrollmentMessage = page.getByText('Your order id is');
            this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });

        this.confirmEnrollButton = this.enrollmentPopup.getByRole(
            'button',
            {
                name: 'Enroll Now',
                exact: true
            }
        );

        this.cancelButton = this.enrollmentPopup.getByRole(
            'button',
            {
                name: 'Cancel',
                exact: true
            }
        );

        this.enrollmentMessage = page.getByText(/Your order id is/);
        
    }


    // Verify Cart page

    async verifyCartPage()
    {
        await expect(this.enrollButton).toBeVisible();
    }


    // Verify selected course in Cart

async verifyCourseInCart(courseName)
{
    const course = this.page.getByRole('heading', {
        name: courseName,
        exact: false
    });

    await expect(course).toBeVisible();
}


    // Verify Enroll Now button

    async verifyEnrollButton()
    {
        await expect(this.enrollButton).toBeVisible();

        await expect(this.enrollButton).toBeEnabled();
    }


    // Click Enroll Now to open popup

    async clickEnrollNow()
    {
        await this.enrollButton.click();
    }


    // Verify enrollment popup

    async verifyEnrollmentPopup()
    {
        await expect(this.enrollmentPopup).toBeVisible();

        await expect(this.address).toBeVisible();

        await expect(this.phoneNumber).toBeVisible();

        await expect(this.confirmEnrollButton).toBeVisible();

        await expect(this.cancelButton).toBeVisible();
    }


    // Enter address

    async enterAddress(address)
    {
        await this.address.fill(address);

        await expect(this.address).toHaveValue(address);
    }


    // Enter phone number

    async enterPhoneNumber(phoneNumber)
    {
        await this.phoneNumber.fill(phoneNumber);

        await expect(this.phoneNumber).toHaveValue(phoneNumber);
    }


    // Verify total price

    async verifyTotalPrice(expectedPrice)
    {
        await expect(this.totalPrice).toContainText(expectedPrice);
    }


    // Click Enroll Now inside popup

    async confirmEnrollment()
    {
        await expect(this.confirmEnrollButton).toBeEnabled();

        await this.confirmEnrollButton.click();
    }


    // Verify successful enrollment

    async verifyEnrollment()
{
    await expect(this.enrollmentMessage).toBeVisible();

    const orderMessage = await this.enrollmentMessage.textContent();

    console.log("Enrollment successful:", orderMessage);

    await expect(this.enrollmentMessage)
        .toHaveText(/Your order id is order-\w+/);
}
async closeEnrollmentPopup()
{
    await this.cancelButton.click();

    await expect(this.enrollmentMessage).not.toBeVisible();
}


    // Cancel enrollment

    async cancelEnrollment()
    {
        await this.cancelButton.click();

        await expect(this.enrollmentPopup).toBeHidden();
    }
}
