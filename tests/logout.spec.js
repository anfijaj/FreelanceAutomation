import { test, expect } from '../fixtures/testFixtures.js';

test('TC_013 - Verify Logout functionality',

    async ({ loginPage, logoutPage, testData }) => {

    await test.step('Navigate to Login page', async () => {

        await loginPage.navigate(testData.routes.login);

    });

    await test.step('Login with valid credentials', async () => {

        await loginPage.login(
            testData.login.email,
            testData.login.password
        );

    });

    await test.step('Open hamburger menu', async () => {

        await logoutPage.openMenu();

    });

    await test.step('Logout from the application', async () => {

        await logoutPage.logout();

    });

    await test.step('Verify successful logout', async () => {

        await logoutPage.verifyLogout();

    });

});