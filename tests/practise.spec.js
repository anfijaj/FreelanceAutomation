import { test, expect } from '../fixtures/testFixtures.js';

test('TC_005 - Verify all Practise page functionalities',

    async ({ practisePage, testData }) => {

    await test.step('Navigate to Practise page', async () => {

        await practisePage.navigate(
            testData.routes.practise
        );

    });

    await test.step('Verify Practise page', async () => {

        await practisePage.verifyPractisePage();

    });

    await test.step('Verify field is disabled initially', async () => {

        await practisePage.verifyFieldDisabled();

    });

    await test.step('Enable the disabled field', async () => {

        await practisePage.enableField();

    });

    await test.step('Enter text in enabled field', async () => {

        await practisePage.enterEnabledFieldText(
            'Playwright Automation'
        );

    });

    await test.step('Hide the name field', async () => {

        await practisePage.hideField();

    });

    await test.step('Show the name field', async () => {

        await practisePage.showField();

    });

    await test.step('Enter name in the displayed field', async () => {

        await practisePage.enterName(
            testData.signup.name
        );

    });

    await test.step('Perform double click functionality', async () => {

        const message = await practisePage.doubleClick();

        expect(message).toBeTruthy();

    });

    await test.step('Perform right click functionality', async () => {

        const message = await practisePage.rightClick();

        expect(message).toBeTruthy();

    });

    await test.step('Perform Drag and Drop functionality', async () => {

        await practisePage.dragAndDrop();

    });

   await test.step('Verify Drag and Drop functionality', async () => {

    await practisePage.dragAndDrop();
    await practisePage.verifyDragAndDrop();

});

});