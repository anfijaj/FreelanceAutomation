import { test, expect } from '../fixtures/testFixtures.js';


test('TC_002 - Verify valid user signin',

    async ({ login, homePage }) => {


    await test.step('Login with valid credentials', async () => {

        await login();

    });


    await test.step('Verify Home page', async () => {

        await homePage.verifyHomePage();

    });

});


test('TC_003 - Verify invalid user signin',

    async ({ login, loginPage, testData }) => {


    await test.step('Login with invalid credentials', async () => {

        await login(testData.invalidLogin);

    });


    await test.step('Verify error message', async () => {

        await loginPage.verifyInvalidLogin(

            testData.invalidLogin.expectedError

        );

    });

});