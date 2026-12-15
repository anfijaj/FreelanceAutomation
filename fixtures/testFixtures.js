import { test as base, expect } from '@playwright/test';

import { SignupPage } from '../pages/SignupPage.js';

import { LoginPage } from '../pages/LoginPage.js';

import { HomePage } from '../pages/HomePage.js';

import { CartPage } from '../pages/CartPage.js';

import { PractisePage } from '../pages/PractisePage.js';

import { readTestData } from '../utils/dataUtils.js';

import { loginUser } from '../utils/loginUtils.js';

import { captureScreenshot } from '../utils/screenshotUtils.js';
import { LogoutPage } from '../pages/LogoutPage.js';


export const test = base.extend({

    // Test Data Fixture

    testData: async ({}, use) => {
        const data = readTestData();
        await use(data);

    },


    // Signup Page Fixture

    signupPage: async ({ page }, use) => {

        const signupPage = new SignupPage(page);

        await use(signupPage);

    },


    // Login Page Fixture

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);

    },
    //Logout Page Fixture
    logoutPage: async ({ page }, use) => {

    await use(new LogoutPage(page));

    },


    // Home Page Fixture

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);

    },


    // Cart Page Fixture

    cartPage: async ({ page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);

    },


    // Practise Page Fixture

    practisePage: async ({ page }, use) => {

        const practisePage = new PractisePage(page);

        await use(practisePage);

    },


    // Reusable Login Fixture

    login: async ({ loginPage, testData }, use) => {

        const loginAction = async (
            credentials = testData.login
        ) => {

            await loginUser(

                loginPage,

                credentials,

                testData.routes.login

            );

        };

        await use(loginAction);

    },


    // Automatic Failure Screenshot Fixture

    failureScreenshot: [

        async ({ page }, use, testInfo) => {

            await use();

            try
            {
                await captureScreenshot(page, testInfo);
            }
            catch (error)
            {
                console.error(
                    'Screenshot capture failed:',
                    error.message
                );
            }

        },

        { auto: true }

    ]

});

export { expect };