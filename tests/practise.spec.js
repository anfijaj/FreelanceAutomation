import { test, expect } from '../fixtures/testFixtures.js';
import { PractisePage } from '../pages/PractisePage.js';
import { readTestData } from '../utils/dataUtils.js';

test('TC_005 - Verify Practise page navigation',

    async ({ practisePage, testData }) => {


    await test.step('Navigate to Practise page', async () => {

        await practisePage.navigate(
            testData.routes.practise
        );

    });


    await test.step('Verify Practise page', async () => {

        await practisePage.verifyPractisePage();

    });

});


test('TC_006 - Verify Enable field functionality',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );


    await test.step('Verify field is disabled', async () => {

        await practisePage.verifyFieldDisabled();

    });


    await test.step('Enable the field', async () => {

        await practisePage.enableField();

    });

});


test('TC_007 - Verify text entry in enabled field',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );


    await test.step('Enable the field', async () => {

        await practisePage.enableField();

    });


    await test.step('Enter and verify text', async () => {

        await practisePage.enterEnabledFieldText(

            testData.practise.enabledFieldText

        );

    });

});


test('TC_008 - Verify Hide and Show functionality',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(testData.routes.practise);


    await test.step('Hide name field', async () => {

        await practisePage.hideField();

    });


    await test.step('Show name field', async () => {

        await practisePage.showField();

    });

});


test('TC_009 - Verify text entry in name field',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );


    await test.step('Show name field', async () => {

        await practisePage.showField();

    });


    await test.step('Enter and verify name', async () => {

        await practisePage.enterName(
            testData.practise.name
        );

    });

});


test('TC_010 - Verify double click functionality',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );


    await test.step('Double click and verify dialog', async () => {

        const message = await practisePage.doubleClick();

        expect(message).not.toBe('');

    });

});


test('TC_011 - Perform right click functionality',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );

    await test.step('Verify Practise page', async () => {

        await practisePage.verifyPractisePage();

    });

    await test.step('Right click on button and verify dialog', async () => {

        const message = await practisePage.rightClick();

        expect(message).toBeTruthy();

    });

});


test('TC_012 - Verify Drag and Drop functionality',

    async ({ practisePage, testData }) => {

    await practisePage.navigate(
        testData.routes.practise
    );

    await test.step('Verify Practise page', async () => {

        await practisePage.verifyPractisePage();

    });

    await test.step('Perform Drag and Drop', async () => {

        await practisePage.dragAndDrop();

    });

    await test.step('Verify Drag and Drop functionality', async () => {

        await practisePage.verifyDragAndDrop();

    });

});