import { test, expect } from '../fixtures/testFixtures.js';

import { faker } from '@faker-js/faker';


test('TC_001 - Verify Signup and Signin functionality',

    async ({ page, signupPage, loginPage,
             homePage, testData, login }) => {

    const data = testData.signup;

    const email =
        `${data.emailPrefix}.${faker.string.alphanumeric(10)}@${data.emailDomain}`;


    await test.step('Navigate to Signup page', async () => {

        await signupPage.navigate(
            testData.routes.signup
        );

        await signupPage.verifySignupPage();

    });


    await test.step('Enter Signup details', async () => {

        await signupPage.enterDetails(

            data.name,

            email,

            data.password

        );

    });


    await test.step('Select interests', async () => {

        await signupPage.selectInterest(data.interest);

    });


    await test.step('Select gender', async () => {

        await signupPage.selectGender(data.gender);

    });


    await test.step('Select state', async () => {

        await signupPage.selectState(data.state);

    });


    await test.step('Select hobbies', async () => {

        await signupPage.selectHobbies(data.hobbies);

    });


    await test.step('Submit Signup form', async () => {

        await signupPage.clickSignup();

        await expect(page).toHaveURL(
            testData.routes.login
        );

        await loginPage.verifyLoginPage();

    });


    await test.step('Signin with registered user', async () => {

        await login({

            email: email,

            password: data.password

        });

        await homePage.verifyHomePage();

    });

    console.log('Registered Email:', email);

});