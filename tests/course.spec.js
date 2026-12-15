
import { test, expect } from '../fixtures/testFixtures.js';

test('TC_004 - Verify course enrollment flow',

    async ({ login, homePage, cartPage, testData }) => {

    const course = testData.course;


    // Step 1: Login to application

    await test.step('Login to application', async () => {

        await login();

        await homePage.verifyHomePage();

    });


    // Step 2: Select course

    await test.step('Select course', async () => {

        await homePage.selectCourse(course.name);

    });


    // Step 3: Verify course name

    await test.step('Verify course name', async () => {

        await homePage.verifyCourseName(course.name);

    });


    // Step 4: Add course to Cart

    await test.step('Add course to Cart', async () => {

        await homePage.addToCart(course.name);

    });


    // Step 5: Open Cart

    await test.step('Open Cart', async () => {

        await homePage.openCart();

    });


    // Step 6: Verify Cart page

    await test.step('Verify Cart page', async () => {

        await cartPage.verifyCartPage();

    });


    // Step 7: Verify course in Cart

    await test.step('Verify course in Cart', async () => {

        await cartPage.verifyCourseInCart(course.name);

    });


    // Step 8: Verify Enroll Now button

    await test.step('Verify Enroll Now button', async () => {

        await cartPage.verifyEnrollButton();

    });


    // Step 9: Click Enroll Now

    await test.step('Click Enroll Now', async () => {

        await cartPage.clickEnrollNow();

    });


    // Step 10: Verify enrollment popup

    await test.step('Verify enrollment popup', async () => {

        await cartPage.verifyEnrollmentPopup();

    });


    // Step 11: Enter address

    await test.step('Enter address', async () => {

        await cartPage.enterAddress(course.address);

    });


    // Step 12: Enter phone number

    await test.step('Enter phone number', async () => {

        await cartPage.enterPhoneNumber(course.phoneNumber);

    });


    // Step 13: Verify total price

    await test.step('Verify total price', async () => {

        await cartPage.verifyTotalPrice(course.expectedPrice);

    });


    // Step 14: Confirm enrollment

    await test.step('Confirm enrollment', async () => {

        await cartPage.confirmEnrollment();

    });


    // Step 15: Verify successful enrollment

    await test.step('Verify successful enrollment', async () => {
    await cartPage.verifyEnrollment();
});

await test.step('Close enrollment popup', async () => {
    await cartPage.closeEnrollmentPopup();
});

    

});
